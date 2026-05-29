import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const metadataPath = path.join(__dirname, '../docs/research/extracted_metadata.json');
const publicDir = path.join(__dirname, '../public');

if (!fs.existsSync(metadataPath)) {
  console.error('Metadata file not found:', metadataPath);
  process.exit(1);
}

const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));

// Create subfolders in public if they don't exist
const folders = ['images', 'videos'];
folders.forEach(f => {
  const p = path.join(publicDir, f);
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p, { recursive: true });
  }
});

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    // Strip query parameters for fetch but use original for request
    const file = fs.createWriteStream(destPath);
    
    https.get(url, response => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // Follow redirect
        downloadFile(response.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: status code ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', err => {
      fs.unlink(destPath, () => {}); // Delete the file on error
      reject(err);
    });
  });
}

async function run() {
  console.log('Starting asset downloads...');

  // Dedup images
  const uniqueImages = [];
  const seenImageUrls = new Set();
  
  metadata.images.forEach(img => {
    const rawUrl = img.src.split('?')[0];
    if (!seenImageUrls.has(rawUrl) && img.src.startsWith('http')) {
      seenImageUrls.add(rawUrl);
      uniqueImages.push(img);
    }
  });

  console.log(`Found ${uniqueImages.length} unique images and ${metadata.videos.length} videos.`);

  // Let's create an asset map to reference them locally in code
  const assetMap = {
    images: {},
    videos: {}
  };

  // Download images in parallel batches (4 at a time)
  const batchSize = 4;
  for (let i = 0; i < uniqueImages.length; i += batchSize) {
    const batch = uniqueImages.slice(i, i + batchSize);
    console.log(`Downloading images batch ${i / batchSize + 1}...`);
    await Promise.all(
      batch.map(async (img, idx) => {
        const rawUrl = img.src.split('?')[0];
        const ext = path.extname(rawUrl) || '.png';
        const filename = `image_${i + idx}${ext}`;
        const dest = path.join(publicDir, 'images', filename);
        
        try {
          await downloadFile(img.src, dest);
          assetMap.images[rawUrl] = `/images/${filename}`;
        } catch (e) {
          console.error(`Failed to download image ${img.src}:`, e.message);
        }
      })
    );
  }

  // Download videos in parallel batches (2 at a time)
  for (let i = 0; i < metadata.videos.length; i += batchSize) {
    const batch = metadata.videos.slice(i, i + batchSize);
    console.log(`Downloading videos batch ${Math.floor(i / batchSize) + 1}...`);
    await Promise.all(
      batch.map(async (v, idx) => {
        if (!v.src || !v.src.startsWith('http')) return;
        const rawUrl = v.src.split('?')[0];
        const ext = path.extname(rawUrl) || '.mp4';
        const filename = `video_${i + idx}${ext}`;
        const dest = path.join(publicDir, 'videos', filename);
        
        try {
          await downloadFile(v.src, dest);
          assetMap.videos[rawUrl] = `/videos/${filename}`;
        } catch (e) {
          console.error(`Failed to download video ${v.src}:`, e.message);
        }
      })
    );
  }

  // Save the asset map to docs/research for reference
  fs.writeFileSync(
    path.join(__dirname, '../docs/research/asset_map.json'),
    JSON.stringify(assetMap, null, 2),
    'utf8'
  );

  console.log('All downloads completed! Asset map written to docs/research/asset_map.json');
}

run().catch(console.error);

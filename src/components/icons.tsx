import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export const LogoIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg
    width={size}
    height={size * (26 / 84)}
    viewBox="0 0 84 26"
    fill="currentColor"
    className={className}
    {...props}
  >
    {/* Clean recreation of Turbin signature/logo */}
    <path d="M5 5h10v2H5V5zm4 4h6v2H9V9zm-4 4h10v2H5v-2zm18-8h2v10h-2V5zm6 0h8v2h-8V5zm0 4h6v2h-6V9zm0 4h8v2h-8v-2zm14-8h2v6c0 2 1 3 3 3s3-1 3-3V5h2v6c0 4-2 6-5 6s-5-2-5-6V5zm16 0h6c3 0 5 2 5 5s-2 5-5 5h-6V5zm2 2v6h4c2 0 3-1 3-3s-1-3-3-3h-4zm11-2h2v10h-2V5zm6 0l6 8V5h2v10h-2l-6-8v8h-2V5z" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 16, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export const StarIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 16, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 16, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

export const FrameDecorationIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    {...props}
  >
    <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
    <path d="M24 6v36M6 24h36" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
  </svg>
);

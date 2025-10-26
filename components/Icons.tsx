import React from 'react';

export const IconPhoto: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const IconTextPlus: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const IconLayer: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v2m14 0h0M5 11h0" />
    </svg>
);

export const IconImagePlus: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
);

export const IconScribble: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

export const IconDownload: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

interface IconRefreshProps {
    spinning?: boolean;
}
export const IconRefresh: React.FC<IconRefreshProps> = ({ spinning = false }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${spinning ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l1.72-1.72a9.94 9.94 0 0114.56 0l1.72 1.72M20 20l-1.72 1.72a9.94 9.94 0 01-14.56 0L4 20" />
    </svg>
);

export const IconTrash: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export const IconCheck: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

export const IconX: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const IconAspectRatio16x9: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="10" rx="1" />
    </svg>
);

export const IconAspectRatio9x16: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="2" width="10" height="20" rx="1" />
    </svg>
);

export const IconUpload: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

export const IconUndo: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
    </svg>
);

export const IconRedo: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l6-6m0 0l-6-6m6 6H9a6 6 0 000 12h3" />
    </svg>
);

// Control Handle Icons
export const IconRotate: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        <path d="M22 4v4h-4"/>
    </svg>
);
export const IconScale: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 3h6v6"/>
        <path d="M9 21H3v-6"/>
        <path d="M21 3l-7 7"/>
        <path d="M3 21l7-7"/>
    </svg>
);
export const IconStretchHorizontal: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="21" y1="12" x2="3" y2="12"></line>
        <polyline points="18 15 21 12 18 9"></polyline>
        <polyline points="6 9 3 12 6 15"></polyline>
    </svg>
);
export const IconStretchVertical: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="12" y1="21" x2="12" y2="3"></line>
        <polyline points="15 18 12 21 9 18"></polyline>
        <polyline points="9 6 12 3 15 6"></polyline>
    </svg>
);

export const IconFlipHorizontal: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2v20"/>
        <path d="M3 8l4 4-4 4"/>
        <path d="M21 8l-4 4 4 4"/>
    </svg>
);

export const IconFlipVertical: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M2 12h20"/>
        <path d="M8 3l4 4 4-4"/>
        <path d="M8 21l4-4 4 4"/>
    </svg>
);


interface ShapeIconProps {
    className?: string;
    strokeWidth?: number;
}

export const IconPhotoFrame: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 2">
        <rect x="3" y="3" width="18" height="18" rx="1" />
    </svg>
);


export const IconSquare: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="1" stroke="currentColor" fill="none" strokeWidth="2" />
    </svg>
);
export const IconCircle: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <circle cx="12" cy="12" r="9" stroke="currentColor" fill="none" strokeWidth="2" />
    </svg>
);
export const IconTriangleUp: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <path d="M12 2 L2 22 L22 22 Z" stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round" />
    </svg>
);
export const IconHexagon: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <path d="M12 2 L22 7 L22 17 L12 22 L2 17 L2 7 Z" stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round" />
    </svg>
);
export const IconArrowUp: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <path d="M12 2 L20 10 L15 10 L15 22 L9 22 L9 10 L4 10 Z" stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round" />
    </svg>
);
export const IconStar: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <path d="M12 2 L15.09 8.26 L22 9.27 L17 14.14 L18.18 21.02 L12 17.77 L5.82 21.02 L7 14.14 L2 9.27 L8.91 8.26 Z" stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round" />
    </svg>
);
export const IconCircleHalf: React.FC<ShapeIconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
        <path d="M12 2 A10 10 0 0 1 12 22 L12 2" stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round" />
    </svg>
);

// Instruction Shape Icons
export const IconHandDrawnArrow: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12.5C6 11.5 10 10 16 11C20 11.5 21 13 22 14" />
        <path d="M18 9L22 14L18 19" />
    </svg>
);
export const IconHandDrawnCircle: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M13.1,3.3C10.1,2.3,6.2,3.1,3.8,5.8c-2.8,3.1-2.8,8,0,11.1c2.7,3,7,3.6,10.2,2.1c3.8-1.8,5.8-5.8,5.4-9.8 c-0.4-3.6-2.8-6.9-6.3-8.2" />
    </svg>
);
export const IconHandDrawnSwirl: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3,9c0,0,2.1,5.8,8.2,5.2c5.4-0.5,6.6-4.9,6.6-4.9c0-0.1,0.1-0.1,0.1-0.2c0.6-1.2,0.6-2.6-0.1-3.7 C17.1,4,16.1,3.5,15,3.4C10.5,3,5.6,6.3,5.1,10.9c-0.4,4.3,2.4,8.3,6.5,9.2c4.1,0.9,8.2-1.5,9.4-5.3" />
        <path d="M18.5 18.5 L21 21 L17 22" />
    </svg>
);
export const IconHandDrawnBox: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.2,5.2C4.3,4,5.9,3,7.5,3c2.3,0,4.2,1.3,5.8,2.5c1.8,1.4,3.3,2.5,5.4,2.5c2.1,0,3.6-1.1,4.8-2.3" />
        <path d="M3,18.8c1.1,1.2,2.7,2.2,4.5,2.2c2.3,0,4.2-1.3,5.8-2.5c1.8-1.4,3.3-2.5,5.4-2.5c2.1,0,3.6,1.1,4.8,2.3" />
        <path d="M3.2,5.2C3,6.4,2.9,7.9,3,9.5c0.1,2.3,0.5,4.3,1.2,6.5c0.2,0.6,0.3,1.2,0.3,1.8" />
        <path d="M21.2,2.9c-0.2,1.2-0.3,2.7-0.2,4.3c0.1,2.3,0.5,4.3,1.2,6.5c0.2,0.6,0.3,1.2,0.3,1.8" />
    </svg>
);
export const IconHandDrawnScribble: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2,9.9c0.7-0.1,1.5-0.1,2.2,0.1c1.8,0.4,3.5,1.2,5.2,1.6c1.3,0.3,2.6,0.5,4,0.4c2-0.2,3.9-1.1,5.8-1.9 c1.2-0.5,2.4-1,3.7-1.2" />
        <path d="M2.5,14.5c0.6-0.1,1.2-0.1,1.8,0c1.5,0.3,3,0.9,4.5,1.2c1.2,0.3,2.4,0.4,3.6,0.3c1.8-0.1,3.6-0.8,5.3-1.4 c1.1-0.4,2.2-0.8,3.3-0.9" />
    </svg>
);
export const IconHandDrawnUnderline: React.FC<ShapeIconProps> = ({ className, strokeWidth = 4 }) => (
     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12.3c3.8-0.4,8.4-0.4,12.2,0.1c2.3,0.3,4,0.8,5.8,1.2" />
        <path d="M3.2 16.3c3.8-0.4,8.4-0.4,12.2,0.1c2.3,0.3,4,0.8,5.8,1.2" />
    </svg>
);
export const IconHandDrawnX: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.2,4.8c3,3.3,6,6.7,9,10c1.9,2.1,3.8,4.2,5.7,6.3" />
        <path d="M19.8,4.8c-3,3.3-6,6.7-9,10c-1.9,2.1-3.8,4.2-5.7,6.3" />
    </svg>
);

export const IconHandDrawnCurvedArrow: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 15c2-5 5-8 10-8 4 0 6 2 8 4" />
        <path d="M17 6l4 5-4 5" />
    </svg>
);

export const IconHandDrawnDoubleArrow: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12.5C6 11.5 18 11.5 20 12.5" />
        <path d="M20 8l-4 4.5 4 4.5" />
        <path d="M4 8l4 4.5-4 4.5" />
    </svg>
);

export const IconHandDrawnHighlight: React.FC<ShapeIconProps> = ({ className, strokeWidth = 14 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
        <path d="M2 12.1c1.5 0 2.8.2 4.1.3 2.6.3 5.3.2 7.9-.2 1.9-.3 3.9-.7 5.8-1.2" />
    </svg>
);

export const IconHandDrawnStarburst: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M22 12h-4M6 12H2M19.7 4.3L17 7M7 17l-2.7 2.7M19.7 19.7L17 17M7 7L4.3 4.3" />
    </svg>
);

export const IconHandDrawnCheckmark: React.FC<ShapeIconProps> = ({ className, strokeWidth = 3 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12.4l4.1 4.2c.2.2.5.2.7 0L20 6" />
    </svg>
);

export const IconHandDrawnExclamation: React.FC<ShapeIconProps> = ({ className, strokeWidth = 3 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.3 2.5v12" />
        <path d="M12.3 18.5v2" />
    </svg>
);

export const IconHandDrawnQuestion: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M8,8.2c0.8-2.4,2.9-4,5.5-4c3.4,0,6.2,2.8,6.2,6.2c0,2.1-1,4-2.6,5.1c-1.4,1-3.2,1.9-3.2,3.3" />
        <path d="M12.5 20.8v1" />
    </svg>
);

export const IconHandDrawnZigzag: React.FC<ShapeIconProps> = ({ className, strokeWidth = 2.5 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12l4-6 4 10 4-8 4 5" />
    </svg>
);
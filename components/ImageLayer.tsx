import React, { useRef } from 'react';
import { ImageLayerData, OverlayShape } from '../types';
import { IconRefresh } from './Icons';

interface ImageLayerProps {
    layerData: ImageLayerData;
    isSelected: boolean;
    onSelect: () => void;
    onUpdate: (newProps: Partial<ImageLayerData>) => void;
    isLoading: boolean;
}

const ClipPathShape: React.FC<{ shape: OverlayShape, id: string }> = ({ shape, id }) => {
    // FIX: Coordinates must be in the [0, 1] range for clipPathUnits="objectBoundingBox"
    switch (shape) {
        case OverlayShape.Circle:
            return <circle id={id} cx="0.5" cy="0.5" r="0.5" />;
        case OverlayShape.Triangle:
            return <polygon id={id} points="0.5,0 1,1 0,1" />;
        case OverlayShape.Hexagon:
            return <polygon id={id} points="0.5,0 1,0.25 1,0.75 0.5,1 0,0.75 0,0.25" />;
        case OverlayShape.Arrow:
            return <polygon id={id} points="0.5,0 1,0.5 0.75,0.5 0.75,1 0.25,1 0.25,0.5 0,0.5" />;
        case OverlayShape.Star:
            return <polygon id={id} points="0.5,0 0.61,0.35 0.98,0.35 0.68,0.57 0.79,0.91 0.5,0.70 0.21,0.91 0.32,0.57 0.02,0.35 0.39,0.35" />;
        case OverlayShape.Semicircle:
            return <path id={id} d="M0,1 A0.5,0.5 0 0 1 1,1 Z" />;
        case OverlayShape.None:
        case OverlayShape.Rectangle:
        default:
            return <rect id={id} x="0" y="0" width="1" height="1" />;
    }
}

const getShapePathForSVG = (shape: OverlayShape, w: number, h: number): string => {
    switch (shape) {
        case OverlayShape.Circle:
            return `M ${w / 2}, 0 A ${w / 2} ${h / 2} 0 1 1 ${w / 2 - 0.01}, 0 Z`;
        case OverlayShape.Triangle:
            return `M ${w / 2},0 L ${w},${h} L 0,${h} Z`;
        case OverlayShape.Hexagon:
            return `M ${w * 0.5},0 L ${w},${h * 0.25} L ${w},${h * 0.75} L ${w * 0.5},${h} L 0,${h * 0.75} L 0,${h * 0.25} Z`;
        case OverlayShape.Arrow:
            return `M ${w * 0.5},0 L ${w},${h * 0.5} L ${w * 0.75},${h * 0.5} L ${w * 0.75},${h} L ${w * 0.25},${h} L ${w * 0.25},${h * 0.5} L 0,${h * 0.5} Z`;
        case OverlayShape.Star:
            return `M ${w * 0.5},0 L ${w * 0.61},${h * 0.35} L ${w * 0.98},${h * 0.35} L ${w * 0.68},${h * 0.57} L ${w * 0.79},${h * 0.91} L ${w * 0.5},${h * 0.70} L ${w * 0.21},${h * 0.91} L ${w * 0.32},${h * 0.57} L ${w * 0.02},${h * 0.35} L ${w * 0.39},${h * 0.35} Z`;
        case OverlayShape.Semicircle:
            return `M0,${h} A${w / 2},${h / 2} 0 0 1 ${w},${h} Z`;
        case OverlayShape.None:
        case OverlayShape.Rectangle:
        default:
            return `M0,0 L${w},0 L${w},${h} L0,${h} Z`;
    }
}

export const ImageLayer: React.FC<ImageLayerProps> = ({ layerData, isSelected, onSelect, onUpdate, isLoading }) => {
    const { x, y, width, height, rotation, imageUrl, clipShape, stroke, background } = layerData;
    const ref = useRef<HTMLDivElement>(null);

    const clipPathId = `clip-${layerData.id}`;

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        const startX = e.clientX - x;
        const startY = e.clientY - y;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            onUpdate({ x: moveEvent.clientX - startX, y: moveEvent.clientY - startY });
        };
        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleResizeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        const startWidth = width;
        const startHeight = height;
        const startX = e.clientX;
        const startY = e.clientY;

        const handleMouseMove = (moveEvent: MouseEvent) => {
             const dx = moveEvent.clientX - startX;
             const dy = moveEvent.clientY - startY;
             onUpdate({ width: Math.max(20, startWidth + dx), height: Math.max(20, startHeight + dy) });
        };
        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleRotateMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        if(!ref.current) return;

        const box = ref.current.getBoundingClientRect();
        const centerX = box.left + box.width / 2;
        const centerY = box.top + box.height / 2;
        const startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
        const startRotation = rotation;
        
        const handleMouseMove = (moveEvent: MouseEvent) => {
            const currentAngle = Math.atan2(moveEvent.clientY - centerY, moveEvent.clientX - centerX) * (180 / Math.PI);
            const newRotation = startRotation + (currentAngle - startAngle);
            onUpdate({ rotation: newRotation });
        };
        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const imageStyle: React.CSSProperties = {};
    if (clipShape !== OverlayShape.None) {
        imageStyle.clipPath = `url(#${clipPathId})`;
    }
    
    const shapePath = getShapePathForSVG(clipShape, 100, 100);

    return (
        <div
            ref={ref}
            onMouseDown={handleMouseDown}
            style={{
                position: 'absolute',
                left: `${x}px`,
                top: `${y}px`,
                width: `${width}px`,
                height: `${height}px`,
                transform: `rotate(${rotation}deg)`,
                cursor: 'grab',
                outline: isSelected ? '2px dashed #14b8a6' : 'none',
                padding: '4px',
                userSelect: 'none',
                zIndex: 5, // Between overlays and text
            }}
        >
            <div className="relative w-full h-full">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute top-0 left-0">
                    <defs>
                        <clipPath id={clipPathId} clipPathUnits="objectBoundingBox">
                            <ClipPathShape shape={clipShape} id="" />
                        </clipPath>
                    </defs>
                    
                    {background?.enabled && (
                        <path
                            d={shapePath}
                            fill={background.color}
                        />
                    )}

                    {imageUrl && (
                         <image href={imageUrl} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={imageStyle} />
                    )}
                    {stroke.enabled && (
                        <path 
                            d={shapePath}
                            fill="none"
                            stroke={stroke.color}
                            strokeWidth={stroke.width * 2} // Multiply by 2 because stroke is centered on the path
                            strokeLinejoin="round"
                        />
                    )}
                </svg>

                {isLoading && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white">
                        <IconRefresh spinning={true} />
                    </div>
                )}
                 {!imageUrl && !isLoading && (
                    <div className="absolute inset-0 bg-gray-700 bg-opacity-80 flex items-center justify-center text-white text-center p-2" style={imageStyle}>
                        <span>Tải lên hoặc tạo ảnh</span>
                    </div>
                )}

                {isSelected && (
                    <>
                        <div 
                          onMouseDown={handleResizeMouseDown}
                          className="absolute -right-1 -bottom-1 w-4 h-4 bg-white border-2 border-teal-500 rounded-full cursor-se-resize"
                          title="Thay đổi kích thước"
                        />
                        <div 
                          onMouseDown={handleRotateMouseDown}
                          className="absolute -right-1 -top-1 w-4 h-4 bg-white border-2 border-teal-500 rounded-full cursor-alias"
                          title="Xoay"
                        />
                    </>
                )}
            </div>
        </div>
    );
};
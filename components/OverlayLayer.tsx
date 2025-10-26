import React, { useRef, useState } from 'react';
import { OverlayLayerData, OverlayShape, GradientType } from '../types';

interface OverlayLayerProps {
    layerData: OverlayLayerData;
    isSelected: boolean;
    onSelect: () => void;
    onUpdate: (newProps: Partial<OverlayLayerData>) => void;
}

const ShapeRenderer: React.FC<{ layerData: OverlayLayerData }> = ({ layerData }) => {
    const { shape, width, height, color, opacity, gradientType } = layerData;

    const fillId = `grad-${layerData.id}`;
    let gradientDef;
    let fill = color;

    if (gradientType !== GradientType.None) {
        let x1 = '0%', y1 = '0%', x2 = '0%', y2 = '0%';
        if (gradientType === GradientType.ToRight) { x2 = '100%'; }
        else if (gradientType === GradientType.ToLeft) { x1 = '100%'; }
        else if (gradientType === GradientType.ToBottom) { y2 = '100%'; }
        else if (gradientType === GradientType.ToTop) { y1 = '100%'; }
        
        gradientDef = (
            <linearGradient id={fillId} x1={x1} y1={y1} x2={x2} y2={y2}>
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
        );
        fill = `url(#${fillId})`;
    }

    const commonProps = {
        width: "100%",
        height: "100%",
        fill,
        opacity,
    };

    let shapeElement;
    switch (shape) {
        case OverlayShape.Rectangle:
            shapeElement = <rect {...commonProps} />;
            break;
        case OverlayShape.Circle:
            shapeElement = <ellipse cx="50%" cy="50%" rx="50%" ry="50%" {...commonProps} />;
            break;
        case OverlayShape.Triangle:
            shapeElement = <polygon points={`0,${height} ${width / 2},0 ${width},${height}`} {...commonProps} />;
            break;
        case OverlayShape.Hexagon:
            shapeElement = <polygon points={`${width * 0.25},0 ${width * 0.75},0 ${width},${height/2} ${width * 0.75},${height} ${width * 0.25},${height} 0,${height/2}`} {...commonProps} />;
            break;
        case OverlayShape.Arrow:
            shapeElement = <polygon points={`${width/2},0 ${width},${height/2} ${width*0.75},${height/2} ${width*0.75},${height} ${width*0.25},${height} ${width*0.25},${height/2} 0,${height/2}`} {...commonProps} />;
            break;
        case OverlayShape.Star:
            const outerR = Math.min(width, height) / 2;
            const innerR = outerR / 2;
            let points = "";
            for (let i = 0; i < 10; i++) {
                const r = (i % 2 === 0) ? outerR : innerR;
                const angle = i * Math.PI / 5;
                points += `${width/2 + r * Math.sin(angle)},${height/2 - r * Math.cos(angle)} `;
            }
            shapeElement = <polygon points={points} {...commonProps} />;
            break;
        case OverlayShape.Semicircle:
             shapeElement = <path d={`M0,${height} A${width/2},${height} 0 0 1 ${width},${height} Z`} {...commonProps} />;
             break;
        default:
            shapeElement = <rect {...commonProps} />;
    }

    return (
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
            <defs>{gradientDef}</defs>
            {shapeElement}
        </svg>
    );
};

export const OverlayLayer: React.FC<OverlayLayerProps> = ({ layerData, isSelected, onSelect, onUpdate }) => {
    const { x, y, width, height, rotation } = layerData;
    const ref = useRef<HTMLDivElement>(null);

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
                outline: isSelected ? '2px dashed #8b5cf6' : 'none',
                padding: '4px',
                userSelect: 'none',
                zIndex: 1,
            }}
        >
           <ShapeRenderer layerData={layerData} />

            {isSelected && (
                <>
                    <div 
                      onMouseDown={handleResizeMouseDown}
                      className="absolute -right-1 -bottom-1 w-4 h-4 bg-white border-2 border-purple-500 rounded-full cursor-se-resize"
                      title="Thay đổi kích thước"
                    />
                    <div 
                      onMouseDown={handleRotateMouseDown}
                      className="absolute -right-1 -top-1 w-4 h-4 bg-white border-2 border-purple-500 rounded-full cursor-alias"
                      title="Xoay"
                    />
                </>
            )}
        </div>
    );
};
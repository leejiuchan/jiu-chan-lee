import React, { useRef, useState } from 'react';
import { TextLayerData } from '../types';

interface TextLayerProps {
    layerData: TextLayerData;
    isSelected: boolean;
    onSelect: () => void;
    onUpdate: (newProps: Partial<TextLayerData>) => void;
}

export const TextLayer: React.FC<TextLayerProps> = ({ layerData, isSelected, onSelect, onUpdate }) => {
    const { text, color, fontSize, fontFamily, fontWeight, x, y, stroke, opacity } = layerData;
    const ref = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        setIsDragging(true);
        const startX = e.clientX - x;
        const startY = e.clientY - y;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            onUpdate({ x: moveEvent.clientX - startX, y: moveEvent.clientY - startY });
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleResizeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        setIsResizing(true);
        const startSize = fontSize;
        const startX = e.clientX;
        
        const handleMouseMove = (moveEvent: MouseEvent) => {
            const dx = moveEvent.clientX - startX;
            const newSize = Math.max(10, startSize + dx / 2);
            onUpdate({ fontSize: newSize });
        };
    
        const handleMouseUp = () => {
            setIsResizing(false);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const textStyle: React.CSSProperties = {
        color,
        fontSize: `${fontSize}px`,
        fontFamily,
        whiteSpace: 'nowrap',
        fontWeight: fontWeight,
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        opacity: opacity,
    };

    if (stroke.enabled) {
        textStyle.WebkitTextStroke = `${stroke.width}px ${stroke.color}`;
        (textStyle as any).paintOrder = 'stroke fill';
    }

    return (
        <div
            ref={ref}
            onMouseDown={handleMouseDown}
            style={{
                position: 'absolute',
                left: `${x}px`,
                top: `${y}px`,
                cursor: isDragging ? 'grabbing' : 'grab',
                outline: isSelected ? '2px dashed #0ea5e9' : 'none',
                padding: '4px',
                userSelect: 'none',
                zIndex: 10, // Text layers always on top of overlays
            }}
        >
            <div style={textStyle}>
                {text}
            </div>

            {isSelected && (
                <>
                    <div 
                      onMouseDown={handleResizeMouseDown}
                      className="absolute -right-1 -bottom-1 w-4 h-4 bg-white border-2 border-blue-500 rounded-full cursor-se-resize"
                      title="Thay đổi kích thước"
                    />
                </>
            )}
        </div>
    );
};
import React, { useRef } from 'react';
import { InstructionLayerData, InstructionShape } from '../types';
import {
    IconHandDrawnArrow, IconHandDrawnCircle, IconHandDrawnSwirl, IconHandDrawnBox,
    IconHandDrawnScribble, IconHandDrawnUnderline, IconHandDrawnX, IconHandDrawnCurvedArrow,
    IconHandDrawnDoubleArrow, IconHandDrawnHighlight, IconHandDrawnStarburst, IconHandDrawnCheckmark,
    IconHandDrawnExclamation, IconHandDrawnQuestion, IconHandDrawnZigzag,
    IconRotate, IconScale, IconStretchHorizontal, IconStretchVertical
} from './Icons';

interface InstructionLayerProps {
    layerData: InstructionLayerData;
    isSelected: boolean;
    onSelect: () => void;
    onUpdate: (newProps: Partial<InstructionLayerData>) => void;
}

const ShapeRenderer: React.FC<{ layerData: InstructionLayerData }> = ({ layerData }) => {
    const { shape, strokeWidth } = layerData;

    const commonProps = {
        className: "w-full h-full",
        strokeWidth: strokeWidth,
    };

    let shapeElement;
    switch (shape) {
        case InstructionShape.Arrow:
            shapeElement = <IconHandDrawnArrow {...commonProps} />;
            break;
        case InstructionShape.Circle:
            shapeElement = <IconHandDrawnCircle {...commonProps} />;
            break;
        case InstructionShape.Swirl:
            shapeElement = <IconHandDrawnSwirl {...commonProps} />;
            break;
        case InstructionShape.Box:
            shapeElement = <IconHandDrawnBox {...commonProps} />;
            break;
        case InstructionShape.Scribble:
            shapeElement = <IconHandDrawnScribble {...commonProps} />;
            break;
        case InstructionShape.Underline:
            shapeElement = <IconHandDrawnUnderline {...commonProps} />;
            break;
        case InstructionShape.XMark:
            shapeElement = <IconHandDrawnX {...commonProps} />;
            break;
        case InstructionShape.CurvedArrow:
            shapeElement = <IconHandDrawnCurvedArrow {...commonProps} />;
            break;
        case InstructionShape.DoubleArrow:
            shapeElement = <IconHandDrawnDoubleArrow {...commonProps} />;
            break;
        case InstructionShape.Highlight:
            shapeElement = <IconHandDrawnHighlight {...commonProps} />;
            break;
        case InstructionShape.Starburst:
            shapeElement = <IconHandDrawnStarburst {...commonProps} />;
            break;
        case InstructionShape.Checkmark:
            shapeElement = <IconHandDrawnCheckmark {...commonProps} />;
            break;
        case InstructionShape.Exclamation:
            shapeElement = <IconHandDrawnExclamation {...commonProps} />;
            break;
        case InstructionShape.Question:
            shapeElement = <IconHandDrawnQuestion {...commonProps} />;
            break;
        case InstructionShape.Zigzag:
            shapeElement = <IconHandDrawnZigzag {...commonProps} />;
            break;
        default:
            shapeElement = <div />;
    }

    return shapeElement;
};

export const InstructionLayer: React.FC<InstructionLayerProps> = ({ layerData, isSelected, onSelect, onUpdate }) => {
    const { x, y, width, height, rotation, color, opacity, flipHorizontal, flipVertical } = layerData;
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
    
    const handleScaleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        const startWidth = width;
        const startX = e.clientX;
        const startY = e.clientY;
        const aspectRatio = width / height;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const dx = moveEvent.clientX - startX;
            const dy = moveEvent.clientY - startY;

            let newWidth;
            if (Math.abs(dx) > Math.abs(dy)) {
                newWidth = startWidth + dx;
            } else {
                const newHeight = startWidth / aspectRatio + dy;
                newWidth = newHeight * aspectRatio;
            }

            onUpdate({ 
                width: Math.max(20, newWidth), 
                height: Math.max(20 / aspectRatio, newWidth / aspectRatio)
            });
        };

        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleStretchHorizontalMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        const startWidth = width;
        const startX = e.clientX;

        const handleMouseMove = (moveEvent: MouseEvent) => {
             const dx = moveEvent.clientX - startX;
             const newWidth = Math.max(20, startWidth + dx);
             onUpdate({ width: newWidth });
        };

        const handleMouseUp = () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    };

    const handleStretchVerticalMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onSelect();
        const startHeight = height;
        const startY = e.clientY;

        const handleMouseMove = (moveEvent: MouseEvent) => {
             const dy = moveEvent.clientY - startY;
             const newHeight = Math.max(20, startHeight + dy);
             onUpdate({ height: newHeight });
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

    const Handle: React.FC<{
        positionClasses: string;
        cursor: string;
        title: string;
        onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;
        children: React.ReactNode;
    }> = ({ positionClasses, cursor, title, onMouseDown, children }) => (
        <div
            onMouseDown={onMouseDown}
            className={`absolute ${positionClasses} w-6 h-6 bg-white border-2 border-yellow-500 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-110 z-20`}
            style={{ cursor }}
            title={title}
        >
            {children}
        </div>
    );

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
                zIndex: 15,
            }}
        >
            <div
                className="w-full h-full"
                style={{
                    outline: isSelected ? '2px dashed #f59e0b' : 'none',
                    outlineOffset: '4px',
                    color: color,
                    opacity: opacity,
                    transform: `scaleX(${flipHorizontal ? -1 : 1}) scaleY(${flipVertical ? -1 : 1})`,
                }}
            >
                <ShapeRenderer layerData={layerData} />
            </div>

            {isSelected && (
                <>
                    <Handle
                        positionClasses="top-0 left-0 -translate-x-1/2 -translate-y-1/2"
                        cursor="alias"
                        title="Xoay"
                        onMouseDown={handleRotateMouseDown}
                    >
                        <IconRotate className="w-3 h-3 text-yellow-600" />
                    </Handle>
    
                    <Handle
                        positionClasses="top-0 right-0 translate-x-1/2 -translate-y-1/2"
                        cursor="ew-resize"
                        title="Kéo ngang"
                        onMouseDown={handleStretchHorizontalMouseDown}
                    >
                        <IconStretchHorizontal className="w-3 h-3 text-yellow-600" />
                    </Handle>
                    
                    <Handle
                        positionClasses="bottom-0 left-0 -translate-x-1/2 translate-y-1/2"
                        cursor="ns-resize"
                        title="Kéo dọc"
                        onMouseDown={handleStretchVerticalMouseDown}
                    >
                        <IconStretchVertical className="w-3 h-3 text-yellow-600" />
                    </Handle>
                    
                    <Handle
                        positionClasses="bottom-0 right-0 translate-x-1/2 translate-y-1/2"
                        cursor="se-resize"
                        title="Thay đổi kích thước"
                        onMouseDown={handleScaleMouseDown}
                    >
                        <IconScale className="w-3 h-3 text-yellow-600" />
                    </Handle>
                </>
            )}
        </div>
    );
};
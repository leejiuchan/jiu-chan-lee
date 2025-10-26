import React, { forwardRef } from 'react';
import { CanvasLayerData, OverlayLayerData, TextLayerData, ImageLayerData, AspectRatio, InstructionLayerData } from '../types';
import { TextLayer } from './TextLayer';
import { OverlayLayer } from './OverlayLayer';
import { ImageLayer } from './ImageLayer';
import { InstructionLayer } from './InstructionLayer';

interface CanvasProps {
    backgroundImage: string | null;
    layers: CanvasLayerData[];
    selectedLayerId: string | null;
    onSelectLayer: (id: string) => void;
    onUpdateLayer: (id: string, newProps: Partial<CanvasLayerData>) => void;
    onDeselectAll: () => void;
    aspectRatio: AspectRatio;
    isLayerLoading: { [key: string]: boolean };
}

export const Canvas = forwardRef<HTMLDivElement, CanvasProps>(
    ({ backgroundImage, layers, selectedLayerId, onSelectLayer, onUpdateLayer, onDeselectAll, aspectRatio, isLayerLoading }, ref) => {
        
        const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
            if (e.target === e.currentTarget) {
                onDeselectAll();
            }
        };

        const overlayLayers = layers.filter((layer): layer is OverlayLayerData => layer.type === 'overlay');
        const imageLayers = layers.filter((layer): layer is ImageLayerData => layer.type === 'image');
        const instructionLayers = layers.filter((layer): layer is InstructionLayerData => layer.type === 'instruction');
        const textLayers = layers.filter((layer): layer is TextLayerData => layer.type === 'text');

        const containerClasses = aspectRatio === '16:9'
            ? 'w-full aspect-[16/9] max-w-[1280px]'
            : 'h-[75vh] aspect-[9/16]';

        return (
            <div 
                ref={ref}
                onClick={handleCanvasClick}
                className={`relative ${containerClasses} bg-gray-700 shadow-2xl overflow-hidden rounded-lg border-4 border-gray-700`}
            >
                {backgroundImage ? (
                    <img src={backgroundImage} alt="Generated background" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                        <p>Nền sẽ hiển thị ở đây</p>
                    </div>
                )}
                
                {overlayLayers.map(layer => (
                    <OverlayLayer
                        key={layer.id}
                        layerData={layer}
                        isSelected={layer.id === selectedLayerId}
                        onSelect={() => onSelectLayer(layer.id)}
                        onUpdate={(newProps) => onUpdateLayer(layer.id, newProps)}
                    />
                ))}

                {imageLayers.map(layer => (
                    <ImageLayer
                        key={layer.id}
                        layerData={layer}
                        isSelected={layer.id === selectedLayerId}
                        onSelect={() => onSelectLayer(layer.id)}
                        onUpdate={(newProps) => onUpdateLayer(layer.id, newProps)}
                        isLoading={isLayerLoading[layer.id] || false}
                    />
                ))}

                {instructionLayers.map(layer => (
                    <InstructionLayer
                        key={layer.id}
                        layerData={layer}
                        isSelected={layer.id === selectedLayerId}
                        onSelect={() => onSelectLayer(layer.id)}
                        onUpdate={(newProps) => onUpdateLayer(layer.id, newProps)}
                    />
                ))}

                {textLayers.map(layer => (
                    <TextLayer
                        key={layer.id}
                        layerData={layer}
                        isSelected={layer.id === selectedLayerId}
                        onSelect={() => onSelectLayer(layer.id)}
                        onUpdate={(newProps) => onUpdateLayer(layer.id, newProps)}
                    />
                ))}
            </div>
        );
    }
);
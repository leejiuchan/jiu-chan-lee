import React, { useState, useRef } from 'react';
import { ImageLayerData, OverlayShape } from '../types';
import { OVERLAY_SHAPES } from '../constants';
import { IconTrash, IconUpload, IconRefresh } from './Icons';

interface ImageToolbarProps {
    layer: ImageLayerData;
    updateLayer: (newProps: Partial<ImageLayerData>) => void;
    onDelete: () => void;
    onRegenerate: (id: string, newPrompt: string) => Promise<void>;
    onUpload: (id: string, file: File) => void;
    isLoading: boolean;
}

export const ImageToolbar: React.FC<ImageToolbarProps> = ({ layer, updateLayer, onDelete, onRegenerate, onUpload, isLoading }) => {
    
    const [prompt, setPrompt] = useState(layer.prompt);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const controlClass = "flex items-center gap-2 bg-gray-700 p-2 rounded-lg";
    const labelClass = "text-xs font-semibold text-gray-400";
    const inputClass = "bg-gray-600 border-none rounded p-1 text-white w-full focus:ring-2 focus:ring-blue-500 focus:outline-none";

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(layer.id, e.target.files[0]);
        }
    };
    
    const handleRegenerateClick = () => {
        if (prompt) {
            onRegenerate(layer.id, prompt);
        }
    };
    
    const handleStrokeChange = (newStrokeProps: Partial<ImageLayerData['stroke']>) => {
        updateLayer({
            stroke: {
                ...layer.stroke,
                ...newStrokeProps,
            },
        });
    };

    const handleBackgroundChange = (newBackgroundProps: Partial<NonNullable<ImageLayerData['background']>>) => {
        updateLayer({
            background: {
                enabled: layer.background?.enabled ?? false,
                color: layer.background?.color ?? '#FFFFFF',
                ...newBackgroundProps,
            },
        });
    };

    return (
        <div className="bg-gray-800 border-t-2 border-gray-700 mt-4 p-2 rounded-b-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 items-center">
                
                {/* Image Source */}
                <div className={`${controlClass} lg:col-span-2 flex-wrap`}>
                    <div className="w-full flex gap-2">
                        <input
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Mô tả ảnh..."
                            className={inputClass}
                        />
                        <button
                            onClick={handleRegenerateClick}
                            disabled={isLoading}
                            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-1 px-3 rounded-md transition-colors"
                        >
                           <IconRefresh spinning={isLoading} />
                           {isLoading ? '' : 'Tạo'}
                        </button>
                    </div>
                     <div className="w-full flex items-center justify-between pt-2">
                         <div className="flex items-center gap-2">
                            <label htmlFor="gen-bg-color" className="text-sm font-medium text-gray-300">Nền AI:</label>
                             <input
                                id="gen-bg-color"
                                type="color"
                                value={layer.generationBackground === 'transparent' ? '#FFFFFF' : layer.generationBackground}
                                onChange={(e) => updateLayer({ generationBackground: e.target.value })}
                                className="w-8 h-8 p-0 border-none rounded-md cursor-pointer bg-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Màu nền khi tạo ảnh"
                                disabled={layer.generationBackground === 'transparent'}
                            />
                            <button
                                onClick={() => updateLayer({ generationBackground: layer.generationBackground === 'transparent' ? '#FFFFFF' : 'transparent' })}
                                className={`text-xs px-2 py-1 rounded transition-colors ${
                                    layer.generationBackground === 'transparent'
                                    ? 'bg-teal-500 text-white font-semibold'
                                    : 'bg-gray-500 hover:bg-gray-400 text-gray-200'
                                }`}
                            >
                                Trong suốt
                            </button>
                         </div>
                         <button onClick={handleUploadClick} className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300">
                             <IconUpload />
                             Tải ảnh lên
                         </button>
                         <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/png, image/jpeg, image/webp"
                            className="hidden"
                        />
                     </div>
                </div>

                {/* Shape Select */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="shape-select" className={labelClass}>Hình dạng</label>
                    <div className="relative w-full">
                        <select
                            id="shape-select"
                            value={layer.clipShape}
                            onChange={(e) => updateLayer({ clipShape: e.target.value as OverlayShape })}
                            className={`${inputClass} appearance-none pl-8`}
                        >
                            {OVERLAY_SHAPES.map(({ value, name }) => (
                                <option key={value} value={value}>
                                    {name}
                                </option>
                            ))}
                        </select>
                         <span className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none">
                            {React.createElement(OVERLAY_SHAPES.find(s => s.value === layer.clipShape)!.Icon, { className: "h-4 w-4 text-white" })}
                        </span>
                    </div>
                </div>

                 {/* Stroke Toggle & Options */}
                <div className={`${controlClass} flex-wrap lg:col-span-1`}>
                     <div className="flex items-center gap-2">
                         <input
                            id="img-stroke-toggle"
                            type="checkbox"
                            checked={layer.stroke.enabled}
                            onChange={(e) => handleStrokeChange({ enabled: e.target.checked })}
                            className="w-4 h-4 text-blue-600 bg-gray-600 border-gray-500 rounded focus:ring-blue-500"
                         />
                         <label htmlFor="img-stroke-toggle" className={labelClass}>Viền</label>
                     </div>
                     {layer.stroke.enabled && (
                         <div className="flex items-center gap-2 pt-2 w-full">
                            <input
                                type="color"
                                value={layer.stroke.color}
                                onChange={(e) => handleStrokeChange({ color: e.target.value })}
                                className="w-8 h-8 p-0 border-none cursor-pointer bg-transparent"
                            />
                            <input
                                type="range"
                                min="1"
                                max="50"
                                value={layer.stroke.width}
                                onChange={(e) => handleStrokeChange({ width: parseInt(e.target.value, 10) })}
                                className="w-full"
                            />
                            <span className="text-sm w-8 text-center">{layer.stroke.width}</span>
                         </div>
                     )}
                </div>

                 {/* Background Toggle & Options */}
                 <div className={`${controlClass} flex-wrap lg:col-span-1`}>
                     <div className="flex items-center gap-2">
                         <input
                            id="img-bg-toggle"
                            type="checkbox"
                            checked={layer.background?.enabled ?? false}
                            onChange={(e) => handleBackgroundChange({ enabled: e.target.checked })}
                            className="w-4 h-4 text-blue-600 bg-gray-600 border-gray-500 rounded focus:ring-blue-500"
                         />
                         <label htmlFor="img-bg-toggle" className={labelClass}>Nền</label>
                     </div>
                     {layer.background?.enabled && (
                         <div className="flex items-center gap-2 pt-2 w-full">
                            <input
                                type="color"
                                value={layer.background?.color ?? '#ffffff'}
                                onChange={(e) => handleBackgroundChange({ color: e.target.value })}
                                className="w-8 h-8 p-0 border-none cursor-pointer bg-transparent"
                                title="Màu nền"
                            />
                         </div>
                     )}
                </div>

                 {/* Rotation Control */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="img-rotation" className={labelClass}>Xoay</label>
                    <input
                        id="img-rotation"
                        type="range"
                        min="-180"
                        max="180"
                        step="1"
                        value={layer.rotation}
                        onChange={(e) => updateLayer({ rotation: parseFloat(e.target.value) })}
                        className="w-full"
                    />
                    <div className="relative w-20">
                        <input
                            type="number"
                            min="-360"
                            max="360"
                            value={Math.round(layer.rotation)}
                            onChange={(e) => {
                                const parsedValue = parseFloat(e.target.value);
                                if (!isNaN(parsedValue)) {
                                    updateLayer({ rotation: parsedValue });
                                }
                            }}
                            className={`${inputClass} w-full text-center pr-4`}
                        />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">°</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-2 lg:col-span-1">
                     <button
                        onClick={onDelete}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold p-2 rounded-md transition-colors h-full flex items-center"
                        title="Xóa lớp ảnh"
                    >
                        <IconTrash />
                    </button>
                </div>
            </div>
        </div>
    );
};
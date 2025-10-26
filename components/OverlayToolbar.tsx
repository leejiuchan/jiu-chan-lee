import React from 'react';
import { OverlayLayerData, OverlayShape, GradientType } from '../types';
import { OVERLAY_SHAPES, GRADIENT_TYPES } from '../constants';
import { IconTrash } from './Icons';

interface OverlayToolbarProps {
    layer: OverlayLayerData;
    updateLayer: (newProps: Partial<OverlayLayerData>) => void;
    onDelete: () => void;
}

export const OverlayToolbar: React.FC<OverlayToolbarProps> = ({ layer, updateLayer, onDelete }) => {
    
    const controlClass = "flex items-center gap-2 bg-gray-700 p-2 rounded-lg";
    const labelClass = "text-xs font-semibold text-gray-400";
    const inputClass = "bg-gray-600 border-none rounded p-1 text-white w-full focus:ring-2 focus:ring-blue-500 focus:outline-none";

    return (
        <div className="bg-gray-800 border-t-2 border-gray-700 mt-4 p-2 rounded-b-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center">
                
                {/* Shape Select */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="shape-select" className={labelClass}>Hình dạng</label>
                    <div className="relative w-full">
                        <select
                            id="shape-select"
                            value={layer.shape}
                            onChange={(e) => updateLayer({ shape: e.target.value as OverlayShape })}
                            className={`${inputClass} appearance-none pl-8`}
                        >
                            {OVERLAY_SHAPES.map(({ value, name }) => (
                                <option key={value} value={value}>
                                    {name}
                                </option>
                            ))}
                        </select>
                         <span className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none">
                            {React.createElement(OVERLAY_SHAPES.find(s => s.value === layer.shape)!.Icon, { className: "h-4 w-4 text-white" })}
                        </span>
                    </div>
                </div>

                {/* Color & Opacity */}
                <div className={`${controlClass} lg:col-span-2`}>
                     <label htmlFor="overlay-color" className={labelClass}>Màu</label>
                     <input
                        id="overlay-color"
                        type="color"
                        value={layer.color}
                        onChange={(e) => updateLayer({ color: e.target.value })}
                        className="w-8 h-8 p-0 border-none cursor-pointer bg-transparent"
                        title="Màu lớp phủ"
                    />
                    <label htmlFor="overlay-opacity" className={labelClass}>Độ mờ</label>
                    <input
                        id="overlay-opacity"
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={layer.opacity * 100}
                        onChange={(e) => updateLayer({ opacity: parseInt(e.target.value, 10) / 100 })}
                        className="w-full"
                    />
                    <span className="text-sm w-12 text-center">{Math.round(layer.opacity * 100)}%</span>
                </div>

                 {/* Gradient Type */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="gradient-select" className={labelClass}>Hiệu ứng</label>
                    <select
                        id="gradient-select"
                        value={layer.gradientType}
                        onChange={(e) => updateLayer({ gradientType: e.target.value as GradientType })}
                        className={`${inputClass} appearance-none`}
                    >
                        {GRADIENT_TYPES.map(grad => (
                            <option key={grad.value} value={grad.value}>
                                {grad.name}
                            </option>
                        ))}
                    </select>
                </div>
                
                 {/* Rotation Control */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="overlay-rotation" className={labelClass}>Xoay</label>
                    <input
                        id="overlay-rotation"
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
                        title="Xóa lớp phủ"
                    >
                        <IconTrash />
                    </button>
                </div>
            </div>
        </div>
    );
};

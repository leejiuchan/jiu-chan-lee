import React from 'react';
import { TextLayerData } from '../types';
import { FONT_FAMILIES } from '../constants';
import { IconTrash } from './Icons';

interface TextToolbarProps {
    layer: TextLayerData;
    updateLayer: (newProps: Partial<TextLayerData>) => void;
    onDelete: () => void;
}

export const TextToolbar: React.FC<TextToolbarProps> = ({ layer, updateLayer, onDelete }) => {

    const handleStrokeChange = (newStrokeProps: Partial<TextLayerData['stroke']>) => {
        updateLayer({
            stroke: {
                ...layer.stroke,
                ...newStrokeProps,
            },
        });
    };
    
    const controlClass = "flex items-center gap-2 bg-gray-700 p-2 rounded-lg";
    const labelClass = "text-xs font-semibold text-gray-400";
    const inputClass = "bg-gray-600 border-none rounded p-1 text-white w-full focus:ring-2 focus:ring-blue-500 focus:outline-none";

    return (
        <div className="bg-gray-800 border-t-2 border-gray-700 mt-4 p-2 rounded-b-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 items-center">
                {/* Text Content */}
                <div className={`${controlClass} lg:col-span-2`}>
                    <label htmlFor="text-input" className={labelClass}>Nội dung</label>
                    <input
                        id="text-input"
                        type="text"
                        value={layer.text}
                        onChange={(e) => updateLayer({ text: e.target.value })}
                        className={inputClass}
                    />
                </div>

                {/* Font Family */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="font-select" className={labelClass}>Font</label>
                    <select
                        id="font-select"
                        value={layer.fontFamily}
                        onChange={(e) => updateLayer({ fontFamily: e.target.value })}
                        className={`${inputClass} appearance-none`}
                    >
                        {FONT_FAMILIES.map(font => (
                            <option key={font.name} value={font.value} style={{ fontFamily: font.value }}>
                                {font.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Font Size & Color */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="size-input" className={labelClass}>Cỡ</label>
                    <input
                        id="size-input"
                        type="range"
                        min="10"
                        max="200"
                        value={layer.fontSize}
                        onChange={(e) => updateLayer({ fontSize: parseInt(e.target.value, 10) })}
                        className="w-full"
                    />
                    <span className="text-sm w-8 text-center">{layer.fontSize}</span>
                     <input
                        id="color-input"
                        type="color"
                        value={layer.color}
                        onChange={(e) => updateLayer({ color: e.target.value })}
                        className="w-8 h-8 p-0 border-none cursor-pointer bg-transparent"
                        title="Màu chữ"
                    />
                </div>

                {/* Font Weight */}
                <div className={`${controlClass} lg:col-span-1`}>
                     <label htmlFor="font-weight" className={labelClass}>Độ dày</label>
                     <input
                        id="font-weight"
                        type="range"
                        min="100"
                        max="900"
                        step="100"
                        value={layer.fontWeight}
                        onChange={(e) => updateLayer({ fontWeight: parseInt(e.target.value, 10) })}
                        className="w-full"
                    />
                    <span className="text-sm w-10 text-center">{layer.fontWeight}</span>
                </div>
                
                {/* Stroke Toggle & Options */}
                <div className={`${controlClass} flex-wrap lg:col-span-1`}>
                     <div className="flex items-center gap-2">
                         <input
                            id="stroke-toggle"
                            type="checkbox"
                            checked={layer.stroke.enabled}
                            onChange={(e) => handleStrokeChange({ enabled: e.target.checked })}
                            className="w-4 h-4 text-blue-600 bg-gray-600 border-gray-500 rounded focus:ring-blue-500"
                         />
                         <label htmlFor="stroke-toggle" className={labelClass}>Viền</label>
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
                                max="20"
                                value={layer.stroke.width}
                                onChange={(e) => handleStrokeChange({ width: parseInt(e.target.value, 10) })}
                                className="w-full"
                            />
                            <span className="text-sm w-8 text-center">{layer.stroke.width}</span>
                         </div>
                     )}
                </div>

                {/* Text Opacity */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="opacity-input" className={labelClass}>Độ mờ</label>
                    <input
                        id="opacity-input"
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

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-2 lg:col-span-1">
                     <button
                        onClick={onDelete}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold p-2 rounded-md transition-colors h-full flex items-center"
                        title="Xóa lớp văn bản"
                    >
                        <IconTrash />
                    </button>
                </div>
            </div>
        </div>
    );
};
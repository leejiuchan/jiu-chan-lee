import React from 'react';
import { InstructionLayerData, InstructionShape } from '../types';
import { INSTRUCTION_SHAPES } from '../constants';
import { IconTrash, IconFlipHorizontal, IconFlipVertical } from './Icons';

interface InstructionToolbarProps {
    layer: InstructionLayerData;
    updateLayer: (newProps: Partial<InstructionLayerData>) => void;
    onDelete: () => void;
}

export const InstructionToolbar: React.FC<InstructionToolbarProps> = ({ layer, updateLayer, onDelete }) => {
    
    const controlClass = "flex items-center gap-2 bg-gray-700 p-2 rounded-lg";
    const labelClass = "text-xs font-semibold text-gray-400";
    const inputClass = "bg-gray-600 border-none rounded p-1 text-white w-full focus:ring-2 focus:ring-blue-500 focus:outline-none";

    return (
        <div className="bg-gray-800 border-t-2 border-gray-700 mt-4 p-2 rounded-b-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 items-center">
                
                {/* Shape Select */}
                <div className={`${controlClass} lg:col-span-2`}>
                    <label className={labelClass}>Hình dạng</label>
                    <div className="flex flex-wrap gap-1">
                        {INSTRUCTION_SHAPES.map(({ value, Icon, name }) => (
                           <button
                                key={value}
                                onClick={() => updateLayer({ shape: value as InstructionShape })}
                                className={`p-2 rounded-md transition-colors ${layer.shape === value ? 'bg-yellow-600' : 'bg-gray-600 hover:bg-gray-500'}`}
                                title={name}
                           >
                               <Icon className="h-5 w-5 text-white" />
                           </button>
                        ))}
                    </div>
                </div>

                {/* Color, Opacity & Stroke Width */}
                <div className={`${controlClass} lg:col-span-2`}>
                     <label htmlFor="instruction-color" className={labelClass}>Màu</label>
                     <input
                        id="instruction-color"
                        type="color"
                        value={layer.color}
                        onChange={(e) => updateLayer({ color: e.target.value })}
                        className="w-8 h-8 p-0 border-none cursor-pointer bg-transparent"
                        title="Màu chỉ dẫn"
                    />
                    <div className="flex items-center gap-2 flex-grow ml-2">
                        <label htmlFor="instruction-opacity" className={labelClass}>Mờ</label>
                        <input
                            id="instruction-opacity"
                            type="range"
                            min="0"
                            max="100"
                            step="1"
                            value={layer.opacity * 100}
                            onChange={(e) => updateLayer({ opacity: parseInt(e.target.value, 10) / 100 })}
                            className="w-full"
                        />
                    </div>
                    <div className="flex items-center gap-2 flex-grow ml-2">
                         <label htmlFor="instruction-stroke" className={labelClass}>Dày</label>
                         <input
                            id="instruction-stroke"
                            type="range"
                            min="1"
                            max="20"
                            step="0.5"
                            value={layer.strokeWidth}
                            onChange={(e) => updateLayer({ strokeWidth: parseFloat(e.target.value) })}
                            className="w-full"
                        />
                        <span className="text-sm w-10 text-center">{layer.strokeWidth.toFixed(1)}</span>
                    </div>
                </div>
                
                 {/* Rotation Control */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label htmlFor="instruction-rotation" className={labelClass}>Xoay</label>
                    <input
                        id="instruction-rotation"
                        type="range"
                        min="-180"
                        max="180"
                        step="1"
                        value={layer.rotation}
                        onChange={(e) => updateLayer({ rotation: parseFloat(e.target.value) })}
                        className="w-full"
                    />
                </div>

                {/* Flip Controls */}
                <div className={`${controlClass} lg:col-span-1`}>
                    <label className={labelClass}>Lật</label>
                    <div className="flex gap-2">
                        <button
                            onClick={() => updateLayer({ flipHorizontal: !layer.flipHorizontal })}
                            className={`p-2 rounded-md transition-colors ${layer.flipHorizontal ? 'bg-yellow-600' : 'bg-gray-600 hover:bg-gray-500'}`}
                            title="Lật ngang"
                        >
                            <IconFlipHorizontal className="h-5 w-5 text-white" />
                        </button>
                        <button
                            onClick={() => updateLayer({ flipVertical: !layer.flipVertical })}
                            className={`p-2 rounded-md transition-colors ${layer.flipVertical ? 'bg-yellow-600' : 'bg-gray-600 hover:bg-gray-500'}`}
                            title="Lật dọc"
                        >
                            <IconFlipVertical className="h-5 w-5 text-white" />
                        </button>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-2 lg:col-span-1">
                     <button
                        onClick={onDelete}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold p-2 rounded-md transition-colors h-full flex items-center"
                        title="Xóa lớp chỉ dẫn"
                    >
                        <IconTrash />
                    </button>
                </div>
            </div>
        </div>
    );
};
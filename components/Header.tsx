import React from 'react';
import { CanvasLayerData, TextLayerData, OverlayLayerData, AspectRatio, ImageLayerData, InstructionLayerData } from '../types';
import { TextToolbar } from './TextToolbar';
import { OverlayToolbar } from './OverlayToolbar';
import { ImageToolbar } from './ImageToolbar';
import { InstructionToolbar } from './InstructionToolbar';
import { IconPhoto, IconAspectRatio16x9, IconAspectRatio9x16, IconUpload, IconUndo, IconRedo } from './Icons';

interface HeaderProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    onGenerate: () => void;
    onAddText: () => void;
    onAddOverlay: () => void;
    onAddImage: () => void;
    onAddInstruction: () => void;
    isLoading: boolean;
    selectedLayer: CanvasLayerData | null;
    onUpdateLayer: (id: string, newProps: Partial<CanvasLayerData>) => void;
    onDeleteLayer: (id: string) => void;
    aspectRatio: AspectRatio;
    setAspectRatio: (ratio: AspectRatio) => void;
    onImageUpload: (file: File) => void;
    onRegenerateLayerImage: (id: string, newPrompt: string) => Promise<void>;
    onUploadLayerImage: (id: string, file: File) => void;
    isLayerLoading: { [key: string]: boolean };
    onUndo: () => void;
    onRedo: () => void;
    canUndo: boolean;
    canRedo: boolean;
}

export const Header: React.FC<HeaderProps> = ({
    prompt,
    setPrompt,
    onGenerate,
    onAddText,
    onAddOverlay,
    onAddImage,
    onAddInstruction,
    isLoading,
    selectedLayer,
    onUpdateLayer,
    onDeleteLayer,
    aspectRatio,
    setAspectRatio,
    onImageUpload,
    onRegenerateLayerImage,
    onUploadLayerImage,
    isLayerLoading,
    onUndo,
    onRedo,
    canUndo,
    canRedo
}) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onImageUpload(e.target.files[0]);
        }
    };

    return (
        <header className="bg-gray-800 shadow-lg p-4 z-10">
            <div className="container mx-auto flex flex-col md:flex-row items-center gap-4">
                <div className="w-full flex flex-col sm:flex-row gap-2 items-center">
                    <button
                        onClick={handleUploadClick}
                        className="flex-shrink-0 flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-bold h-[65px] px-4 rounded-md transition-colors w-full sm:w-auto"
                        title="Tải ảnh nền của bạn"
                    >
                        <IconUpload />
                        Tải ảnh
                    </button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                    />
                    <div className="relative flex-grow w-full">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                           <IconPhoto />
                        </span>
                        <input
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Hoặc mô tả ảnh nền để AI tạo..."
                            className="w-full bg-gray-700 border border-gray-600 rounded-md h-[65px] pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex w-full sm:w-auto gap-2">
                        <button
                            onClick={onGenerate}
                            disabled={isLoading}
                            className="flex flex-grow items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold h-[65px] px-4 rounded-md transition-colors"
                        >
                            {isLoading ? 'Đang tạo...' : 'Tạo nền'}
                        </button>
                        <div className="flex items-center gap-1 bg-gray-700 p-1 rounded-md h-[65px]">
                            <button 
                                onClick={() => setAspectRatio('16:9')}
                                className={`h-full px-2 rounded-md transition-colors ${aspectRatio === '16:9' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}
                                title="Tỷ lệ 16:9 (Ngang)"
                            >
                                <IconAspectRatio16x9 />
                            </button>
                            <button 
                                onClick={() => setAspectRatio('9:16')}
                                className={`h-full px-2 rounded-md transition-colors ${aspectRatio === '9:16' ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}
                                title="Tỷ lệ 9:16 (Dọc)"
                            >
                                <IconAspectRatio9x16 />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="h-8 w-px bg-gray-600 hidden md:block mx-4"></div>
                
                <div className="flex gap-2 w-full sm:w-auto">
                    <button
                        onClick={onUndo}
                        disabled={!canUndo}
                        className="flex-shrink-0 flex items-center justify-center bg-gray-600 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold h-[65px] w-[65px] rounded-md transition-colors"
                        title="Hoàn tác (Ctrl+Z)"
                    >
                       <IconUndo />
                    </button>
                    <button
                        onClick={onRedo}
                        disabled={!canRedo}
                        className="flex-shrink-0 flex items-center justify-center bg-gray-600 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold h-[65px] w-[65px] rounded-md transition-colors"
                        title="Làm lại (Ctrl+Y)"
                    >
                       <IconRedo />
                    </button>
                    <button
                        onClick={onAddText}
                        className="flex-grow flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-[65px] px-4 rounded-md transition-colors"
                    >
                        Thêm chữ
                    </button>
                     <button
                        onClick={onAddOverlay}
                        className="flex-grow flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white font-bold h-[65px] px-4 rounded-md transition-colors"
                    >
                        Thêm lớp phủ
                    </button>
                     <button
                        onClick={onAddImage}
                        className="flex-grow flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white font-bold h-[65px] px-4 rounded-md transition-colors"
                    >
                        Thêm ảnh
                    </button>
                    <button
                        onClick={onAddInstruction}
                        className="flex-grow flex items-center justify-center bg-yellow-600 hover:bg-yellow-700 text-white font-bold h-[65px] px-4 rounded-md transition-colors"
                    >
                        Thêm chỉ dẫn
                    </button>
                </div>
            </div>
            {selectedLayer?.type === 'text' && (
                <TextToolbar 
                    layer={selectedLayer as TextLayerData} 
                    updateLayer={(newProps) => onUpdateLayer(selectedLayer.id, newProps)}
                    onDelete={() => onDeleteLayer(selectedLayer.id)} 
                />
            )}
            {selectedLayer?.type === 'overlay' && (
                <OverlayToolbar
                    layer={selectedLayer as OverlayLayerData}
                    updateLayer={(newProps) => onUpdateLayer(selectedLayer.id, newProps)}
                    onDelete={() => onDeleteLayer(selectedLayer.id)}
                />
            )}
            {selectedLayer?.type === 'image' && (
                <ImageToolbar
                    layer={selectedLayer as ImageLayerData}
                    updateLayer={(newProps) => onUpdateLayer(selectedLayer.id, newProps)}
                    onDelete={() => onDeleteLayer(selectedLayer.id)}
                    onRegenerate={onRegenerateLayerImage}
                    onUpload={onUploadLayerImage}
                    isLoading={isLayerLoading[selectedLayer.id] || false}
                />
            )}
            {selectedLayer?.type === 'instruction' && (
                <InstructionToolbar
                    layer={selectedLayer as InstructionLayerData}
                    updateLayer={(newProps) => onUpdateLayer(selectedLayer.id, newProps)}
                    onDelete={() => onDeleteLayer(selectedLayer.id)}
                />
            )}
        </header>
    );
};
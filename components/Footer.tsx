import React from 'react';
import { IconDownload, IconRefresh } from './Icons';

interface FooterProps {
    onDownload: () => void;
    onRegenerate: () => void;
    isGenerating: boolean;
    isDownloading: boolean;
    hasBackground: boolean;
}

export const Footer: React.FC<FooterProps> = ({ 
    onDownload, 
    onRegenerate, 
    isGenerating, 
    isDownloading, 
    hasBackground,
}) => {
    return (
        <footer className="bg-gray-800 p-4 shadow-lg">
            <div className="container mx-auto flex justify-center items-center gap-4">
                <button
                    onClick={onDownload}
                    disabled={isDownloading || !hasBackground}
                    className={`flex items-center gap-2 font-bold py-2 px-6 h-12 rounded-md transition-all duration-300 transform hover:scale-105
                        ${isDownloading 
                            ? 'bg-yellow-500 text-gray-900 cursor-wait' 
                            : 'bg-green-600 hover:bg-green-700 text-white'}
                        ${!hasBackground && 'opacity-50 cursor-not-allowed'}`}
                >
                   <IconDownload />
                   {isDownloading ? 'Đang xử lý...' : 'Tải ảnh'}
                </button>
                <button
                    onClick={onRegenerate}
                    disabled={isGenerating || !hasBackground}
                    className={`flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 h-12 rounded-md transition-colors
                    ${(!hasBackground || isGenerating) && 'opacity-50 cursor-not-allowed'}`}
                >
                    <IconRefresh spinning={isGenerating} />
                    {isGenerating ? 'Đang tạo...' : 'Tạo lại ảnh nền'}
                </button>
            </div>
        </footer>
    );
};
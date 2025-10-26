
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Canvas } from './components/Canvas';
import { Footer } from './components/Footer';
import { generateImage, generateLayerImage } from './services/geminiService';
import { CanvasLayerData, TextLayerData, OverlayLayerData, OverlayShape, GradientType, AspectRatio, ImageLayerData, InstructionLayerData, InstructionShape } from './types';
import * as htmlToImage from 'html-to-image';

// Custom hook for managing state history (Undo/Redo)
const useHistoryState = <T extends unknown>(initialState: T) => {
    const [history, setHistory] = useState({
        past: [] as T[],
        present: initialState,
        future: [] as T[],
    });

    const canUndo = history.past.length > 0;
    const canRedo = history.future.length > 0;

    const setState = useCallback((newState: T | ((prevState: T) => T)) => {
        setHistory(currentHistory => {
            const newPresent = typeof newState === 'function'
                ? (newState as (prevState: T) => T)(currentHistory.present)
                : newState;

            if (JSON.stringify(newPresent) === JSON.stringify(currentHistory.present)) {
                return currentHistory;
            }

            return {
                past: [...currentHistory.past, currentHistory.present],
                present: newPresent,
                future: [],
            };
        });
    }, []);

    const undo = useCallback(() => {
        if (!canUndo) return;
        setHistory(currentHistory => {
            const previous = currentHistory.past[currentHistory.past.length - 1];
            const newPast = currentHistory.past.slice(0, currentHistory.past.length - 1);
            return {
                past: newPast,
                present: previous,
                future: [currentHistory.present, ...currentHistory.future],
            };
        });
    }, [canUndo]);

    const redo = useCallback(() => {
        if (!canRedo) return;
        setHistory(currentHistory => {
            const next = currentHistory.future[0];
            const newFuture = currentHistory.future.slice(1);
            return {
                past: [...currentHistory.past, currentHistory.present],
                present: next,
                future: newFuture,
            };
        });
    }, [canRedo]);

    return { state: history.present, setState, undo, redo, canUndo, canRedo };
};

interface AppState {
    layers: CanvasLayerData[];
    backgroundImage: string | null;
}

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('Một vụ nổ thiên hà đầy màu sắc, nghệ thuật số');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
    const [downloading, setDownloading] = useState(false);
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [isLayerLoading, setIsLayerLoading] = useState<{ [key: string]: boolean }>({});

    const { state, setState, undo, redo, canUndo, canRedo } = useHistoryState<AppState>({
        layers: [],
        backgroundImage: null,
    });
    const { layers, backgroundImage } = state;


    const canvasRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'z') {
                    e.preventDefault();
                    undo();
                }
                if (e.key === 'y') {
                    e.preventDefault();
                    redo();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [undo, redo]);

    const handleGenerate = useCallback(async () => {
        if (!prompt) {
            alert('Vui lòng nhập mô tả để tạo ảnh nền.');
            return;
        }
        setIsLoading(true);
        try {
            const imageB64 = await generateImage(prompt, aspectRatio);
            setState(prev => ({...prev, backgroundImage: `data:image/png;base64,${imageB64}`}));
        } catch (error) {
            console.error('Failed to generate image:', error);
            alert('Đã xảy ra lỗi khi tạo ảnh nền. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    }, [prompt, aspectRatio, setState]);
    
    const handleImageUpload = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            if (e.target && typeof e.target.result === 'string') {
                setState(prev => ({...prev, backgroundImage: e.target.result as string}));
            }
        };
        reader.readAsDataURL(file);
    };

    const handleAddText = () => {
        const newLayer: TextLayerData = {
            id: `text-${Date.now()}`,
            type: 'text',
            text: 'Văn bản mẫu',
            color: '#FFFFFF',
            fontSize: 64,
            fontFamily: 'Anton, sans-serif',
            fontWeight: 700,
            opacity: 1,
            x: 50,
            y: 50,
            stroke: {
                enabled: false,
                color: '#000000',
                width: 2,
            }
        };
        setState(prev => ({...prev, layers: [...prev.layers, newLayer]}));
        setSelectedLayerId(newLayer.id);
    };

    const handleAddOverlay = () => {
        const newOverlay: OverlayLayerData = {
            id: `overlay-${Date.now()}`,
            type: 'overlay',
            shape: OverlayShape.Rectangle,
            color: '#000000',
            gradientType: GradientType.None,
            opacity: 0.5,
            x: 100,
            y: 100,
            width: 300,
            height: 200,
            rotation: 0,
        };
        setState(prev => ({...prev, layers: [...prev.layers, newOverlay]}));
        setSelectedLayerId(newOverlay.id);
    };

    const handleAddImage = () => {
        const newImageLayer: ImageLayerData = {
            id: `image-${Date.now()}`,
            type: 'image',
            imageUrl: null,
            prompt: 'một con mèo dễ thương',
            clipShape: OverlayShape.Circle,
            stroke: {
                enabled: true,
                color: '#FFFFFF',
                width: 4,
            },
            x: 150,
            y: 150,
            width: 250,
            height: 250,
            rotation: 0,
            generationBackground: 'transparent',
            background: {
                enabled: false,
                color: '#ffffff',
            }
        };
        setState(prev => ({...prev, layers: [...prev.layers, newImageLayer]}));
        setSelectedLayerId(newImageLayer.id);
    };

    const handleAddInstruction = () => {
        const newInstructionLayer: InstructionLayerData = {
            id: `instruction-${Date.now()}`,
            type: 'instruction',
            shape: InstructionShape.Arrow,
            color: '#FF0000',
            opacity: 1,
            x: 200,
            y: 200,
            width: 150,
            height: 150,
            rotation: 0,
            strokeWidth: 4,
            flipHorizontal: false,
            flipVertical: false,
        };
        setState(prev => ({...prev, layers: [...prev.layers, newInstructionLayer]}));
        setSelectedLayerId(newInstructionLayer.id);
    };

    const handleRegenerateLayerImage = async (id: string, newPrompt: string) => {
        const layerToRegen = layers.find(l => l.id === id);
        if (layerToRegen?.type !== 'image') return;

        setIsLayerLoading(prev => ({ ...prev, [id]: true }));
        try {
            const imageB64 = await generateLayerImage(newPrompt, layerToRegen.generationBackground);
            handleUpdateLayer(id, { imageUrl: `data:image/png;base64,${imageB64}`, prompt: newPrompt });
        } catch (error) {
            console.error('Failed to generate layer image:', error);
            alert('Đã xảy ra lỗi khi tạo ảnh cho lớp. Vui lòng thử lại.');
        } finally {
            setIsLayerLoading(prev => ({ ...prev, [id]: false }));
        }
    };
    
    const handleUploadLayerImage = (id: string, file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            if (e.target && typeof e.target.result === 'string') {
                handleUpdateLayer(id, { imageUrl: e.target.result });
            }
        };
        reader.readAsDataURL(file);
    };
    
    const handleUpdateLayer = (id: string, newProps: Partial<CanvasLayerData>) => {
        setState(prev => ({
            ...prev,
            layers: prev.layers.map(layer =>
                layer.id === id ? ({ ...layer, ...newProps } as CanvasLayerData) : layer
            )
        }));
    };

    const handleDeleteLayer = (id: string) => {
        setState(prev => ({...prev, layers: prev.layers.filter(layer => layer.id !== id)}));
        if (selectedLayerId === id) {
            setSelectedLayerId(null);
        }
    };
    
    const handleDeselectAll = () => {
        setSelectedLayerId(null);
    };

    const handleDownload = async () => {
        if (!canvasRef.current) return;
        
        setSelectedLayerId(null);
        setDownloading(true);

        setTimeout(async () => {
            try {
                const dataUrl = await htmlToImage.toJpeg(canvasRef.current!, { quality: 0.95, pixelRatio: 2 });
                const link = document.createElement('a');
                link.download = 'thumbnail.jpg';
                link.href = dataUrl;
                link.click();
            } catch (error) {
                console.error('Oops, something went wrong!', error);
                alert('Không thể tải ảnh xuống. Vui lòng thử lại.');
            } finally {
               setDownloading(false);
            }
        }, 100);
    };
    
    const selectedLayer = layers.find(layer => layer.id === selectedLayerId) || null;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-[Montserrat]">
            <Header
                prompt={prompt}
                setPrompt={setPrompt}
                onGenerate={handleGenerate}
                onAddText={handleAddText}
                onAddOverlay={handleAddOverlay}
                onAddImage={handleAddImage}
                onAddInstruction={handleAddInstruction}
                isLoading={isLoading}
                selectedLayer={selectedLayer}
                onUpdateLayer={handleUpdateLayer}
                onDeleteLayer={handleDeleteLayer}
                aspectRatio={aspectRatio}
                setAspectRatio={setAspectRatio}
                onImageUpload={handleImageUpload}
                onRegenerateLayerImage={handleRegenerateLayerImage}
                onUploadLayerImage={handleUploadLayerImage}
                isLayerLoading={isLayerLoading}
                onUndo={undo}
                onRedo={redo}
                canUndo={canUndo}
                canRedo={canRedo}
            />
            <main className="flex-grow flex items-center justify-center p-4 md:p-8 overflow-hidden">
                <Canvas
                    ref={canvasRef}
                    backgroundImage={backgroundImage}
                    layers={layers}
                    selectedLayerId={selectedLayerId}
                    onSelectLayer={setSelectedLayerId}
                    onUpdateLayer={handleUpdateLayer}
                    onDeselectAll={handleDeselectAll}
                    aspectRatio={aspectRatio}
                    isLayerLoading={isLayerLoading}
                />
            </main>
            <Footer
                onDownload={handleDownload}
                onRegenerate={handleGenerate}
                isGenerating={isLoading}
                isDownloading={downloading}
                hasBackground={!!backgroundImage}
            />
        </div>
    );
};

export default App;

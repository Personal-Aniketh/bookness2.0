import { useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric';
import { Type, Square, Circle, Image as ImageIcon, Save, Undo, Redo, Download, Trash2, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export const Editor = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas | null>(null);
    const isInitialized = useRef(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Only initialize once
        if (canvasRef.current && !isInitialized.current) {
            isInitialized.current = true;

            const c = new fabric.Canvas(canvasRef.current, {
                width: 400,
                height: 600,
                backgroundColor: '#fff',
            });
            setFabricCanvas(c);

            // Add default text
            const text = new fabric.IText('Book Title', {
                left: 100,
                top: 100,
                fontFamily: 'Playfair Display',
                fontSize: 40,
                fill: '#CC0000',
            });
            c.add(text);
            c.renderAll();
        }

        return () => {
            if (fabricCanvas) {
                fabricCanvas.dispose();
                isInitialized.current = false;
            }
        };
    }, []);

    const addText = () => {
        const text = new fabric.IText('Add text here...', {
            left: 150,
            top: 150,
            fontFamily: 'Inter',
            fontSize: 20,
        });
        fabricCanvas?.add(text);
    };

    const addRect = () => {
        const rect = new fabric.Rect({
            left: 100,
            top: 100,
            fill: '#FF9933',
            width: 100,
            height: 100,
            opacity: 0.5,
        });
        fabricCanvas?.add(rect);
    };

    const addCircle = () => {
        const circle = new fabric.Circle({
            left: 150,
            top: 150,
            fill: '#1E3A8A',
            radius: 50,
            opacity: 0.5,
        });
        fabricCanvas?.add(circle);
    };

    const deleteObject = () => {
        const activeObjects = fabricCanvas?.getActiveObjects();
        if (activeObjects) {
            fabricCanvas?.remove(...activeObjects);
            fabricCanvas?.discardActiveObject();
            fabricCanvas?.renderAll();
        }
    };

    const handleSave = () => {
        toast.success('Project saved successfully!');
        setTimeout(() => navigate('/author'), 1500);
    };

    return (
        <div className="min-h-screen pt-16 bg-gray-100 dark:bg-bhutan-dark flex flex-col">
            {/* Editor Header */}
            <header className="bg-white dark:bg-bhutan-dark border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <Link to="/author" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-xl font-playfair font-bold">Canvas Studio</h1>
                    <span className="text-xs bg-bhutan-saffron/10 text-bhutan-saffron px-2 py-1 rounded font-bold uppercase tracking-widest">Draft</span>
                </div>

                <div className="flex items-center space-x-3">
                    <button className="p-2 text-gray-400 hover:text-bhutan-dark dark:hover:text-white transition-colors">
                        <Undo className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-bhutan-dark dark:hover:text-white transition-colors mr-4">
                        <Redo className="h-5 w-5" />
                    </button>
                    <button
                        onClick={handleSave}
                        className="bg-bhutan-crimson text-white px-6 py-2 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center space-x-2"
                    >
                        <Save className="h-4 w-4" />
                        <span>Save & Publish</span>
                    </button>
                </div>
            </header>

            {/* Workspace */}
            <div className="flex-1 flex overflow-hidden">
                {/* Toolbar */}
                <aside className="w-20 bg-white dark:bg-bhutan-dark border-r border-gray-200 dark:border-gray-800 flex flex-col items-center py-8 space-y-6">
                    <button onClick={addText} className="p-3 text-gray-500 hover:bg-bhutan-saffron/10 hover:text-bhutan-saffron rounded-2xl transition-all" title="Add Text">
                        <Type className="h-6 w-6" />
                    </button>
                    <button onClick={addRect} className="p-3 text-gray-500 hover:bg-bhutan-saffron/10 hover:text-bhutan-saffron rounded-2xl transition-all" title="Add Rectangle">
                        <Square className="h-6 w-6" />
                    </button>
                    <button onClick={addCircle} className="p-3 text-gray-500 hover:bg-bhutan-saffron/10 hover:text-bhutan-saffron rounded-2xl transition-all" title="Add Circle">
                        <Circle className="h-6 w-6" />
                    </button>
                    <button className="p-3 text-gray-500 hover:bg-bhutan-saffron/10 hover:text-bhutan-saffron rounded-2xl transition-all" title="Add Image">
                        <ImageIcon className="h-6 w-6" />
                    </button>
                    <div className="flex-1" />
                    <button onClick={deleteObject} className="p-3 text-gray-400 hover:text-red-500 rounded-2xl transition-all" title="Delete Selected">
                        <Trash2 className="h-6 w-6" />
                    </button>
                </aside>

                {/* Canvas Area */}
                <main className="flex-1 bg-gray-100 dark:bg-bhutan-dark/50 flex items-center justify-center p-12 overflow-auto">
                    <div className="bg-white shadow-2xl rounded-sm overflow-hidden" style={{ width: 400, height: 600 }}>
                        <canvas ref={canvasRef} />
                    </div>
                </main>

                {/* Properties Panel */}
                <aside className="w-72 bg-white dark:bg-bhutan-dark border-l border-gray-200 dark:border-gray-800 p-6 hidden xl:block">
                    <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-6 font-inter">Formatting</h3>
                    <div className="space-y-6">
                        <div>
                            <label className="text-xs font-bold text-gray-500 block mb-2 font-inter">Background Color</label>
                            <div className="flex space-x-2">
                                {['#FFFFFF', '#FF9933', '#CC0000', '#1E3A8A', '#1A1A1A'].map(color => (
                                    <button
                                        key={color}
                                        onClick={() => fabricCanvas?.set('backgroundColor', color).renderAll()}
                                        className="h-8 w-8 rounded-full border border-gray-200 shadow-sm transition-transform hover:scale-110"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-gray-500 block mb-2 font-inter">Opacity</label>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                defaultValue="1"
                                onChange={(e) => {
                                    const active = fabricCanvas?.getActiveObject();
                                    if (active) {
                                        active.set('opacity', parseFloat(e.target.value));
                                        fabricCanvas?.renderAll();
                                    }
                                }}
                                className="w-full accent-bhutan-saffron"
                            />
                        </div>

                        <div className="pt-6 border-t border-gray-100">
                            <button
                                onClick={() => {
                                    const dataURL = fabricCanvas?.toDataURL({
                                        multiplier: 1,
                                        format: 'png'
                                    });
                                    const link = document.createElement('a');
                                    link.download = 'book-cover.png';
                                    link.href = dataURL || '';
                                    link.click();
                                }}
                                className="w-full flex items-center justify-center space-x-2 border-2 border-gray-100 dark:border-gray-800 py-3 rounded-2xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all font-inter"
                            >
                                <Download className="h-4 w-4" />
                                <span>Download Draft</span>
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

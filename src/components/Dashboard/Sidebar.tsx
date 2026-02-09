
import React from 'react';
import { Settings, Sliders } from 'lucide-react';
import { GlassCard } from '../Layout/GlassCard';
import { FileUpload } from '../UI/FileUpload';

interface SidebarProps {
    onFileSelect: (file: File) => void;
    currentFileName?: string;
    smaWindow: number;
    setSmaWindow: (val: number) => void;
    rsiPeriod: number;
    setRsiPeriod: (val: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
    onFileSelect,
    currentFileName,
    smaWindow,
    setSmaWindow,
    rsiPeriod,
    setRsiPeriod
}) => {
    return (
        <aside className="w-full h-full flex flex-col gap-4">
            <FileUpload onFileSelect={onFileSelect} currentFileName={currentFileName} />

            <GlassCard className="flex-1">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-slate-700 pb-2">
                    <Settings size={20} className="text-primary" />
                    Parameters
                </h3>

                <div className="space-y-8">
                    {/* SMA Window Control */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded">
                            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                <Sliders size={16} /> SMA Window
                            </label>
                            <span className="text-primary font-bold bg-slate-900 px-2 py-1 rounded text-xs">
                                {smaWindow}
                            </span>
                        </div>
                        <input
                            type="range"
                            min="5"
                            max="200"
                            value={smaWindow}
                            onChange={(e) => setSmaWindow(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-blue-400"
                        />
                        <div className="flex justify-between text-xs text-slate-500 font-mono">
                            <span>5</span>
                            <span>200</span>
                        </div>
                    </div>

                    {/* RSI Period Control */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center bg-slate-800/50 p-2 rounded">
                            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                <Sliders size={16} /> RSI Period
                            </label>
                            <span className="text-primary font-bold bg-slate-900 px-2 py-1 rounded text-xs">
                                {rsiPeriod}
                            </span>
                        </div>
                        <input
                            type="range"
                            min="2"
                            max="50"
                            value={rsiPeriod}
                            onChange={(e) => setRsiPeriod(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-blue-400"
                        />
                        <div className="flex justify-between text-xs text-slate-500 font-mono">
                            <span>2</span>
                            <span>50</span>
                        </div>
                    </div>

                    <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded text-xs text-yellow-200/80">
                        <p><strong>Note:</strong> RSI is calculated using Simple Moving Average (SMA) of gains/losses, consistent with your notebook logic.</p>
                    </div>
                </div>
            </GlassCard>
        </aside>
    );
};

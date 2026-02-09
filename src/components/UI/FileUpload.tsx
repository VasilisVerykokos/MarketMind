
import React, { useRef } from 'react';
import { Upload, FileSpreadsheet } from 'lucide-react';
import { GlassCard } from '../Layout/GlassCard';

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    currentFileName?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, currentFileName }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <GlassCard className="mb-4">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Upload size={20} className="text-primary" />
                Data Source
            </h3>

            <div
                className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors hover:bg-slate-800/50"
                onClick={() => inputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={inputRef}
                    className="hidden"
                    accept=".csv"
                    onChange={handleChange}
                />
                <div className="flex flex-col items-center gap-2">
                    <FileSpreadsheet size={32} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-300">
                        {currentFileName ? currentFileName : "Click to Upload CSV"}
                    </span>
                    <span className="text-xs text-slate-500">
                        Investing.com Format Supported
                    </span>
                </div>
            </div>
        </GlassCard>
    );
};

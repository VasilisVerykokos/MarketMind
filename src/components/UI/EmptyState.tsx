import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileSpreadsheet, ArrowUpCircle } from 'lucide-react';

interface EmptyStateProps {
    onFileSelect: (file: File) => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onFileSelect }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.csv')) {
            onFileSelect(file);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center p-8">
            <motion.div
                className={`upload-zone w-full max-w-2xl p-12 cursor-pointer ${isDragOver ? 'drag-over' : ''}`}
                onClick={() => inputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <input
                    type="file"
                    ref={inputRef}
                    style={{ display: 'none' }}
                    accept=".csv"
                    onChange={handleChange}
                />

                <div className="flex flex-col items-center text-center">
                    {/* Floating Icon */}
                    <motion.div
                        className="mb-6"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center">
                            <FileSpreadsheet size={40} className="text-blue-400" />
                        </div>
                    </motion.div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-white mb-2">
                        Import Stock Data
                    </h2>

                    {/* Subtitle */}
                    <p className="text-slate-400 mb-6 max-w-md">
                        Drag and drop a CSV file from Investing.com, or click to browse your files.
                    </p>

                    {/* Upload Button */}
                    <motion.div
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg shadow-blue-500/25"
                        whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)' }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Upload size={20} />
                        <span>Choose CSV File</span>
                    </motion.div>

                    {/* Supported Formats */}
                    <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                            <ArrowUpCircle size={16} className="text-emerald-500" />
                            <span>Investing.com Format</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ArrowUpCircle size={16} className="text-emerald-500" />
                            <span>K/M/B Volume Support</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ArrowUpCircle size={16} className="text-emerald-500" />
                            <span>Auto Date Parsing</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

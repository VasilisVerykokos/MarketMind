import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileSpreadsheet, Check } from 'lucide-react';

interface EmptyStateProps {
    /** Receives any dropped or chosen file; the caller validates the type. */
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
        if (file) onFileSelect(file);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
        e.target.value = ''; // allow choosing the same file again after an error
    };

    return (
        <div className="flex-1 flex items-center justify-center p-8">
            {/* The whole zone accepts drops and clicks; the button inside is the keyboard path. */}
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
                    className="hidden"
                    accept=".csv,text/csv"
                    onChange={handleChange}
                    tabIndex={-1}
                    aria-hidden="true"
                />

                <div className="flex flex-col items-center text-center">
                    {/* Floating Icon */}
                    <motion.div
                        className="mb-6"
                        aria-hidden="true"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center">
                            <FileSpreadsheet size={40} className="text-blue-400" />
                        </div>
                    </motion.div>

                    <h2 className="text-2xl font-bold text-white mb-2">
                        Load price data
                    </h2>

                    <p className="text-slate-300 mb-6 max-w-md">
                        Search a symbol in the header to load daily prices from Twelve Data (needs a free API key), or drop a CSV exported from Investing.com here.
                    </p>

                    {/* Click bubbles to the zone, which opens the file picker */}
                    <motion.button
                        type="button"
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg shadow-blue-500/25"
                        whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)' }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Upload size={20} aria-hidden="true" />
                        <span>Choose CSV File</span>
                    </motion.button>

                    {/* Supported Formats */}
                    <ul className="mt-8 flex items-center gap-6 text-sm text-slate-400">
                        <li className="flex items-center gap-2">
                            <Check size={16} className="text-emerald-500" aria-hidden="true" />
                            <span>Investing.com format</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Check size={16} className="text-emerald-500" aria-hidden="true" />
                            <span>K/M/B volume</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Check size={16} className="text-emerald-500" aria-hidden="true" />
                            <span>Dates read automatically</span>
                        </li>
                    </ul>
                </div>
            </motion.div>
        </div>
    );
};

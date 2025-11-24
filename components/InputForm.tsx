import React, { useState, useRef } from 'react';
import { CVAnalysisFormData } from '../types';
import { Upload, FileText, Briefcase, Target, X, FileImage } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: CVAnalysisFormData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [position, setPosition] = useState('');
  const [industry, setIndustry] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      
      if (!allowedTypes.includes(selectedFile.type)) {
        setError('Vui lòng chỉ tải lên file PDF, JPG hoặc PNG.');
        return;
      }
      setFile(selectedFile);
      setError('');
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!position || !industry || !file) {
      setError('Vui lòng điền đầy đủ thông tin và tải lên CV.');
      return;
    }
    onSubmit({ position, industry, file });
  };

  const isImage = file?.type.startsWith('image/');

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Bắt Đầu Đánh Giá</h2>
        <p className="text-slate-400">Tải lên CV của bạn để nhận phân tích chuyên sâu từ A.I.S</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Position Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300 flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-400" />
            Vị trí Ứng tuyển Mục tiêu
          </label>
          <input
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="Ví dụ: Senior React Developer, Marketing Manager..."
            className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            disabled={isLoading}
          />
        </div>

        {/* Industry Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-400" />
            Ngành / Lĩnh vực
          </label>
          <input
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Ví dụ: Fintech, E-commerce, Logistics..."
            className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            disabled={isLoading}
          />
        </div>

        {/* File Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300 flex items-center gap-2">
            {isImage ? <FileImage className="w-4 h-4 text-purple-400" /> : <FileText className="w-4 h-4 text-purple-400" />}
            CV của bạn (PDF, JPG, PNG)
          </label>
          
          {!file ? (
            <div 
              className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                isLoading ? 'opacity-50 cursor-not-allowed border-slate-600' : 'border-slate-600 hover:border-emerald-500 hover:bg-slate-700/30'
              }`}
              onClick={() => !isLoading && fileInputRef.current?.click()}
            >
              <Upload className="w-10 h-10 text-slate-400 mb-3" />
              <p className="text-slate-300 font-medium">Nhấn để tải lên file CV</p>
              <p className="text-slate-500 text-sm mt-1">Hỗ trợ định dạng .pdf, .jpg, .png</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={handleFileChange}
                disabled={isLoading}
              />
            </div>
          ) : (
            <div className="flex items-center justify-between bg-slate-900 border border-emerald-500/50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-500/20 p-2 rounded-lg">
                  {isImage ? (
                    <FileImage className="w-6 h-6 text-emerald-400" />
                  ) : (
                    <FileText className="w-6 h-6 text-emerald-400" />
                  )}
                </div>
                <div>
                  <p className="text-white font-medium truncate max-w-[200px] sm:max-w-xs">{file.name}</p>
                  <p className="text-slate-400 text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              {!isLoading && (
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-red-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95 ${
            isLoading 
              ? 'bg-slate-600 text-slate-400 cursor-wait' 
              : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-emerald-500/25 hover:from-emerald-400 hover:to-teal-500'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Đang Phân Tích Dữ Liệu...
            </span>
          ) : (
            'PHÂN TÍCH NGAY'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
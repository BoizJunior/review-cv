import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ScoreGauge from './ScoreGauge';
import { RefreshCcw, Download } from 'lucide-react';
import { AnalysisResult } from '../types';

interface ResultDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-fade-in-up">
      
      {/* Dashboard Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Score Card */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex items-center justify-center col-span-1">
          <ScoreGauge score={result.atsScore} />
        </div>

        {/* Stats Card */}
        <div className="md:col-span-2 bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex flex-col justify-center">
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="bg-slate-900/50 rounded-xl p-4 flex flex-col items-center justify-center border border-slate-600">
              <span className="text-slate-400 text-sm font-medium uppercase mb-1">Xếp Hạng</span>
              <span className={`text-4xl font-bold ${
                result.interviewReady === 'A' ? 'text-emerald-400' :
                result.interviewReady === 'B' ? 'text-blue-400' :
                result.interviewReady === 'C' ? 'text-yellow-400' : 'text-red-400'
              }`}>{result.interviewReady}</span>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4 flex flex-col items-center justify-center border border-slate-600">
              <span className="text-slate-400 text-sm font-medium uppercase mb-1">Cơ Hội Phỏng Vấn</span>
              <span className="text-4xl font-bold text-white">{result.interviewProbability}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Analysis */}
      <div className="bg-slate-800 rounded-2xl p-8 shadow-xl border border-slate-700">
        <div className="prose prose-invert prose-emerald max-w-none">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({node, ...props}) => <h1 className="text-3xl font-bold text-emerald-400 border-b border-slate-600 pb-4 mb-6" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-bold text-white mt-8 mb-4 flex items-center gap-2" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl font-semibold text-emerald-300 mt-6 mb-3" {...props} />,
              h4: ({node, ...props}) => <h4 className="text-lg font-semibold text-slate-200 mt-4 mb-2" {...props} />,
              strong: ({node, ...props}) => <strong className="text-emerald-200 font-bold" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc pl-6 space-y-2 text-slate-300" {...props} />,
              li: ({node, ...props}) => <li className="pl-1" {...props} />,
              blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-emerald-500 pl-4 py-1 italic text-slate-400 bg-slate-900/50 rounded-r-lg my-4" {...props} />
            }}
          >
            {result.rawText}
          </ReactMarkdown>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-4 pt-4">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
        >
          <RefreshCcw className="w-5 h-5" />
          Phân Tích CV Khác
        </button>
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
        >
          <Download className="w-5 h-5" />
          Lưu Kết Quả
        </button>
      </div>

    </div>
  );
};

export default ResultDisplay;
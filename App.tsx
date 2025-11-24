import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { analyzeCV } from './services/geminiService';
import { CVAnalysisFormData, AnalysisResult, AppState } from './types';
import { Bot, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const parseResult = (text: string): AnalysisResult => {
    // Basic regex extraction for the dashboard data
    const scoreMatch = text.match(/ATS Match Score.*?\*?\s*\[?(\d+)\/100\]?/i);
    const score = scoreMatch ? parseInt(scoreMatch[1], 10) : 0;

    const readyMatch = text.match(/Mức độ Sẵn sàng Phỏng vấn.*?\*?\s*\[?([A-D])\]?/i);
    const ready = readyMatch ? readyMatch[1] : 'C';

    const probMatch = text.match(/Xác suất Gọi Phỏng vấn.*?\*?\s*\[?(\d+%?)\]?/i);
    const prob = probMatch ? probMatch[1] : 'Unknown';

    return {
      rawText: text,
      atsScore: score,
      interviewReady: ready,
      interviewProbability: prob
    };
  };

  const handleAnalysis = async (data: CVAnalysisFormData) => {
    setAppState(AppState.ANALYZING);
    setErrorMsg('');

    try {
      if (!data.file) return;

      const rawText = await analyzeCV(data.position, data.industry, data.file);
      const parsed = parseResult(rawText);
      setResult(parsed);
      setAppState(AppState.SUCCESS);
    } catch (error: any) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMsg(error.message || "Đã xảy ra lỗi không xác định. Vui lòng thử lại.");
    }
  };

  const resetApp = () => {
    setAppState(AppState.IDLE);
    setResult(null);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-emerald-500/30">
      
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <header className="flex flex-col items-center justify-center mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl shadow-lg shadow-emerald-500/20">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              CV Mastermind <span className="text-emerald-400">A.I.S</span>
            </h1>
          </div>
          <p className="text-slate-400 text-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Chuyên gia Tuyển dụng AI - Tối ưu hóa cơ hội của bạn
          </p>
        </header>

        {/* Main Content */}
        <main>
          {appState === AppState.IDLE || appState === AppState.ANALYZING || appState === AppState.ERROR ? (
            <div className="transition-all duration-500 ease-in-out">
              <InputForm 
                onSubmit={handleAnalysis} 
                isLoading={appState === AppState.ANALYZING} 
              />
              {appState === AppState.ERROR && (
                <div className="max-w-2xl mx-auto mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
                  <p className="text-red-400 font-medium">Lỗi hệ thống: {errorMsg}</p>
                  <button 
                    onClick={() => setAppState(AppState.IDLE)}
                    className="mt-2 text-sm text-red-300 hover:text-white underline"
                  >
                    Thử lại
                  </button>
                </div>
              )}
            </div>
          ) : (
             result && <ResultDisplay result={result} onReset={resetApp} />
          )}
        </main>

        <footer className="mt-20 text-center text-slate-500 text-sm pb-6">
          <p>© 2024 CV Mastermind A.I.S. Powered by BoizJunior.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
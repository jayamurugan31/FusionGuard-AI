
import React, { useState } from 'react';
import { analyzeTamilContent } from '../services/geminiService';
import { ModerationResult, Severity } from '../types';

const Moderation: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<ModerationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    const analysis = await analyzeTamilContent(inputText);
    setResult(analysis);
    setIsLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Panel */}
        <div className="bg-[#181A1A] p-8 rounded-[32px] border border-white/5 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Content Input</h2>
            <div className="text-[10px] font-bold text-[#32B8C6] tracking-widest uppercase">Tamil Unicode Supported</div>
          </div>
          
          <textarea 
            className="w-full h-64 bg-[#1F2121] border border-white/10 rounded-2xl p-6 text-[#F5F5F5] placeholder-gray-600 focus:ring-2 focus:ring-[#32B8C6]/50 transition-all resize-none"
            placeholder="இங்கே உங்கள் தமிழ் வாசகத்தை உள்ளிடவும்... (Paste Tamil text here to analyze)"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />

          <button 
            onClick={handleAnalyze}
            disabled={isLoading || !inputText}
            className="w-full py-4 bg-[#32B8C6] hover:bg-[#2CA8B5] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all transform hover:scale-[1.01] glow-teal flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing with BERT Ensemble...
              </>
            ) : 'Analyze Content'}
          </button>
        </div>

        {/* Results Panel */}
        <div className={`transition-all duration-500 ${result ? 'opacity-100' : 'opacity-40 select-none'}`}>
          {!result ? (
            <div className="h-full flex flex-col items-center justify-center p-8 bg-[#181A1A] rounded-[32px] border border-dashed border-white/10 text-gray-600 text-center">
              <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p>Submit content on the left to view AI analysis report</p>
            </div>
          ) : (
            <div className="bg-[#181A1A] p-8 rounded-[32px] border border-[#32B8C6]/20 space-y-8 animate-in fade-in slide-in-from-right-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold">Analysis Report</h3>
                  <p className="text-gray-500 text-sm">Confidence: {(result.confidence * 100).toFixed(1)}%</p>
                </div>
                <div className={`px-4 py-2 rounded-xl text-sm font-bold border ${
                  result.severity === Severity.HIGH ? 'bg-[#FF5459]/10 text-[#FF5459] border-[#FF5459]/30' :
                  result.severity === Severity.MEDIUM ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' :
                  'bg-green-500/10 text-green-500 border-green-500/30'
                }`}>
                  {result.severity} SEVERITY
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-[#1F2121] rounded-2xl border border-white/5">
                  <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Hate Score</div>
                  <div className="text-3xl font-bold text-white">{result.hateScore}%</div>
                  <div className="mt-2 w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF5459]" style={{ width: `${result.hateScore}%` }} />
                  </div>
                </div>
                <div className="p-6 bg-[#1F2121] rounded-2xl border border-white/5">
                  <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Emotion</div>
                  <div className="text-3xl font-bold text-[#3B82F6]">{result.emotion}</div>
                  <div className="mt-2 text-[10px] text-gray-600">Model: Emotion-Net v4</div>
                </div>
              </div>

              <div className="p-6 bg-[#1F2121] rounded-2xl border border-white/5 space-y-4">
                <h4 className="text-sm font-bold text-gray-300">Explanation Panel</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {result.explanation}
                </p>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-semibold transition-all border border-white/10">
                  Submit Feedback
                </button>
                <button className={`flex-1 py-3 rounded-xl font-semibold transition-all shadow-lg ${result.isFlagged ? 'bg-[#FF5459] hover:bg-[#E0484D] shadow-[#FF5459]/20' : 'bg-[#22C55E] hover:bg-[#1EA750] shadow-[#22C55E]/20'}`}>
                  {result.isFlagged ? 'Confirm Flag' : 'Mark Safe'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Moderation;

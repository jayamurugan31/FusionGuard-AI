
import React, { useState } from 'react';

const Admin: React.FC = () => {
  const [modelTraining, setModelTraining] = useState(true);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Model Status */}
        <div className="bg-[#181A1A] p-8 rounded-[32px] border border-white/5 space-y-6">
          <h3 className="text-lg font-bold">Model Deployment</h3>
          
          <div className="p-6 bg-[#1F2121] rounded-2xl border border-[#32B8C6]/30">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-[10px] font-bold text-[#32B8C6] tracking-widest uppercase mb-1">Active Model</div>
                <div className="text-xl font-bold">BERT-Tamil-v2.1</div>
              </div>
              <div className="px-2 py-1 rounded bg-[#32B8C6]/10 text-[#32B8C6] text-[10px] font-bold">PROD</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Uptime</span>
                <span className="text-white">99.98%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Last Deployed</span>
                <span className="text-white">Oct 12, 2023</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/2 rounded-xl">
              <div className="flex flex-col">
                <span className="text-sm font-semibold">Continuous Learning</span>
                <span className="text-[10px] text-gray-500">Autotune via Feedback</span>
              </div>
              <button 
                onClick={() => setModelTraining(!modelTraining)}
                className={`w-12 h-6 rounded-full p-1 transition-all ${modelTraining ? 'bg-[#32B8C6]' : 'bg-gray-700'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-all ${modelTraining ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Audit Logs / Queue Summary */}
        <div className="lg:col-span-2 bg-[#181A1A] p-8 rounded-[32px] border border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold">Pending Review Queue</h3>
            <span className="px-3 py-1 bg-[#FF5459]/10 text-[#FF5459] rounded-full text-xs font-bold">48 Items</span>
          </div>

          <div className="space-y-4">
            {[
              { id: '#4512', text: 'இந்த சினிமா ரொம்ப மோசம், பாக்காதீங்க...', severity: 'LOW', user: 'User99' },
              { id: '#4511', text: 'செத்துப்போ நீ!', severity: 'HIGH', user: 'Anon42' },
              { id: '#4510', text: 'ஏன் இப்படி பண்றீங்க?', severity: 'MEDIUM', user: 'TamilFan' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-5 bg-[#1F2121] rounded-2xl border border-white/5 hover:border-white/10 transition-all group">
                <div className="flex gap-4 items-center">
                  <div className={`w-1 h-10 rounded-full ${item.severity === 'HIGH' ? 'bg-[#FF5459]' : 'bg-yellow-500'}`} />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-500">{item.id}</span>
                      <span className="text-xs font-medium text-[#32B8C6]">{item.user}</span>
                    </div>
                    <p className="text-sm text-gray-300 font-medium italic">"{item.text}"</p>
                  </div>
                </div>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all">
                  <button className="px-4 py-2 bg-[#22C55E]/10 hover:bg-[#22C55E] text-[#22C55E] hover:text-white rounded-lg text-xs font-bold transition-all">Approve</button>
                  <button className="px-4 py-2 bg-[#FF5459]/10 hover:bg-[#FF5459] text-[#FF5459] hover:text-white rounded-lg text-xs font-bold transition-all">Reject</button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-3 border border-dashed border-white/10 hover:bg-white/2 rounded-2xl text-xs text-gray-500 font-medium transition-all">
            Load More from Archive
          </button>
        </div>
      </div>

      {/* Bias Monitoring */}
      <div className="bg-[#181A1A] p-8 rounded-[32px] border border-white/5">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold">Fairness & Bias Monitoring</h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Optimal
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              Critical Bias
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { label: 'Religious Sentiments', score: 98, status: 'Healthy' },
            { label: 'Political Discourse', score: 92, status: 'Monitor' },
            { label: 'Dialect Sensitivity', score: 85, status: 'Healthy' },
            { label: 'Age-based Safety', score: 99, status: 'Healthy' },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-gray-400">{stat.label}</span>
                <span className="text-sm font-bold text-white">{stat.score}%</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#32B8C6] to-[#3B82F6]" style={{ width: `${stat.score}%` }} />
              </div>
              <div className="text-[10px] text-gray-600 uppercase tracking-widest">{stat.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;

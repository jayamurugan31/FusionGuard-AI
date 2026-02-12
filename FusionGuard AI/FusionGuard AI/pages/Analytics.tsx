
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell 
} from 'recharts';

const trendData = [
  { time: '08:00', hate: 12, toxicity: 8 },
  { time: '10:00', hate: 18, toxicity: 14 },
  { time: '12:00', hate: 25, toxicity: 19 },
  { time: '14:00', hate: 22, toxicity: 21 },
  { time: '16:00', hate: 40, toxicity: 35 },
  { time: '18:00', hate: 35, toxicity: 28 },
  { time: '20:00', hate: 28, toxicity: 20 },
];

const keywordData = [
  { word: 'போடா', freq: 85 },
  { word: 'மூதேவி', freq: 64 },
  { word: 'கழுதை', freq: 52 },
  { word: 'முட்டாள்', freq: 48 },
  { word: 'கேவலமான', freq: 39 },
];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Global Insights</h2>
          <p className="text-gray-500">Cross-platform moderation trends</p>
        </div>
        <button className="px-6 py-2.5 bg-[#32B8C6] hover:bg-[#2CA8B5] text-white rounded-xl font-semibold glow-teal transition-all flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export Full Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Line Chart */}
        <div className="bg-[#181A1A] p-8 rounded-[32px] border border-white/5">
          <h3 className="text-lg font-bold mb-8">Violation Trends (24h)</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2121', border: '1px solid #333', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="hate" stroke="#FF5459" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="toxicity" stroke="#32B8C6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5459]" />
              <span className="text-xs text-gray-500">Hate Speech</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#32B8C6]" />
              <span className="text-xs text-gray-500">Toxicity</span>
            </div>
          </div>
        </div>

        {/* Toxic Keyword Cloud / Bar Chart */}
        <div className="bg-[#181A1A] p-8 rounded-[32px] border border-white/5">
          <h3 className="text-lg font-bold mb-8">Top Flagged Keywords</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={keywordData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="word" type="category" stroke="#666" fontSize={12} width={80} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1F2121', border: '1px solid #333', borderRadius: '12px' }} />
                <Bar dataKey="freq" radius={[0, 6, 6, 0]}>
                  {keywordData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`rgba(50, 184, 198, ${1 - index * 0.15})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-xs text-gray-600 italic">Keywords extracted from high-severity flags over the past 30 days.</p>
        </div>
      </div>

      {/* Grid of Heatmaps or Smaller Visuals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Peak Activity Hours', desc: '16:00 - 19:00 IST', detail: 'Based on last 90 days' },
          { title: 'Bias Index', desc: '0.04 (Negligible)', detail: 'Model Fairness score' },
          { title: 'Human Override Rate', desc: '2.4%', detail: 'Admin manual adjustments' },
        ].map((item, i) => (
          <div key={i} className="bg-[#181A1A] p-6 rounded-[24px] border border-white/5">
            <h4 className="text-sm font-medium text-gray-500 mb-2">{item.title}</h4>
            <div className="text-2xl font-bold text-white mb-2">{item.desc}</div>
            <p className="text-xs text-gray-600">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Analytics;

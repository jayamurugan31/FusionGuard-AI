
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { Severity } from '../types';

const dataSeverity = [
  { name: 'Low', value: 65, color: '#22C55E' },
  { name: 'Medium', value: 25, color: '#EAB308' },
  { name: 'High', value: 10, color: '#FF5459' },
];

const dataEmotions = [
  { name: 'Anger', value: 400 },
  { name: 'Joy', value: 300 },
  { name: 'Neutral', value: 300 },
  { name: 'Sadness', value: 200 },
];

const COLORS_PIE = ['#FF5459', '#32B8C6', '#3B82F6', '#6366F1'];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Hate Detection Rate', value: '92.4%', sub: '+2.1% from last week', color: '#32B8C6' },
          { label: 'Emotion Accuracy', value: '88.1%', sub: 'Real-time classification', color: '#3B82F6' },
          { label: 'Live Requests', value: '1,248', sub: 'Last 15 minutes', color: '#22C55E' },
          { label: 'Avg Latency', value: '124ms', sub: 'Edge Processing', color: '#FF5459' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#181A1A] p-6 rounded-[20px] border border-white/5 hover:border-[#32B8C6]/30 transition-all group">
            <h3 className="text-gray-400 text-sm font-medium mb-2">{stat.label}</h3>
            <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-xs font-medium" style={{ color: stat.color }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Severity Distribution */}
        <div className="lg:col-span-2 bg-[#181A1A] p-6 rounded-[24px] border border-white/5">
          <h3 className="text-lg font-bold mb-6 flex items-center justify-between">
            Severity Distribution
            <span className="text-xs font-normal text-gray-500">Live Updates</span>
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataSeverity}>
                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#1F2121', border: '1px solid #333', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {dataSeverity.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Emotion Pie */}
        <div className="bg-[#181A1A] p-6 rounded-[24px] border border-white/5">
          <h3 className="text-lg font-bold mb-6">Emotion Analysis</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataEmotions}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataEmotions.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS_PIE[index % COLORS_PIE.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1F2121', border: '1px solid #333', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {dataEmotions.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS_PIE[i] }} />
                <span className="text-xs text-gray-400">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Flagged Content */}
      <div className="bg-[#181A1A] rounded-[24px] border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h3 className="text-lg font-bold">Recent Flagged Content</h3>
          <button className="text-[#32B8C6] text-sm font-medium hover:underline">View All Queue</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-xs text-gray-500 uppercase bg-white/2">
              <tr>
                <th className="px-6 py-4">Content Snippet</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Severity</th>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { text: 'உனக்கு அறிவு இருக்கா? போடா முட்டாளே...', cat: 'Hate Speech', sev: 'HIGH', time: '2m ago' },
                { text: 'இந்த ஊர்ல எல்லாரும் கெட்டவங்க தான்!', cat: 'Toxicity', sev: 'MEDIUM', time: '12m ago' },
                { text: 'அவன் ரொம்ப நல்லவன்...', cat: 'False Positive', sev: 'LOW', time: '25m ago' },
              ].map((item, i) => (
                <tr key={i} className="hover:bg-white/2 transition-colors">
                  <td className="px-6 py-4 font-medium max-w-[300px] truncate">{item.text}</td>
                  <td className="px-6 py-4 text-gray-400">{item.cat}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                      item.sev === 'HIGH' ? 'bg-[#FF5459]/10 text-[#FF5459]' :
                      item.sev === 'MEDIUM' ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-green-500/10 text-green-500'
                    }`}>
                      {item.sev}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{item.time}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-green-500/20 rounded text-green-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M5 13l4 4L19 7" /></svg>
                      </button>
                      <button className="p-1.5 hover:bg-red-500/20 rounded text-red-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useContext } from 'react';
import { Icon } from '@iconify/react';
import { AppContext } from '../context/AppContext';
import { calculateSAWSteps } from '../utils/sawHelper';
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, Cell } from 'recharts';

const PerangkinganPage = () => {
  const { criteria, alternatives, scores } = useContext(AppContext);

  // Perform full calculation
  const { rankings } = calculateSAWSteps(alternatives, criteria, scores);

  // Soft dashboard colors
  const barColors = [
    '#6366f1', // indigo-500
    '#0ea5e9', // sky-500
    '#10b981', // emerald-500
    '#f59e0b', // amber-500
    '#ec4899', // pink-500
    '#8b5cf6'  // violet-500
  ];

  // Custom tooltips for clean charts
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3.5 rounded-xl border border-slate-100 shadow-md font-sans text-xs">
          <p className="font-bold text-slate-800 mb-1 border-b border-slate-100 pb-1">{data.name}</p>
          <p className="font-semibold text-indigo-600">
            Skor Akhir: <span className="text-sm font-bold">{data.totalScore.toFixed(4)}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-8">
      
      {/* Title Header */}
      <div className="flex flex-col border-b border-slate-100 pb-5">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
          <Icon icon="ph:trophy-bold" className="text-indigo-600" />
          <span>Hasil Perangkingan & Grafik</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1 font-normal">
          Lihat peringkat akhir alternatif keputusan berdasarkan total skor preferensi SAW beserta representasi grafisnya.
        </p>
      </div>

      {alternatives.length === 0 || criteria.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center shadow-sm">
          <h4 className="font-bold text-sm text-slate-700">Tidak Ada Data untuk Diperhitungkan</h4>
          <p className="text-xs text-slate-400 mt-1 font-normal">Isi data alternatif dan kriteria terlebih dahulu sebelum melihat perangkingan.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          
          {/* LEADERBOARD TABLE (cols 2/5) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-1.5 w-fit px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100/50 font-semibold text-[11px] rounded-lg uppercase tracking-wider">
              Tabel Peringkat (Leaderboard)
            </div>

            <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                    <th className="p-4 w-20 text-center">Rank</th>
                    <th className="p-4">Nama Alternatif</th>
                    <th className="p-4 text-center w-28">Skor Akhir</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rankings.map((altRank, idx) => {
                    const isTopThree = idx < 3;
                    const badgeColors = [
                      'bg-amber-50 text-amber-700 border-amber-200', // Gold
                      'bg-slate-100 text-slate-700 border-slate-200', // Silver
                      'bg-orange-50 text-orange-700 border-orange-200'  // Bronze
                    ];

                    return (
                      <tr 
                        key={altRank.id} 
                        className={`hover:bg-slate-50/20 text-slate-750 text-xs font-semibold transition-colors ${
                          idx === 0 ? 'bg-indigo-50/15' : ''
                        }`}
                      >
                        <td className="p-3 text-center">
                          <div className="flex items-center justify-center">
                            {isTopThree ? (
                              <span className={`w-6 h-6 rounded-full border flex items-center justify-center font-bold text-[10px] ${badgeColors[idx]}`}>
                                {idx + 1}
                              </span>
                            ) : (
                              <span className="text-slate-400 font-bold">{idx + 1}</span>
                            )}
                          </div>
                        </td>
                        <td className="p-3 font-bold text-slate-800 text-sm">
                          <div className="flex items-center flex-wrap gap-1.5">
                            <span>{altRank.name}</span>
                            {idx === 0 && (
                              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-bold border border-emerald-100 rounded">
                                Terbaik <Icon icon="ph:crown-bold" className="text-[10px]" />
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-3 text-center font-mono font-bold text-xs bg-slate-55/30">
                          {altRank.totalScore.toFixed(4)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* VISUALIZATION CHART (cols 3/5) */}
          <div className="lg:col-span-3 flex flex-col gap-4 w-full">
            <div className="flex items-center gap-1.5 w-fit px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100/50 font-semibold text-[11px] rounded-lg uppercase tracking-wider">
              Grafik Hasil Evaluasi
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm w-full">
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={rankings} 
                    margin={{ top: 10, right: 10, left: -25, bottom: 10 }}
                  >
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke="#f1f5f9" 
                    />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }}
                      axisLine={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                      tickLine={false}
                    />
                    <YAxis 
                      domain={[0, 1]} 
                      tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }}
                      axisLine={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                      tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(241,245,249,0.5)' }} />
                    <Bar 
                      dataKey="totalScore" 
                      radius={[6, 6, 0, 0]}
                      barSize={40}
                    >
                      {rankings.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={barColors[index % barColors.length]} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 p-4 bg-slate-50 border border-slate-100/80 rounded-xl text-xs text-slate-550 leading-relaxed font-normal flex items-start gap-2">
                <Icon icon="ph:info-bold" className="text-base text-slate-700 mt-0.5 shrink-0" />
                <span>
                  Grafik di atas membandingkan total skor akhir tiap alternatif. Semakin tinggi batang grafik, semakin tinggi prioritas alternatif tersebut untuk dipilih sebagai keputusan optimal berdasarkan kriteria yang telah ditentukan.
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default PerangkinganPage;


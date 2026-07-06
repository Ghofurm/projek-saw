import React, { useContext, useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { AppContext } from '../context/AppContext';
import { calculateSAWSteps } from '../utils/sawHelper';

const KalkulatorPage = () => {
  const { criteria, alternatives, scores, updateScore } = useContext(AppContext);
  
  // Local state to handle input inputs to avoid laggy renders on big tables
  const [localScores, setLocalScores] = useState({});

  useEffect(() => {
    if (scores) {
      setLocalScores(JSON.parse(JSON.stringify(scores)));
    }
  }, [scores]);

  const handleLocalChange = (altId, critId, value) => {
    setLocalScores(prev => ({
      ...prev,
      [altId]: {
        ...prev[altId],
        [critId]: value
      }
    }));
  };

  const handleBlur = (altId, critId, value) => {
    const floatValue = parseFloat(value);
    updateScore(altId, critId, isNaN(floatValue) ? 0.0 : floatValue);
  };

  // Perform calculations
  const { minMax, stepDetails, rankings } = calculateSAWSteps(alternatives, criteria, scores);

  return (
    <div className="flex flex-col gap-8">
      
      {/* Title Header */}
      <div className="flex flex-col border-b border-slate-100 pb-5">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
          <Icon icon="ph:calculator-bold" className="text-indigo-600" />
          <span>Kalkulator & Perhitungan SAW</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1 font-normal">
          Masukkan nilai alternatif untuk setiap kriteria dan saksikan proses normalisasi matematika secara langsung.
        </p>
      </div>

      {/* STEP 1: MATRIKS KEPUTUSAN AWAL (X) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-1.5 w-fit px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100/50 font-semibold text-[11px] rounded-lg uppercase tracking-wider">
          Langkah 1: Matriks Keputusan Awal (X)
        </div>
        
        <p className="text-[11px] text-slate-400 font-normal">
          *Ubah nilai pada sel input di bawah ini. Data disimpan secara otomatis saat kursor meninggalkan kotak input (onBlur).
        </p>

        {alternatives.length === 0 || criteria.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center shadow-sm">
            <h4 className="font-bold text-sm text-slate-700">Alternatif atau Kriteria Belum Ditentukan</h4>
            <p className="text-xs text-slate-400 mt-1 font-normal">Silakan tambahkan data alternatif dan kriteria terlebih dahulu di menu yang tersedia.</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                  <th className="p-4 w-48 border-r border-slate-100">Alternatif</th>
                  {criteria.map(c => (
                    <th key={c.id} className="p-3 border-r border-slate-100 text-center min-w-[140px]">
                      <div className="font-bold text-slate-700">{c.name}</div>
                      <div className="text-[9px] font-mono text-slate-400 uppercase mt-0.5">
                        {c.id} ({c.type}) | w={c.weight.toFixed(2)}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {alternatives.map(alt => (
                  <tr key={alt.id} className="hover:bg-slate-50/20 text-slate-700 text-xs font-semibold">
                    <td className="p-4 bg-slate-50/50 border-r border-slate-100 font-bold text-slate-800 text-xs">
                      {alt.name}
                    </td>
                    {criteria.map(c => {
                      const cellValue = localScores[alt.id]?.[c.id] ?? '';
                      return (
                        <td key={c.id} className="p-2 border-r border-slate-100 text-center">
                          <input
                            type="number"
                            step="any"
                            placeholder="0.0"
                            value={cellValue}
                            onChange={(e) => handleLocalChange(alt.id, c.id, e.target.value)}
                            onBlur={(e) => handleBlur(alt.id, c.id, e.target.value)}
                            className="w-full max-w-[120px] mx-auto p-2 font-mono text-center text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-indigo-500 bg-slate-50/50 focus:bg-white text-slate-800 font-semibold transition-colors"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* STEP 2: PENENTUAN MIN/MAX KRITERIA */}
      {criteria.length > 0 && alternatives.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-1.5 w-fit px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-100/50 font-semibold text-[11px] rounded-lg uppercase tracking-wider">
            Langkah 2: Nilai Pembagi (Min / Max Kriteria)
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {criteria.map(c => {
              const bounds = minMax[c.id] || { min: 0, max: 0 };
              return (
                <div key={c.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-2">
                  <span className="font-bold text-[11px] uppercase text-slate-400 truncate" title={`${c.id} - ${c.name}`}>{c.id} - {c.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 border w-fit uppercase rounded-md ${
                    c.type === 'benefit' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                      : 'bg-rose-50 text-rose-700 border-rose-100'
                  }`}>
                    Tipe: {c.type}
                  </span>
                  <div className="flex gap-2 mt-1 pt-2 border-t border-dashed border-slate-100 font-mono text-xs">
                    <div className="flex-grow">
                      <span className="text-[9px] text-slate-450 block font-sans font-medium">Min</span>
                      <span className="font-bold text-rose-600">{bounds.min.toFixed(2)}</span>
                    </div>
                    <div className="flex-grow border-l border-slate-150 pl-2">
                      <span className="text-[9px] text-slate-450 block font-sans font-medium">Max</span>
                      <span className="font-bold text-emerald-600">{bounds.max.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="mt-1 text-[10px] font-semibold text-slate-600 bg-slate-50 p-1.5 rounded-md text-center">
                    Pembagi = {c.type === 'benefit' ? `Max (${bounds.max.toFixed(2)})` : `Min (${bounds.min.toFixed(2)})`}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* STEP 3: NORMALISASI MATRIKS (R) */}
      {criteria.length > 0 && alternatives.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-1.5 w-fit px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100/50 font-semibold text-[11px] rounded-lg uppercase tracking-wider">
            Langkah 3: Matriks Normalisasi (R)
          </div>
          
          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                  <th className="p-4 w-48 border-r border-slate-100">Alternatif</th>
                  {criteria.map(c => (
                    <th key={c.id} className="p-3 border-r border-slate-100 text-center min-w-[150px]">
                      <div className="font-bold text-slate-700">{c.name}</div>
                      <div className="text-[9px] font-mono text-slate-400 uppercase mt-0.5">{c.id}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {alternatives.map(alt => (
                  <tr key={alt.id} className="hover:bg-slate-50/20 text-slate-700 text-xs">
                    <td className="p-4 bg-slate-50/50 border-r border-slate-100 font-bold text-slate-800 text-xs">
                      {alt.name}
                    </td>
                    {criteria.map(c => {
                      const detail = stepDetails[alt.id]?.[c.id] || { normalizedValue: 0, equation: '0 / 0' };
                      return (
                        <td key={c.id} className="p-3 border-r border-slate-100 text-center font-mono">
                          <div className="text-[10px] text-slate-400 mb-0.5">{detail.equation}</div>
                          <div className="font-bold text-sm text-emerald-600">{detail.normalizedValue.toFixed(4)}</div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* STEP 4: PERKALIAN BOBOT & NILAI AKHIR (V) */}
      {criteria.length > 0 && alternatives.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-1.5 w-fit px-3 py-1.5 bg-rose-50 text-rose-700 border border-rose-100/50 font-semibold text-[11px] rounded-lg uppercase tracking-wider">
            Langkah 4: Nilai Preferensi / Skor Akhir (V)
          </div>
          
          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider text-[10px] font-semibold">
                  <th className="p-4 w-48 border-r border-slate-100">Alternatif</th>
                  <th className="p-3 border-r border-slate-100 text-center">
                    <div className="font-bold text-slate-750">Penjumlahan Bobot * Kriteria</div>
                    <div className="text-[9px] text-slate-400 font-mono">∑ (R_ij * W_j)</div>
                  </th>
                  <th className="p-3 text-center w-40">Skor Akhir (V)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rankings.map(altRank => (
                  <tr key={altRank.id} className="hover:bg-slate-50/20 text-slate-700 text-xs">
                    <td className="p-4 bg-slate-50/50 border-r border-slate-100 font-bold text-slate-800 text-xs">
                      {altRank.name}
                    </td>
                    <td className="p-3 border-r border-slate-100 font-mono text-xs leading-relaxed">
                      <div className="flex flex-wrap gap-1.5 justify-center">
                        {altRank.calculations.map((calc, idx) => (
                          <span key={idx} className="bg-slate-50 px-2 py-0.5 rounded border border-slate-100 text-[10px] text-slate-550">
                            <span className="font-semibold text-slate-700">{calc.criterionId}:</span> {calc.equation}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-center font-bold text-base bg-indigo-50/30 text-indigo-600 font-mono">
                      {altRank.totalScore.toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

    </div>
  );
};

export default KalkulatorPage;


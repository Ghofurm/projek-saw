import React, { useContext, useState } from 'react';
import { Icon } from '@iconify/react';
import { AppContext } from '../context/AppContext';

const KriteriaPage = () => {
  const { criteria, addCriterion, updateCriterion, deleteCriterion } = useContext(AppContext);

  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState('');
  
  // Form states
  const [critName, setCritName] = useState('');
  const [critType, setCritType] = useState('benefit');
  const [critWeight, setCritWeight] = useState('0.10');

  // Calculate Total Weight
  const totalWeight = criteria.reduce((sum, item) => sum + parseFloat(item.weight || 0), 0);
  const isWeightBalanced = Math.abs(totalWeight - 1.0) < 0.0001;

  const openAddModal = () => {
    setEditMode(false);
    setCritName('');
    setCritType('benefit');
    setCritWeight('0.10');
    setModalOpen(true);
  };

  const openEditModal = (crit) => {
    setEditMode(true);
    setCurrentId(crit.id);
    setCritName(crit.name);
    setCritType(crit.type);
    setCritWeight(crit.weight.toString());
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!critName.trim()) {
      alert("Nama kriteria tidak boleh kosong!");
      return;
    }
    const weightVal = parseFloat(critWeight);
    if (isNaN(weightVal) || weightVal < 0) {
      alert("Nilai bobot harus berupa angka positif!");
      return;
    }

    try {
      if (editMode) {
        await updateCriterion(currentId, critName.trim(), critType, weightVal);
      } else {
        await addCriterion(critName.trim(), critType, weightVal);
      }
      setModalOpen(false);
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan data!");
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus kriteria "${name}"? Kriteria ini akan dihapus dari seluruh penilaian alternatif.`)) {
      await deleteCriterion(id);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
            <Icon icon="ph:sliders-horizontal-bold" className="text-indigo-600" />
            <span>Kriteria & Bobot</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-normal">
            Daftar parameter penilaian produk (seperti ROI iklan, tren pasar, dll.) beserta bobot tingkat kepentingannya.
          </p>
        </div>
        
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs md:text-sm rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <Icon icon="ph:plus-bold" className="text-base" />
          <span>Tambah Kriteria</span>
        </button>
      </div>

      {/* Weight Balancing Warning Banner */}
      {criteria.length > 0 && (
        <div 
          className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-medium transition-all ${
            isWeightBalanced 
              ? 'bg-emerald-50 text-emerald-800 border-emerald-100' 
              : 'bg-amber-50 text-amber-800 border-amber-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon 
              icon={isWeightBalanced ? 'ph:check-circle-bold' : 'ph:warning-circle-bold'} 
              className={`text-xl shrink-0 ${isWeightBalanced ? 'text-emerald-600' : 'text-amber-600'}`} 
            />
            <div>
              <p className="text-xs md:text-sm font-semibold">
                Total Bobot Kriteria Saat Ini: <span className="underline font-bold text-sm md:text-base">{totalWeight.toFixed(4)}</span>
              </p>
              <p className="text-[11px] opacity-90 mt-0.5 font-normal">
                {isWeightBalanced 
                  ? 'Keseimbangan bobot pas 1.0 (100%). Perangkingan siap dijalankan dengan akurat!'
                  : 'Sangat disarankan total bobot bernilai tepat 1.0 (100%) agar hasil normalisasi presisi.'
                }
              </p>
            </div>
          </div>
          {!isWeightBalanced && (
            <span className="text-[10px] font-semibold uppercase bg-amber-600 text-white px-2.5 py-1 rounded-md w-fit h-fit">
              Penyesuaian Diperlukan
            </span>
          )}
        </div>
      )}

      {/* Main Table Content */}
      {criteria.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 shadow-sm text-center flex flex-col items-center justify-center gap-4">
          <Icon icon="ph:sliders-horizontal-light" className="text-5xl text-slate-300" />
          <h3 className="text-base font-bold text-slate-700">Data Kriteria Kosong</h3>
          <p className="text-xs text-slate-400 max-w-sm font-normal">
            Belum ada kriteria penilaian yang didaftarkan. Tambahkan kriteria baru untuk memulai penilaian alternatif.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider text-[11px] font-semibold">
                <th className="p-4 w-20 text-center">No</th>
                <th className="p-4 w-28">ID Kriteria</th>
                <th className="p-4">Nama Kriteria</th>
                <th className="p-4 w-44">Tipe</th>
                <th className="p-4 w-44">Bobot (Float)</th>
                <th className="p-4 text-center w-36">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {criteria.map((crit, index) => (
                <tr 
                  key={crit.id} 
                  className="hover:bg-slate-50/40 transition-colors text-slate-700 text-xs font-medium"
                >
                  <td className="p-4 text-center text-slate-400 font-semibold">{index + 1}</td>
                  <td className="p-4 font-mono text-slate-400 text-[11px]">{crit.id}</td>
                  <td className="p-4 font-bold text-slate-800 text-sm">{crit.name}</td>
                  <td className="p-4">
                    <span 
                      className={`inline-block px-2.5 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider border ${
                        crit.type === 'benefit' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                          : 'bg-rose-50 text-rose-700 border-rose-100'
                      }`}
                    >
                      {crit.type}
                    </span>
                  </td>
                  <td className="p-4 font-mono font-bold text-slate-800 text-sm">
                    {parseFloat(crit.weight).toFixed(4)}
                  </td>
                  <td className="p-4 flex items-center justify-center gap-1.5">
                    {/* Edit button */}
                    <button
                      onClick={() => openEditModal(crit)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit Kriteria"
                    >
                      <Icon icon="ph:pencil-simple-line-bold" className="text-base" />
                    </button>
                    {/* Delete button */}
                    <button
                      onClick={() => handleDelete(crit.id, crit.name)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Hapus Kriteria"
                    >
                      <Icon icon="ph:trash-bold" className="text-base" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modern Dialog Form Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-all duration-150">
          <div 
            className="bg-white max-w-md w-full rounded-2xl border border-slate-100 shadow-xl p-6 flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Icon icon={editMode ? 'ph:pencil-simple-line-bold' : 'ph:plus-bold'} className="text-indigo-600" />
                <span>{editMode ? 'Edit Kriteria' : 'Tambah Kriteria Baru'}</span>
              </h3>
              <button 
                onClick={() => setModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <Icon icon="ph:x-bold" className="text-base" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Name input */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Nama Kriteria :</label>
                <input
                  type="text"
                  placeholder="Contoh: Estimasi ROI Promosi"
                  value={critName}
                  onChange={(e) => setCritName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 bg-slate-50/50 text-slate-800 text-sm font-semibold transition-colors"
                  autoFocus
                />
              </div>

              {/* Type Select */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Tipe Kriteria :</label>
                <select
                  value={critType}
                  onChange={(e) => setCritType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 bg-slate-50/50 text-slate-850 text-sm font-semibold transition-colors"
                >
                  <option value="benefit">BENEFIT (Semakin besar nilai, semakin baik)</option>
                  <option value="cost">COST (Semakin kecil nilai, semakin baik)</option>
                </select>
              </div>

              {/* Weight Float input */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Bobot Kriteria (Float, 0 s/d 1) :</label>
                <input
                  type="number"
                  step="0.0001"
                  min="0"
                  max="1"
                  placeholder="Contoh: 0.30"
                  value={critWeight}
                  onChange={(e) => setCritWeight(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 bg-slate-50/50 text-slate-800 font-mono text-sm font-semibold transition-colors"
                />
              </div>

              {/* Modal Buttons */}
              <div className="flex justify-end gap-2 mt-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-slate-500 hover:bg-slate-50 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer"
                >
                  {editMode ? 'Simpan' : 'Tambahkan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default KriteriaPage;


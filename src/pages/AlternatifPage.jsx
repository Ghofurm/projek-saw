import React, { useContext, useState } from 'react';
import { Icon } from '@iconify/react';
import { AppContext } from '../context/AppContext';

const AlternatifPage = () => {
  const { alternatives, addAlternative, updateAlternative, deleteAlternative } = useContext(AppContext);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState('');
  const [altName, setAltName] = useState('');

  const openAddModal = () => {
    setEditMode(false);
    setAltName('');
    setModalOpen(true);
  };

  const openEditModal = (alt) => {
    setEditMode(true);
    setCurrentId(alt.id);
    setAltName(alt.name);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!altName.trim()) {
      alert("Nama alternatif tidak boleh kosong!");
      return;
    }

    try {
      if (editMode) {
        await updateAlternative(currentId, altName.trim());
      } else {
        await addAlternative(altName.trim());
      }
      setModalOpen(false);
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan data!");
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus alternatif "${name}"? Nilai kriteria untuk alternatif ini juga akan dihapus.`)) {
      await deleteAlternative(id);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
            <Icon icon="ph:users-three-bold" className="text-indigo-600" />
            <span>Data Alternatif</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-normal">
            Daftar produk-produk jualan Lookmanstore.id yang akan dinilai kelayakannya untuk promosi.
          </p>
        </div>
        
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs md:text-sm rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <Icon icon="ph:plus-bold" className="text-base" />
          <span>Tambah Alternatif</span>
        </button>
      </div>

      {/* Main Table Content */}
      {alternatives.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 shadow-sm text-center flex flex-col items-center justify-center gap-4">
          <Icon icon="ph:users-three-light" className="text-5xl text-slate-300" />
          <h3 className="text-base font-bold text-slate-700">Data Alternatif Kosong</h3>
          <p className="text-xs text-slate-400 max-w-sm font-normal">
            Belum ada data alternatif yang terdaftar. Klik tombol di kanan atas untuk menambahkan alternatif pertama Anda.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider text-[11px] font-semibold">
                <th className="p-4 w-20 text-center">No</th>
                <th className="p-4 w-36">ID Alternatif</th>
                <th className="p-4">Nama Alternatif / Produk</th>
                <th className="p-4 text-center w-36">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {alternatives.map((alt, index) => (
                <tr 
                  key={alt.id} 
                  className="hover:bg-slate-50/40 transition-colors text-slate-700 text-xs font-medium"
                >
                  <td className="p-4 text-center text-slate-400 font-semibold">{index + 1}</td>
                  <td className="p-4 font-mono text-slate-400 text-[11px]">{alt.id}</td>
                  <td className="p-4 font-bold text-slate-800 text-sm">{alt.name}</td>
                  <td className="p-4 flex items-center justify-center gap-1.5">
                    {/* Edit button */}
                    <button
                      onClick={() => openEditModal(alt)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit Alternatif"
                    >
                      <Icon icon="ph:pencil-simple-line-bold" className="text-base" />
                    </button>
                    {/* Delete button */}
                    <button
                      onClick={() => handleDelete(alt.id, alt.name)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Hapus Alternatif"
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
                <span>{editMode ? 'Edit Alternatif' : 'Tambah Alternatif Baru'}</span>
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
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Nama Alternatif :</label>
                <input
                  type="text"
                  placeholder="Contoh: Kemeja Flanel Lookman"
                  value={altName}
                  onChange={(e) => setAltName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 bg-slate-50/50 text-slate-800 text-sm font-semibold transition-colors"
                  autoFocus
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

export default AlternatifPage;


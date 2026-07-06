import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { AppContext } from '../context/AppContext';

const Dashboard = () => {
  const { criteria, alternatives, resetAllData } = useContext(AppContext);

  const handleReset = async () => {
    if (window.confirm("Apakah Anda yakin ingin mengosongkan seluruh data? Semua kriteria, alternatif, dan skor yang sudah Anda masukkan akan dihapus secara permanen.")) {
      await resetAllData();
      alert("Seluruh data berhasil dikosongkan!");
    }
  };

  const steps = [
    { 
      num: '01', 
      title: 'Definisikan Kriteria & Bobot', 
      desc: 'Tentukan faktor penentu keputusan beserta tingkat kepentingannya (bobot).',
      icon: 'ph:sliders-horizontal-bold',
      color: 'bg-amber-50 text-amber-600 border-amber-100/50',
      link: '/kriteria'
    },
    { 
      num: '02', 
      title: 'Tentukan Alternatif Pilihan', 
      desc: 'Masukkan daftar entitas atau pilihan yang akan dinilai oleh sistem.',
      icon: 'ph:users-three-bold',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100/50',
      link: '/alternatif'
    },
    { 
      num: '03', 
      title: 'Input Nilai Keputusan', 
      desc: 'Berikan penilaian untuk setiap alternatif pada masing-masing kriteria.',
      icon: 'ph:calculator-bold',
      color: 'bg-blue-50 text-blue-600 border-blue-100/50',
      link: '/kalkulator'
    },
    { 
      num: '04', 
      title: 'Perhitungan & Hasil', 
      desc: 'Sistem menormalkan matriks dan menghitung skor akhir untuk peringkat.',
      icon: 'ph:trophy-bold',
      color: 'bg-rose-50 text-rose-600 border-rose-100/50',
      link: '/perangkingan'
    }
  ];

  return (
    <div className="flex flex-col gap-8">
      
      {/* Hero Banner Section */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-sm flex flex-col gap-6">
        <div className="absolute right-6 top-6 hidden md:block">
          <Icon icon="ph:sketch-logo" className="text-[180px] text-white opacity-[0.03] pointer-events-none" />
        </div>
        
        <span className="font-semibold text-xs uppercase tracking-wider px-3 py-1 bg-white/10 text-indigo-300 w-fit rounded-full backdrop-blur-sm">
          Decision Support System ✦ SAW Method
        </span>
        
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-2xl">
          Pilih Produk Terlayak Promosi Marketplace
        </h1>
        
        <p className="text-slate-300 text-sm md:text-base max-w-3xl leading-relaxed font-normal">
          Sistem Pendukung Keputusan (SPK) berbasis web menggunakan metode <span className="text-white font-medium">Simple Additive Weighting (SAW)</span>.
          Tentukan produk terbaik dari <span className="text-white font-medium">Lookmanstore.id</span> yang paling layak dipromosikan di berbagai marketplace secara akurat, transparan, dan terukur.
        </p>

        <div className="flex flex-wrap gap-3 mt-2 z-10">
          <Link 
            to="/kalkulator" 
            className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-sm shadow-indigo-950/20"
          >
            <span>Mulai Hitung Sekarang</span>
            <Icon icon="ph:arrow-right-bold" className="text-base" />
          </Link>
          
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-xl transition-all border border-white/10"
          >
            <Icon icon="ph:trash-bold" className="text-base text-slate-300" />
            <span>Kosongkan Seluruh Data</span>
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Kriteria Aktif</span>
            <h3 className="text-3xl font-extrabold text-slate-800">{criteria.length}</h3>
            <span className="text-[11px] text-slate-500 font-medium">Faktor penilaian</span>
          </div>
          <div className="p-3.5 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100/50">
            <Icon icon="ph:sliders-horizontal-bold" className="text-2xl" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Alternatif Dinilai</span>
            <h3 className="text-3xl font-extrabold text-slate-800">{alternatives.length}</h3>
            <span className="text-[11px] text-slate-500 font-medium">Daftar produk</span>
          </div>
          <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/50">
            <Icon icon="ph:users-three-bold" className="text-2xl" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Metode SPK</span>
            <h3 className="text-3xl font-extrabold text-slate-800">SAW</h3>
            <span className="text-[11px] text-slate-500 font-medium">Simple Additive Weighting</span>
          </div>
          <div className="p-3.5 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/50">
            <Icon icon="ph:calculator-bold" className="text-2xl" />
          </div>
        </div>
      </section>

      {/* Steps & Workflow */}
      <section className="flex flex-col gap-6">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 text-center tracking-tight">
          Alur Evaluasi Keputusan
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <Link 
              to={step.link} 
              key={idx} 
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4 group hover:shadow-md hover:border-slate-200/80 transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${step.color}`}>
                <Icon icon={step.icon} className="text-lg" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors mb-1">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
              <span className="mt-auto pt-2 text-[11px] font-semibold text-indigo-600 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                Buka menu <Icon icon="ph:arrow-right-bold" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Brief Explanation */}
      <section className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold text-slate-800 uppercase tracking-tight">SAW untuk Lookmanstore</h3>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-normal">
            Metode <span className="font-semibold text-slate-700">Simple Additive Weighting (SAW)</span> atau metode penjumlahan berbobot diimplementasikan untuk melakukan perangkingan produk berdasarkan kriteria-kriteria performa iklan dan prospek penjualan.
          </p>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-normal">
            Metode ini membutuhkan proses <span className="font-semibold text-slate-700">Normalisasi</span> matriks keputusan (X) ke suatu skala yang dapat diperbandingkan dengan semua rating alternatif yang ada. 
            Tipe kriteria dibagi menjadi dua, yaitu <span className="font-semibold text-emerald-600">Benefit</span> (semakin besar semakin bagus) dan <span className="font-semibold text-rose-600">Cost</span> (semakin kecil semakin bagus).
          </p>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-slate-200/60 pb-3">
            <Icon icon="ph:math-operations-bold" className="text-xl text-slate-700" />
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">Rumus Normalisasi SAW</h4>
          </div>
          <div className="flex flex-col gap-3 font-mono text-[11px]">
            <div className="bg-white p-3 rounded-xl border border-slate-200/60">
              <span className="font-bold block text-emerald-600 mb-1">✦ Kriteria BENEFIT (Keuntungan)</span>
              <span className="text-slate-700">R_ij = X_ij / Max(X_ij)</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200/60">
              <span className="font-bold block text-rose-600 mb-1">✦ Kriteria COST (Biaya)</span>
              <span className="text-slate-700">R_ij = Min(X_ij) / X_ij</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Dashboard;


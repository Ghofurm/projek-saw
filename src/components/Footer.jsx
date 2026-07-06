import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const Footer = () => {
  return (
    <footer className="mt-auto bg-white border-t border-slate-100 px-6 py-8 shrink-0">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Info Column */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-slate-800 font-extrabold text-base">
            <Icon icon="ph:storefront-bold" className="text-xl text-indigo-600" />
            <span>Lookmanstore.id</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
            Sistem Pendukung Keputusan (SPK) Pemilihan Produk Terlayak Promosi Marketplace menggunakan metode Simple Additive Weighting (SAW).
          </p>
        </div>

        {/* Links Column */}
        <div className="flex flex-col gap-3 md:pl-8">
          <h4 className="font-semibold text-xs text-slate-800 uppercase tracking-wider">Navigasi Cepat</h4>
          <div className="flex flex-col gap-2">
            <Link to="/alternatif" className="text-xs text-slate-500 hover:text-indigo-600 transition-colors">
              Data Alternatif
            </Link>
            <Link to="/kriteria" className="text-xs text-slate-500 hover:text-indigo-600 transition-colors">
              Kriteria & Bobot
            </Link>
            <Link to="/kalkulator" className="text-xs text-slate-500 hover:text-indigo-600 transition-colors">
              Kalkulator Perhitungan
            </Link>
            <Link to="/perangkingan" className="text-xs text-slate-500 hover:text-indigo-600 transition-colors">
              Hasil Perangkingan
            </Link>
          </div>
        </div>

        {/* Technical Specs Column */}
        <div className="flex flex-col gap-2.5 md:items-end">
          <h4 className="font-semibold text-xs text-slate-800 uppercase tracking-wider md:text-right">Spesifikasi SPK</h4>
          <div className="flex flex-col gap-1.5 items-start md:items-end">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Icon icon="logos:react" className="text-sm shrink-0" />
              <span>React & Tailwind CSS</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Icon icon="ph:shield-check-bold" className="text-sm text-emerald-500 shrink-0" />
              <span>Decision Support System SAW</span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-100 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Lookmanstore.id. Seluruh hak cipta dilindungi.
        </p>
        <div className="flex gap-3">
          <a href="#" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all" title="Github">
            <Icon icon="ph:github-logo-bold" className="text-lg" />
          </a>
          <a href="#" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all" title="LinkedIn">
            <Icon icon="ph:linkedin-logo-bold" className="text-lg" />
          </a>
          <a href="#" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all" title="Website">
            <Icon icon="ph:globe-bold" className="text-lg" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


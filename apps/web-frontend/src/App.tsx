import { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { portfolioApi } from './api/portfolio';
import type { Portfolio } from './api/portfolio';

// --- NAVBAR ---
const Navbar = ({ role = "SISWA" }) => (
  <nav className="bg-black text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
    <div className="flex items-center gap-3">
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center font-bold text-black border-2 border-white">S</div>
      <div>
        <h1 className="text-sm font-bold leading-none">SMA NEGERI 3 BALIGE</h1>
        <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Excellence in Education</p>
      </div>
    </div>
    <div className="hidden md:flex gap-6 text-[10px] uppercase font-bold">
      <Link to="/" className="text-blue-400 border-b-2 border-blue-400 pb-1">Portofolio & Skill</Link>
    </div>
    <div className="bg-white text-black px-4 py-1 rounded-full flex items-center gap-2 text-xs font-bold shadow-sm">
      <span className="bg-blue-100 rounded-full w-5 h-5 flex items-center justify-center text-[10px]">👤</span> {role}
    </div>
  </nav>
);

// --- ACTION MENU ---
const ActionMenu = ({ portfolio, onDelete }: { portfolio: Portfolio; onDelete: (id: number) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
        className="text-xl text-gray-400 hover:text-blue-600 font-bold p-2 transition-colors">⋮</button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-100 rounded-xl shadow-xl z-[100] py-2 overflow-hidden">
          <button onClick={(e) => { e.stopPropagation(); navigate(`/edit/${portfolio.id}`); }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 text-gray-700 flex items-center gap-2">
            <span>✏️</span> Edit
          </button>
          <button onClick={(e) => {
            e.stopPropagation();
            if (window.confirm(`Hapus portofolio ${portfolio.studentName}?`)) onDelete(portfolio.id);
            setIsOpen(false);
          }} className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-600 flex items-center gap-2">
            <span>🗑️</span> Hapus
          </button>
        </div>
      )}
    </div>
  );
};

// --- HALAMAN LIST ---
const PortfolioList = () => {
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioApi.getAll().then((res) => {
      setPortfolios(res.data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: number) => {
    await portfolioApi.delete(id);
    setPortfolios(portfolios.filter((p) => p.id !== id));
  };

  const filtered = portfolios.filter((p) =>
    p.studentName.toLowerCase().includes(search.toLowerCase()) ||
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.major.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[#FDFCF0] min-h-screen font-sans text-slate-900">
      <Navbar role="SISWA" />
      <main className="p-10 max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-[10px] bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold uppercase tracking-wider">Karya dan Kompetensi Siswa</span>
            <h2 className="text-4xl font-extrabold text-[#1A237E] mt-3">Portofolio & Skill Siswa</h2>
          </div>
          <Link to="/tambah" className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-700 transition active:scale-95">
            + Tambah Portofolio
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b">
            <input type="text" placeholder="cari....." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-2 border-gray-200 rounded-xl px-4 py-2 w-80 text-sm outline-none focus:border-blue-400" />
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs font-bold border-b uppercase">
              <tr>
                <th className="p-5 w-12"><input type="checkbox" className="w-4 h-4" /></th>
                <th className="p-5">Nama Siswa</th>
                <th className="p-5">Subjek Proyek</th>
                <th className="p-5">Kategori Jurusan</th>
                <th className="p-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {loading ? (
                <tr><td colSpan={5} className="p-10 text-center text-gray-400">Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={5} className="p-10 text-center text-gray-400">Belum ada data portofolio</td></tr>
              ) : filtered.map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-blue-50/30 transition-colors cursor-pointer"
                  onClick={() => navigate(`/detail/${p.id}`)}>
                  <td className="p-5" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="w-4 h-4" /></td>
                  <td className="p-5 flex items-center gap-3 font-bold text-gray-800">
                    <div className="w-9 h-9 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-md uppercase">
                      {p.studentName.charAt(0)}
                    </div>
                    {p.studentName}
                  </td>
                  <td className="p-5 text-gray-600 font-medium">{p.title}</td>
                  <td className="p-5 text-gray-500">{p.major}</td>
                  <td className="p-5 text-center" onClick={(e) => e.stopPropagation()}>
                    <ActionMenu portfolio={p} onDelete={handleDelete} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

// --- HALAMAN DETAIL ---
const PortfolioDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioApi.getOne(Number(id)).then((res) => {
      setPortfolio(res.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="p-10 text-center text-gray-400">Loading...</div>;
  if (!portfolio) return <div className="p-10 text-center font-bold text-red-500">Data tidak ditemukan!</div>;

  return (
    <div className="bg-[#FDFCF0] min-h-screen">
      <Navbar role="SISWA" />
      <main className="p-10 max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="mb-6 text-blue-600 font-bold flex items-center gap-2">← Kembali</button>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col md:flex-row gap-10">
          <div className="flex-1">
            <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl h-80 flex items-center justify-center mb-6 overflow-hidden">
              {portfolio.image
                ? <img src={portfolio.image} className="w-full h-full object-cover" alt="Proyek" />
                : <span className="text-6xl opacity-20">🖼️</span>}
            </div>
            <div className="space-y-6">
              <div>
                <label className="font-bold text-gray-400 block mb-1 uppercase text-[10px]">Proyek</label>
                <p className="text-[#1A237E] text-2xl font-black">{portfolio.title}</p>
              </div>
              <div>
                <label className="font-bold text-gray-400 block mb-1 uppercase text-[10px]">Deskripsi</label>
                <p className="text-gray-600 text-justify leading-relaxed">{portfolio.description}</p>
              </div>
              <div>
                <label className="font-bold text-gray-400 block mb-1 uppercase text-[10px]">Skill</label>
                <p className="text-gray-600">{portfolio.skill}</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-80 border-2 border-gray-100 rounded-3xl p-6 h-fit bg-white">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 bg-blue-600 text-white rounded-full mb-4 flex items-center justify-center text-3xl font-bold uppercase">
                {portfolio.studentName.charAt(0)}
              </div>
              <div className="w-full space-y-4 text-sm mt-4">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-400">Nama</span>
                  <span className="font-bold">{portfolio.studentName}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-400">Jurusan</span>
                  <span className="font-bold text-blue-600">{portfolio.major}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Kategori</span>
                  <span className="font-bold">{portfolio.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- HALAMAN FORM ---
const PortfolioForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '', description: '', studentName: '',
    major: 'Tataboga', category: '', skill: '', image: '',
  });

  useEffect(() => {
  if (isEdit) {
    portfolioApi.getOne(Number(id)).then((res) => {
      setFormData({
        title: res.data.title,
        description: res.data.description,
        studentName: res.data.studentName,
        major: res.data.major,
        category: res.data.category,
        skill: res.data.skill,
        image: res.data.image ?? '',
      });
    });
  }
}, [id]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, image: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.studentName || !formData.description) {
      alert("Judul, Nama, dan Deskripsi wajib diisi!");
      return;
    }
    if (isEdit) {
      await portfolioApi.update(Number(id), formData);
    } else {
      await portfolioApi.create(formData);
    }
    navigate('/');
  };

  return (
    <div className="bg-[#FDFCF0] min-h-screen">
      <Navbar role="ADMIN" />
      <main className="p-10 max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-10 border border-gray-100 relative">
          <button type="button" onClick={() => navigate(-1)} className="absolute top-8 left-8 text-2xl hover:scale-110">↺</button>
          <h2 className="text-3xl font-black mb-12 ml-10 text-[#1A237E]">{isEdit ? 'Edit Portofolio' : 'Tambah Portofolio'}</h2>

          <div className="space-y-8 ml-10">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="w-32 font-bold text-gray-700">Judul Karya</label>
              <input type="text" value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="flex-1 border-2 border-gray-100 rounded-xl p-3 bg-gray-50 outline-none focus:border-blue-400" />
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="w-32 font-bold text-gray-700">Nama</label>
              <input type="text" value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                className="w-64 border-2 border-gray-100 rounded-xl p-3 bg-gray-50 outline-none focus:border-blue-400" />
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="w-32 font-bold text-gray-700">Jurusan</label>
              <select value={formData.major}
                onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                className="w-64 border-2 border-gray-100 rounded-xl p-3 bg-gray-50 outline-none focus:border-blue-400 font-bold">
                <option>Tataboga</option>
                <option>Perhotelan</option>
                <option>Teknik Komputer</option>
                <option>Multimedia</option>
                <option>Akuntansi</option>
                <option>Informatika</option>
              </select>
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="w-32 font-bold text-gray-700">Kategori</label>
              <input type="text" value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="flex-1 border-2 border-gray-100 rounded-xl p-3 bg-gray-50 outline-none focus:border-blue-400" />
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <label className="w-32 font-bold text-gray-700">Skill</label>
              <input type="text" value={formData.skill}
                onChange={(e) => setFormData({ ...formData, skill: e.target.value })}
                className="flex-1 border-2 border-gray-100 rounded-xl p-3 bg-gray-50 outline-none focus:border-blue-400" />
            </div>
            <div className="flex flex-col md:flex-row items-start gap-4">
              <label className="w-32 font-bold text-gray-700 mt-2">Deskripsi</label>
              <textarea value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="flex-1 border-2 border-gray-100 rounded-xl p-3 h-32 bg-gray-50 outline-none focus:border-blue-400 resize-none" />
            </div>
            <div className="flex flex-col md:flex-row items-start gap-4">
              <label className="w-32 font-bold text-gray-700 mt-2">Gambar</label>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
              <div onClick={() => fileInputRef.current?.click()}
                className="flex-1 border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-4 bg-gray-50 hover:bg-gray-100 cursor-pointer overflow-hidden h-64 border-gray-200">
                {formData.image
                  ? <img src={formData.image} className="w-full h-full object-cover rounded-xl" alt="Preview" />
                  : <span className="text-5xl opacity-20">🖼️</span>}
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-12 pt-6 border-t border-gray-100">
              <button type="button" onClick={() => navigate(-1)}
                className="bg-gray-200 text-gray-700 px-10 py-3 rounded-2xl font-bold uppercase text-sm">Batal</button>
              <button type="submit"
                className="bg-blue-600 text-white px-12 py-3 rounded-2xl font-bold shadow-lg hover:bg-blue-700 uppercase text-sm">Simpan</button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

// --- APP UTAMA ---
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortfolioList />} />
        <Route path="/tambah" element={<PortfolioForm />} />
        <Route path="/edit/:id" element={<PortfolioForm />} />
        <Route path="/detail/:id" element={<PortfolioDetail />} />
      </Routes>
    </Router>
  );
}
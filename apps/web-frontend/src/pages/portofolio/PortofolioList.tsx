import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Portfolio } from '../../api/portfolio';
import { portfolioApi } from '../../api/portfolio';

function PortofolioList() {
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const isLoggedIn = localStorage.getItem('user') !== null;

  useEffect(() => {
    portfolioApi.getAll().then((res) => {
      setPortfolios(res.data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Yakin mau hapus portofolio ini?')) {
      await portfolioApi.delete(id);
      setPortfolios(portfolios.filter((p) => p.id !== id));
    }
  };

  const filtered = portfolios.filter((p) =>
    p.studentName.toLowerCase().includes(search.toLowerCase()) ||
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.major.toLowerCase().includes(search.toLowerCase())
  );

  const getInitial = (name: string) => name.charAt(0).toUpperCase();
  const getColor = (name: string) => {
    const colors = ['#4f46e5', '#0891b2', '#059669', '#d97706', '#dc2626', '#7c3aed'];
    return colors[name.charCodeAt(0) % colors.length];
  };

  return (
    <div style={{ backgroundColor: '#faf9f0', minHeight: '100vh', padding: '40px 60px' }}>
      {/* Header */}
      <div style={{ marginBottom: '8px' }}>
        <span style={{
          backgroundColor: '#fde68a',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: '500',
        }}>Karya dan Kompetensi Siswa</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a2e', margin: 0 }}>
          Portofolio & Skill Siswa
        </h1>
        {isLoggedIn && (
          <button onClick={() => navigate('/portofolio/tambah')} style={{
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
          }}>+ Tambah Portofolio</button>
        )}
      </div>

      {/* Table */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="cari....."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '280px',
            padding: '8px 16px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            marginBottom: '20px',
            fontSize: '14px',
            outline: 'none',
          }}
        />

        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '40px 1fr 1fr 1fr 80px',
          padding: '8px 16px',
          borderBottom: '1px solid #e5e7eb',
          color: '#6b7280',
          fontSize: '13px',
          fontWeight: '600',
        }}>
          <span>☐</span>
          <span>NAMA SISWA</span>
          <span>SUBJEK PROYEK</span>
          <span>KATEGORI JURUSAN</span>
          <span>AKSI</span>
        </div>

        {/* Table Body */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>Loading...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            Belum ada data portofolio
          </div>
        ) : (
          filtered.map((portfolio) => (
            <div key={portfolio.id} style={{
              display: 'grid',
              gridTemplateColumns: '40px 1fr 1fr 1fr 80px',
              padding: '16px',
              borderBottom: '1px solid #f3f4f6',
              alignItems: 'center',
            }}>
              <span>☐</span>
              {/* Nama */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  backgroundColor: getColor(portfolio.studentName),
                  color: 'white',
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '16px',
                }}>{getInitial(portfolio.studentName)}</div>
                <span style={{ fontWeight: '500', cursor: 'pointer', color: '#1a1a2e' }}
                  onClick={() => navigate(`/portofolio/${portfolio.id}`)}>
                  {portfolio.studentName}
                </span>
              </div>
              <span style={{ color: '#374151', fontSize: '14px' }}>{portfolio.title}</span>
              <span style={{ color: '#6b7280', fontSize: '14px' }}>{portfolio.major}</span>
              {/* Aksi - hanya tampil kalau login */}
              <div style={{ position: 'relative' }}>
                {isLoggedIn && (
                  <ActionMenu
                    onEdit={() => navigate(`/portofolio/edit/${portfolio.id}`)}
                    onDelete={() => handleDelete(portfolio.id)}
                  />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function ActionMenu({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)} style={{
        background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#6b7280',
      }}>⋮</button>
      {open && (
        <div style={{
          position: 'absolute',
          right: 0,
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          zIndex: 10,
          minWidth: '120px',
        }}>
          <div onClick={() => { onEdit(); setOpen(false); }} style={{
            padding: '10px 16px', cursor: 'pointer', fontSize: '14px',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>✏️ Edit</div>
          <div onClick={() => { onDelete(); setOpen(false); }} style={{
            padding: '10px 16px', cursor: 'pointer', fontSize: '14px', color: '#dc2626',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>🗑️ Hapus</div>
        </div>
      )}
    </div>
  );
}

export default PortofolioList;
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Portfolio } from '../../api/portfolio';
import { portfolioApi } from '../../api/portfolio';

function PortofolioDetail() {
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

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>Loading...</div>
  );

  if (!portfolio) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
      Portofolio tidak ditemukan
    </div>
  );

  return (
    <div style={{ backgroundColor: '#faf9f0', minHeight: '100vh', padding: '40px 60px' }}>
      {/* Badge */}
      <div style={{ marginBottom: '8px' }}>
        <span style={{
          backgroundColor: '#fde68a',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: '500',
        }}>Karya dan Kompetensi Siswa</span>
      </div>

      <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a2e', marginBottom: '32px' }}>
        Portofolio & Skill Siswa
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
        {/* Kiri - Konten */}
        <div>
          {/* Gambar */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '24px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            minHeight: '280px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {portfolio.image ? (
              <img src={portfolio.image} alt={portfolio.title}
                style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '8px', objectFit: 'cover' }} />
            ) : (
              <div style={{ color: '#d1d5db', fontSize: '64px' }}>🖼️</div>
            )}
          </div>

          {/* Detail */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          }}>
            <div style={{ marginBottom: '20px', display: 'flex', gap: '16px' }}>
              <span style={{ color: '#6b7280', fontWeight: '600', width: '100px' }}>Proyek</span>
              <span style={{ color: '#1a1a2e' }}>{portfolio.title}</span>
            </div>
            <div style={{ marginBottom: '20px', display: 'flex', gap: '16px' }}>
              <span style={{ color: '#6b7280', fontWeight: '600', width: '100px' }}>Deskripsi</span>
              <span style={{ color: '#1a1a2e', lineHeight: '1.6' }}>{portfolio.description}</span>
            </div>
            <div style={{ marginBottom: '20px', display: 'flex', gap: '16px' }}>
              <span style={{ color: '#6b7280', fontWeight: '600', width: '100px' }}>Jurusan</span>
              <span style={{ color: '#1a1a2e' }}>{portfolio.major}</span>
            </div>
            <div style={{ marginBottom: '20px', display: 'flex', gap: '16px' }}>
              <span style={{ color: '#6b7280', fontWeight: '600', width: '100px' }}>Kategori</span>
              <span style={{ color: '#1a1a2e' }}>{portfolio.category}</span>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span style={{ color: '#6b7280', fontWeight: '600', width: '100px' }}>Skill</span>
              <span style={{ color: '#1a1a2e' }}>{portfolio.skill}</span>
            </div>
          </div>
        </div>

        {/* Kanan - Info Siswa */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '32px 24px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          height: 'fit-content',
          textAlign: 'center',
        }}>
          {/* Avatar */}
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: '#1a1a2e',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            fontWeight: 'bold',
            margin: '0 auto 24px',
          }}>
            {portfolio.studentName.charAt(0).toUpperCase()}
          </div>

          {/* Info */}
          <div style={{ textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid #f3f4f6', paddingBottom: '16px' }}>
              <span style={{ color: '#6b7280', fontWeight: '600' }}>Nama</span>
              <span style={{ color: '#1a1a2e' }}>{portfolio.studentName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid #f3f4f6', paddingBottom: '16px' }}>
              <span style={{ color: '#6b7280', fontWeight: '600' }}>Jurusan</span>
              <span style={{ color: '#1a1a2e' }}>{portfolio.major}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6b7280', fontWeight: '600' }}>Skill</span>
              <span style={{ color: '#1a1a2e' }}>{portfolio.skill}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tombol Kembali */}
      <button onClick={() => navigate('/portofolio')} style={{
        marginTop: '32px',
        backgroundColor: 'transparent',
        border: '1px solid #d1d5db',
        padding: '10px 24px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        color: '#374151',
      }}>← Kembali</button>
    </div>
  );
}

export default PortofolioDetail;
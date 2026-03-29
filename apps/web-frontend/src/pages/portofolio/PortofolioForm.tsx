import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { CreatePortfolioDto } from '../../api/portfolio';
import { portfolioApi } from '../../api/portfolio';

const JURUSAN_OPTIONS = [
  'Tataboga', 'Perhotelan', 'Teknik Komputer', 'Multimedia',
  'Akuntansi', 'Informatika', 'Administrasi Perkantoran', 'Pemasaran',
];

function PortofolioForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState<CreatePortfolioDto>({
    title: '',
    description: '',
    studentName: '',
    major: JURUSAN_OPTIONS[0],
    category: '',
    skill: '',
    image: '',
  });
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    if (isEdit) {
      portfolioApi.getOne(Number(id)).then((res) => {
        setForm(res.data);
        if (res.data.image) setImagePreview(res.data.image);
      });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        setForm({ ...form, image: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!form.title || !form.studentName || !form.description) {
      alert('Judul, Nama, dan Deskripsi wajib diisi!');
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await portfolioApi.update(Number(id), form);
      } else {
        await portfolioApi.create(form);
      }
      navigate('/portofolio');
    } catch (error) {
      alert('Gagal menyimpan data!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#faf9f0', minHeight: '100vh', padding: '40px 60px' }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '40px',
        maxWidth: '700px',
        margin: '0 auto',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <button onClick={() => navigate('/portofolio')} style={{
            background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px',
          }}>↩</button>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>
            {isEdit ? 'Edit Portofolio' : 'Tambah Portofolio'}
          </h2>
        </div>

        {/* Judul Karya */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            Judul Karya
          </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Masukkan judul karya"
            style={{
              width: '100%', padding: '10px 14px', borderRadius: '8px',
              border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none',
              boxSizing: 'border-box', backgroundColor: '#f9fafb',
            }}
          />
        </div>

        {/* Nama */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            Nama
          </label>
          <input
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            placeholder="Masukkan nama siswa"
            style={{
              width: '240px', padding: '10px 14px', borderRadius: '8px',
              border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none',
              backgroundColor: '#f9fafb',
            }}
          />
        </div>

        {/* Jurusan */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            Jurusan
          </label>
          <select
            name="major"
            value={form.major}
            onChange={handleChange}
            style={{
              width: '240px', padding: '10px 14px', borderRadius: '8px',
              border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none',
              backgroundColor: '#f9fafb', cursor: 'pointer',
            }}
          >
            {JURUSAN_OPTIONS.map((j) => (
              <option key={j} value={j}>{j}</option>
            ))}
          </select>
        </div>

        {/* Kategori */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            Kategori
          </label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Masukkan kategori"
            style={{
              width: '100%', padding: '10px 14px', borderRadius: '8px',
              border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none',
              boxSizing: 'border-box', backgroundColor: '#f9fafb',
            }}
          />
        </div>

        {/* Skill */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            Skill
          </label>
          <input
            name="skill"
            value={form.skill}
            onChange={handleChange}
            placeholder="Masukkan skill"
            style={{
              width: '100%', padding: '10px 14px', borderRadius: '8px',
              border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none',
              boxSizing: 'border-box', backgroundColor: '#f9fafb',
            }}
          />
        </div>

        {/* Deskripsi */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            Deskripsi
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Masukkan deskripsi karya"
            rows={4}
            style={{
              width: '100%', padding: '10px 14px', borderRadius: '8px',
              border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none',
              boxSizing: 'border-box', backgroundColor: '#f9fafb', resize: 'vertical',
            }}
          />
        </div>

        {/* Upload Gambar */}
        <div style={{ marginBottom: '32px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#374151' }}>
            Gambar
          </label>
          <div style={{
            border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px',
            backgroundColor: '#f9fafb', minHeight: '160px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {imagePreview ? (
              <img src={imagePreview} alt="preview"
                style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px', objectFit: 'cover' }} />
            ) : (
              <div style={{ color: '#d1d5db', fontSize: '48px' }}>🖼️</div>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
            id="upload-image"
          />
          <label htmlFor="upload-image" style={{
            display: 'inline-block', marginTop: '12px',
            backgroundColor: '#1a1a2e', color: 'white',
            padding: '8px 20px', borderRadius: '8px',
            cursor: 'pointer', fontSize: '14px',
          }}>Upload</label>
        </div>

        {/* Tombol */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button onClick={() => navigate('/portofolio')} style={{
            padding: '10px 24px', borderRadius: '8px',
            border: '1px solid #e5e7eb', backgroundColor: 'white',
            cursor: 'pointer', fontSize: '14px', color: '#374151',
          }}>Batal</button>
          <button onClick={handleSubmit} disabled={loading} style={{
            padding: '10px 24px', borderRadius: '8px',
            backgroundColor: '#2563eb', color: 'white',
            border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500',
          }}>{loading ? 'Menyimpan...' : 'Simpan'}</button>
        </div>
      </div>
    </div>
  );
}

export default PortofolioForm;
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('user') !== null;
  const user = isLoggedIn ? JSON.parse(localStorage.getItem('user')!) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/portofolio');
  };

  return (
    <nav style={{
      backgroundColor: '#1a1a2e',
      padding: '12px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: 'white',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          backgroundColor: '#f5a623',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '16px',
        }}>S</div>
        <div>
          <div style={{ fontWeight: 'bold', fontSize: '14px' }}>SMA NEGERI 3 BALIGE</div>
          <div style={{ fontSize: '10px', opacity: 0.7 }}>Excellence in Education</div>
        </div>
      </div>

      {/* Menu */}
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <Link to="/portofolio" style={{ color: 'white', textDecoration: 'none', fontSize: '14px' }}>
          Portofolio & Skill
        </Link>
      </div>

      {/* Auth */}
      <div>
        {isLoggedIn ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '14px' }}>{user?.name}</span>
            <button onClick={handleLogout} style={{
              backgroundColor: 'transparent',
              border: '1px solid white',
              color: 'white',
              padding: '6px 16px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '13px',
            }}>Logout</button>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '20px',
              padding: '6px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
            }} onClick={() => navigate('/portofolio')}>
              <span style={{ color: '#1a1a2e', fontSize: '13px', fontWeight: 'bold' }}>SISWA</span>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
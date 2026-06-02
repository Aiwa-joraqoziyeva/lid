import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/login.css'; 

function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [clickCount, setClickCount] = useState(0);
  
  const handleSecretRegisterClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 5) {
      navigate('/x-portal-sys/auth/manager-register');
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault(); 
    setLoading(true); setError('');

    try {
      // 🌟 YECHIM: Yangi Superadmin Login URL
      const response = await axios.post('https://hacker99000.pythonanywhere.com/api/v1/organizations/superadmin/login/', {
        username: username,
        password: password
      });

      // Custom API larda token nomi farq qilishi mumkin, shuning uchun ehtiyot shart xavfsiz qabul qilamiz
      const access = response.data.access || response.data.access_token || response.data.token;
      const refresh = response.data.refresh || response.data.refresh_token || '';

      localStorage.setItem('access_token', access);
      if (refresh) localStorage.setItem('refresh_token', refresh);
      
      localStorage.setItem('user_role', 'admin');

      try {
        const orgRes = await axios.get('https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/', {
          headers: { Authorization: `Token ${access}` }
        });
        const organizations = orgRes.data.results || orgRes.data;

        if (organizations && organizations.length > 0) {
          // 🌟 XATO TO'G'RILANDI: orgId aniq o'zgaruvchiga olindi
          const orgId = organizations[0].id;
          localStorage.setItem('org_id', orgId);
          
          try {
            // orgId to'g'ri URL ga berildi
            const branchRes = await axios.get(`https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/${orgId}/branches/`, {
              headers: { Authorization: `Bearer ${access}` }
            });
            
            const branches = branchRes.data.results || branchRes.data;
            
            if (branches && branches.length > 0) {
              localStorage.setItem('branch_id', branches[0].id);
              navigate('/dashboard'); 
            } else {
              navigate('/x-portal-sys/setup/branch'); 
            }
          } catch (branchErr) {
            navigate('/x-portal-sys/setup/branch');
          }
        } else {
          navigate('/admin/create-organization');
        }
      } catch (orgErr) {
        navigate('/admin/create-organization');
      }

    } catch (err) {
      setError("Admin nomi yoki parol noto'g'ri!");
      localStorage.clear();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card" style={{ borderTop: '4px solid #ef4444' }}>
        <div className="login-header" style={{textAlign: 'center'}}>
          <h2 onClick={handleSecretRegisterClick} style={{color: '#ef4444', userSelect: 'none'}}>ADMIN PANEL</h2>
          <p>Tizim boshqaruvchilari uchun kirish</p>
        </div>
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleAdminLogin}>
          <div className="custom-input-group">
            <label className="custom-label">Admin Username</label>
            <input type="text" className="custom-input" placeholder="Masalan: admin_test" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="custom-input-group">
            <label className="custom-label">Admin Parol</label>
            <input type="password" className="custom-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type="submit" className="login-btn" style={{backgroundColor: '#ef4444', color: 'white'}} disabled={loading}>
            {loading ? "Tekshirilmoqda..." : "Admin sifatida kirish"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
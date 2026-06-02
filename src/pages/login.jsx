import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/login.css';

function Login() {
  // Oddiy user ma'lumotlari
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [clickCount, setClickCount] = useState(0);
  
  // Tashkilot ma'lumotlari
  const [orgUsername, setOrgUsername] = useState('');
  const [orgPassword, setOrgPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); 
    setLoading(true); setError('');

    try {
      // 1. Foydalanuvchi tokenini olish
      const response = await axios.post('https://hacker99000.pythonanywhere.com/api/token/', {
        username: phone,
        password: password
      });

      const { access, refresh } = response.data;
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      localStorage.setItem('user_role', 'user'); 

      // 2. Tashkilotga kirish (Join Org)
      try {
        const joinRes = await axios.post('https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/', {
          org_username: orgUsername,
          org_password: orgPassword
        }, {
          headers: { Authorization: `Token ${access}` }
        });
        
        // 🌟 YECHIM: Tashkilot ID sini alohida o'zgaruvchiga olamiz
        const orgId = joinRes.data.id || joinRes.data.organization_id;
        localStorage.setItem('org_id', orgId);

        // 3. Filialni (Branch) avtomatik olish
        // 🌟 YECHIM: Backend URL ga boyagi orgId ni dinamik tarzda qo'shib yuboramiz (Buning uchun ` ` backtick ishlatildi)
        const branchRes = await axios.get(`https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/${org_id}/branches/`, {
          headers: { Authorization: `Bearer ${access}` }
        });
        
        const branches = branchRes.data.results || branchRes.data;
        if (branches && branches.length > 0) {
          localStorage.setItem('branch_id', branches[0].id); // Avtomatik 1-filialni olamiz
          navigate('/dashboard'); 
        } else {
           setError("Siz hali hech qanday filialga biriktirilmagansiz. Adminga murojaat qiling.");
           localStorage.clear();
        }

      } catch (orgErr) {
        setError("Tashkilot logini yoki paroli noto'g'ri!");
        localStorage.clear();
      }

    } catch (err) {
      setError("Telefon raqam yoki parol noto'g'ri!");
      localStorage.clear();
    } finally {
      setLoading(false);
    }
  };

  const handleSecretClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 5) {
      navigate('/x-portal-sys/auth/manager-login');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card" style={{ maxWidth: '400px' }}>
        <div className="login-header" style={{textAlign: 'center'}}>
          <h2 onClick={handleSecretClick} style={{ userSelect: 'none' }}>
            Tizimga kirish
          </h2>
          <p>Xodimlar tizimga kirishi uchun to'ldiring</p>
        </div>
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="custom-input-group">
            <label className="custom-label">Shaxsiy Telefon raqam</label>
            <input type="text" className="custom-input" placeholder="+998901234567" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>
          <div className="custom-input-group">
            <label className="custom-label">Shaxsiy Parol</label>
            <input type="password" className="custom-input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          
          <hr style={{ margin: '20px 0', borderColor: '#eee' }}/>

          <div className="custom-input-group">
            <label className="custom-label">Tashkilot Logini</label>
            <input type="text" className="custom-input" placeholder="Tashkilot username" value={orgUsername} onChange={(e) => setOrgUsername(e.target.value)} required />
          </div>
          <div className="custom-input-group">
            <label className="custom-label">Tashkilot Paroli</label>
            <input type="password" className="custom-input" placeholder="••••••••" value={orgPassword} onChange={(e) => setOrgPassword(e.target.value)} required />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Kirilmoqda..." : "Tizimga kirish"}
          </button>
          <div className="register-prompt">Akkount yo'qmi? <Link to="/register" className="link-text">Ro'yxatdan o'tish</Link></div>
        </form>
      </div>
    </div>
  );
}

export default Login;
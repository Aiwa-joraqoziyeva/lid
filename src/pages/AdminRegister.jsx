import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import '../styles/login.css'; 

function AdminRegister() {
  const [formData, setFormData] = useState({
    username: '',
    first_name: '',
    last_name: '',
    phone: '',
    address: '',
    password: '',
    confirm_password: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdminRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirm_password) {
      setError("Parollar bir-biriga mos kelmadi!");
      return;
    }

    setLoading(true);

    try {
      // 🌟 YECHIM: Yangi API kutayotgan aniq format
      let payload = {
        username: formData.username,
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone,
        address: formData.address,
        password: formData.password,
        is_active: true // Backend talabi
      };

      // 🌟 YECHIM: Superadmin register uchun yangi URL
      await axios.post('https://hacker99000.pythonanywhere.com/api/v1/organizations/superadmin/register/', payload);

      toast.success("Admin akkaunti muvaffaqiyatli yaratildi! Endi tizimga kiring.");
      navigate('/x-portal-sys/auth/manager-login'); // Yoki sizdagi admin login yo'nalishi
      
    } catch (err) {
      console.error("Registratsiya xatosi:", err);
      if (err.response && err.response.data) {
         // Xatoni chiroyliroq chiqarish uchun arraylarni matnga aylantiramiz
         const errorMsg = typeof err.response.data === 'object' 
           ? Object.values(err.response.data).flat().join(' ') 
           : err.response.data;
         setError(errorMsg || "Ro'yxatdan o'tishda xatolik yuz berdi.");
      } else {
         setError("Tarmoq xatosi. Iltimos qayta urinib ko'ring.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper" style={{ padding: '20px 0' }}>
      <div className="login-card" style={{ borderTop: '4px solid #ef4444', maxWidth: '500px' }}>
        
        <div className="login-header" style={{textAlign: 'center'}}>
          <h2 style={{color: '#ef4444', marginBottom: '5px'}}>ADMIN REGISTRATSIYA</h2>
          <p>Yangi tashkilot yaratish uchun boshqaruvchi akkauntini oching</p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleAdminRegister}>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <div className="custom-input-group" style={{ flex: 1 }}>
              <label className="custom-label">Ism</label>
              <input type="text" name="first_name" className="custom-input" value={formData.first_name} onChange={handleChange} required />
            </div>
            <div className="custom-input-group" style={{ flex: 1 }}>
              <label className="custom-label">Familiya</label>
              <input type="text" name="last_name" className="custom-input" value={formData.last_name} onChange={handleChange} required />
            </div>
          </div>

          <div className="custom-input-group">
            <label className="custom-label">Admin Username</label>
            <input type="text" name="username" className="custom-input" placeholder="Masalan: admin_test" value={formData.username} onChange={handleChange} required />
          </div>

          <div className="custom-input-group">
            <label className="custom-label">Telefon raqam</label>
            <input type="text" name="phone" className="custom-input" placeholder="+998901234567" value={formData.phone} onChange={handleChange} required />
          </div>

          <div className="custom-input-group">
            <label className="custom-label">Manzil</label>
            <input type="text" name="address" className="custom-input" placeholder="Toshkent sh., Chilonzor" value={formData.address} onChange={handleChange} required />
          </div>

          <div style={{ display: 'flex', gap: '15px' }}>
            <div className="custom-input-group" style={{ flex: 1 }}>
              <label className="custom-label">Parol</label>
              <input type="password" name="password" className="custom-input" minLength="6" value={formData.password} onChange={handleChange} required />
            </div>
            <div className="custom-input-group" style={{ flex: 1 }}>
              <label className="custom-label">Parolni tasdiqlang</label>
              <input type="password" name="confirm_password" className="custom-input" minLength="6" value={formData.confirm_password} onChange={handleChange} required />
            </div>
          </div>

          <button type="submit" className="login-btn" style={{backgroundColor: '#ef4444', color: 'white', marginTop: '10px'}} disabled={loading}>
            {loading ? 'Yaratilmoqda...' : 'Admin akkaunt yaratish'}
          </button>

          <div className="register-prompt">
            Akkauntingiz bormi? <Link to="/x-portal-sys/auth/manager-login" className="link-text" style={{color: '#ef4444'}}>Tizimga kiring</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminRegister;
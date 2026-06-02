import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import '../styles/login.css'; 

export default function Register() {
  const [formData, setFormData] = useState({
    full_name: '',
    contact: '', 
    password: '',
    confirm_password: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirm_password) {
      setError("Parollar bir-biriga mos kelmadi!");
      return;
    }

    setLoading(true);

    try {
      let payload = {
        full_name: formData.full_name,
        phone: formData.contact, 
        password: formData.password
      };

      if (formData.contact.includes('@')) {
        payload.email = formData.contact;
        payload.username = formData.contact; 
      } else {
        payload.phone_number = formData.contact;
        payload.username = formData.contact; 
      }

      await axios.post('https://hacker99000.pythonanywhere.com/api/v1/accounts/register/', payload);

      toast.success("Akkaunt yaratildi! Endi Login sahifasida tashkilotingiz ma'lumotlarini kiritib tizimga kiring.");
      navigate('/login'); // 🌟 YECHIM: Oddiy loginga yo'naltiradi
      
    } catch (err) {
      console.error("Registratsiya xatosi:", err);
      if (err.response && err.response.data) {
         const errorMsg = Object.values(err.response.data).flat().join(' ');
         setError(errorMsg || "Ro'yxatdan o'tishda xatolik yuz berdi.");
      } else {
         setError("Tarmoq xatosi. Iltimos qayta urinib ko'ring.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card" style={{ maxWidth: '450px' }}>
        
        <div className="login-header" style={{textAlign: 'center'}}>
          <h2 style={{color: '#3b82f6', marginBottom: '5px'}}>Ro'yxatdan o'tish</h2>
          <p>Xodim sifatida ishlash uchun shaxsiy akkaunt yarating</p>
        </div>

        {/* 🌟 YECHIM: Xodimlarga yo'riqnoma */}
        <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '13px', color: '#1e3a8a' }}>
          <i className="fas fa-info-circle me-2"></i> 
          Tashkilotga ulanish akkaunt yaratilgandan so'ng, Login sahifasida amalga oshiriladi.
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="custom-input-group">
            <label className="custom-label">Ism va Familiya</label>
            <input type="text" name="full_name" className="custom-input" value={formData.full_name} onChange={handleChange} required />
          </div>

          <div className="custom-input-group">
            <label className="custom-label">Shaxsiy Telefon raqam</label>
            <input type="text" name="contact" className="custom-input" placeholder="+998901234567" value={formData.contact} onChange={handleChange} required />
          </div>

          <div className="custom-input-group">
            <label className="custom-label">Parol</label>
            <input type="password" name="password" className="custom-input" minLength="6" value={formData.password} onChange={handleChange} required />
          </div>

          <div className="custom-input-group">
            <label className="custom-label">Parolni tasdiqlang</label>
            <input type="password" name="confirm_password" className="custom-input" minLength="6" value={formData.confirm_password} onChange={handleChange} required />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Yaratilmoqda...' : 'Akkaunt yaratish'}
          </button>

          <div className="register-prompt">
            Allaqachon akkauntingiz bormi? <Link to="/login" className="link-text">Tizimga kiring</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
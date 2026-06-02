import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function CreateBranch() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      const orgId = localStorage.getItem('org_id'); // 🌟 YECHIM: Tashkilot ID sini biriktiramiz
      
      const payload = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        organization: orgId // API aynan shu nom bilan kutyapti
      };

      const org_id = localStorage.getItem("org_id")

      // 🌟 YECHIM: POST (yaratish) uchun yana qisqa manzilga qaytamiz, u backenddagi xatoni chetlab o'tadi
        const res = await axios.post(`https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/${orgId}/branches/`, payload, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      // 🌟 YECHIM: Filial ID sini local storage'ga saqlaymiz
      localStorage.setItem('branch_id', res.data.id);
      
      toast.success("Filialingiz muvaffaqiyatli yaratildi! Endi tizimdan to'liq foydalanishingiz mumkin.");
      navigate('/dashboard'); 

    } catch (err) {
      console.error("Filial yaratishda xato:", err);
      if (err.response && err.response.data) {
        const errorMsg = Object.values(err.response.data).flat().join(' ');
        setError(errorMsg || "Filial yaratishda xatolik yuz berdi.");
      } else {
        setError("Tarmoq xatosi. Iltimos qayta urinib ko'ring.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100vh', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '450px', backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
        
        <h2 style={{ textAlign: 'center', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>Filial yaratish</h2>
        <p style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
          Tashkilotingiz uchun asosiy filial ma'lumotlarini kiriting
        </p>

        {error && <div style={{ backgroundColor: '#fef2f2', color: '#ef4444', padding: '10px', borderRadius: '6px', fontSize: '14px', marginBottom: '20px', textAlign: 'center', border: '1px solid #fecaca' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Filial nomi (Name) <span style={{color:'red'}}>*</span></label>
            <input 
              type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Masalan: Chilonzor filiali"
              style={{ width: '100%', height: '44px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '15px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Telefon raqami <span style={{color:'red'}}>*</span></label>
            <input 
              type="text" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="+998901234567"
              style={{ width: '100%', height: '44px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '15px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Manzil (Address)</label>
            <textarea 
              value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})}
              placeholder="To'liq manzilni kiriting..."
              style={{ width: '100%', minHeight: '80px', padding: '14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '15px', resize: 'vertical', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }}
            />
          </div>

          <button 
            type="submit" disabled={loading}
            style={{ width: '100%', height: '48px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Yaratilmoqda...' : 'Filialni saqlash'}
          </button>
        </form>
      </div>
    </div>
  );
}
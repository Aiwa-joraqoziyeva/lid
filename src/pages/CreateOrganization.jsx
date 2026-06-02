import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Camera } from 'lucide-react'; 

export default function CreateOrganization() {
  // 🌟 YECHIM: Tab holatini boshqarish ('create' = yaratish, 'join' = mavjudiga kirish)
  const [activeTab, setActiveTab] = useState('create');

  // Yaratish uchun state
  const [createData, setCreateData] = useState({
    name: '',
    phone: '', 
    description: '',
    org_username: '',
    org_password: ''
  });
  
  // Mavjudiga kirish uchun state
  const [joinData, setJoinData] = useState({
    org_username: '',
    org_password: ''
  });

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 1. YANGI TASHKILOT YARATISH
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      
      const submitData = new FormData();
      submitData.append('name', createData.name);
      submitData.append('phone', createData.phone); 
      submitData.append('description', createData.description);
      submitData.append('org_username', createData.org_username);
      submitData.append('org_password', createData.org_password);
      if (logoFile) {
        submitData.append('logo', logoFile);
      }

      const res = await axios.post('https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/', submitData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      localStorage.setItem('org_id', res.data.id);
      
      toast.success("Tashkilotingiz muvaffaqiyatli yaratildi! Endi filialni kiriting.");
      navigate('/x-portal-sys/setup/branch'); 

    } catch (err) {
      console.error("Tashkilot yaratishda xato:", err);
      if (err.response && err.response.data) {
        const errorMsg = Object.values(err.response.data).flat().join(' ');
        setError(errorMsg || "Tashkilot yaratishda xatolik yuz berdi.");
      } else {
        setError("Tarmoq xatosi. Iltimos qayta urinib ko'ring.");
      }
    } finally {
      setLoading(false);
    }
  };

  // 2. MAVJUD TASHKILOTGA KIRISH
  const handleJoinSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      
      const res = await axios.post('https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/', joinData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      // 🌟 YECHIM: Tashkilot ID sini aniq o'zgaruvchiga olamiz
      const orgId = res.data.id || res.data.organization_id;
      localStorage.setItem('org_id', orgId); 
      
      toast.success("Tashkilotga muvaffaqiyatli kirdingiz!");
      
      // 🌟 YECHIM: Endi filiallarni aynan shu orgId orqali qidiramiz
      try {
        const branchRes = await axios.get(`https://hacker99000.pythonanywhere.com/api/v1/organizations/organizations/${org_id}/branches/`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const branches = branchRes.data.results || branchRes.data;
        
        if (branches && branches.length > 0) {
          // Filial topildi! Uni saqlaymiz va to'g'ri Dashboard'ga yo'naltiramiz
          localStorage.setItem('branch_id', branches[0].id);
          navigate('/dashboard'); 
        } else {
          // Haqiqatan ham filiali yo'q ekan, shundagina yaratishga o'tkazamiz
          navigate('/x-portal-sys/setup/branch');
        }
      } catch (err) {
        console.error("Filiallarni tekshirishda xato:", err);
        navigate('/create-branch');
      }

    } catch (err) {
      console.error("Tashkilotga kirishda xato:", err);
      setError("Login yoki parol noto'g'ri, yoxud tarmoq xatosi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100vh', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '480px', backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
        
        <h2 style={{ textAlign: 'center', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>Tashkilot sozlamalari</h2>
        <p style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
          Yangi tashkilot yarating yoki mavjud tashkilotga kiring
        </p>

        {/* 🌟 YECHIM: Tab tugmalari (Toggle) */}
        <div style={{ display: 'flex', backgroundColor: '#f1f5f9', borderRadius: '8px', padding: '4px', marginBottom: '25px' }}>
          <button 
            onClick={() => { setActiveTab('create'); setError(''); }}
            style={{ flex: 1, padding: '10px', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
              backgroundColor: activeTab === 'create' ? 'white' : 'transparent',
              color: activeTab === 'create' ? '#3b82f6' : '#64748b',
              boxShadow: activeTab === 'create' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
            }}
          >Yangi yaratish</button>
          
          <button 
            onClick={() => { setActiveTab('join'); setError(''); }}
            style={{ flex: 1, padding: '10px', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
              backgroundColor: activeTab === 'join' ? 'white' : 'transparent',
              color: activeTab === 'join' ? '#3b82f6' : '#64748b',
              boxShadow: activeTab === 'join' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
            }}
          >Mavjudiga kirish</button>
        </div>

        {error && <div style={{ backgroundColor: '#fef2f2', color: '#ef4444', padding: '10px', borderRadius: '6px', fontSize: '14px', marginBottom: '20px', textAlign: 'center', border: '1px solid #fecaca' }}>{error}</div>}

        {/* ======================= YARATISH FORMASI ======================= */}
        {activeTab === 'create' && (
          <form onSubmit={handleCreateSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
              <label htmlFor="logoUpload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '90px', height: '90px', borderRadius: '50%', backgroundColor: '#f8fafc', border: '2px dashed #cbd5e1', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
                  {logoPreview ? <img src={logoPreview} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Camera size={28} color="#94a3b8" />}
                </div>
                <span style={{ fontSize: '13px', color: '#3b82f6', marginTop: '10px', fontWeight: '500' }}>Rasm yuklash +</span>
              </label>
              <input id="logoUpload" type="file" accept="image/*" onChange={handleLogoChange} style={{ display: 'none' }} />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '6px' }}>Tashkilot nomi <span style={{color:'red'}}>*</span></label>
              <input type="text" required value={createData.name} onChange={(e) => setCreateData({...createData, name: e.target.value})} placeholder="Masalan: Webbrain Academy" style={{ width: '100%', height: '42px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '6px' }}>Tashkilot telefon raqami <span style={{color:'red'}}>*</span></label>
              <input type="text" required value={createData.phone} onChange={(e) => setCreateData({...createData, phone: e.target.value})} placeholder="+998901234567" style={{ width: '100%', height: '42px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }} />
            </div>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '16px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '6px' }}>Tashkilot Logini <span style={{color:'red'}}>*</span></label>
                <input type="text" required value={createData.org_username} onChange={(e) => setCreateData({...createData, org_username: e.target.value})} placeholder="Masalan: webbrain_admin" style={{ width: '100%', height: '42px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '6px' }}>Tashkilot Paroli <span style={{color:'red'}}>*</span></label>
                <input type="password" required value={createData.org_password} onChange={(e) => setCreateData({...createData, org_password: e.target.value})} placeholder="Kamida 6 belgi" style={{ width: '100%', height: '42px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '6px' }}>Tashkilot haqida ma'lumot</label>
              <textarea value={createData.description} onChange={(e) => setCreateData({...createData, description: e.target.value})} placeholder="Kompaniya faoliyati haqida yozing..." style={{ width: '100%', minHeight: '80px', padding: '14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', resize: 'vertical', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }} />
            </div>

            <button type="submit" disabled={loading} style={{ width: '100%', height: '46px', backgroundColor: '#22c55e', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Yaratilmoqda...' : 'Tashkilotni saqlash'}
            </button>
          </form>
        )}

        {/* ======================= MAVJUDIGA KIRISH FORMASI ======================= */}
        {activeTab === 'join' && (
          <form onSubmit={handleJoinSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Tashkilot Logini <span style={{color:'red'}}>*</span></label>
              <input type="text" required value={joinData.org_username} onChange={(e) => setJoinData({...joinData, org_username: e.target.value})} placeholder="Tashkilot loginini kiriting" style={{ width: '100%', height: '46px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '15px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }} />
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Tashkilot Paroli <span style={{color:'red'}}>*</span></label>
              <input type="password" required value={joinData.org_password} onChange={(e) => setJoinData({...joinData, org_password: e.target.value})} placeholder="••••••••" style={{ width: '100%', height: '46px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '15px', outline: 'none', backgroundColor: '#f8fafc', boxSizing: 'border-box' }} />
            </div>

            <button type="submit" disabled={loading} style={{ width: '100%', height: '46px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Tekshirilmoqda...' : 'Tashkilotga kirish'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
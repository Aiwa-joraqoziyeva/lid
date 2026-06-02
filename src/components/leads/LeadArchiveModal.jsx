import React, { useState, useEffect } from "react";
import { leadsApi } from '../../mock/db.js';
import { toastConfirm } from '../../utils/toastConfirm.jsx';

function LeadArchiveModal({ isOpen, onClose, archivedLeads, setArchivedLeads, onRestore }) {
  const [reasons, setReasons] = useState([]);
  const [newReason, setNewReason] = useState("");
  const [isManaging, setIsManaging] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (isOpen) {
      leadsApi.getArchiveReasons().then(setReasons).catch(() => setReasons([]));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddReason = async () => {
    if (!newReason.trim()) return;
    const r = await leadsApi.createArchiveReason(newReason.trim());
    setReasons(prev => [...prev, r]);
    setNewReason("");
  };

  const handleDeleteReason = async (id) => {
    await leadsApi.deleteArchiveReason(id);
    setReasons(prev => prev.filter(r => r.id !== id));
  };

  const handleHardDelete = async (id) => {
    if (await toastConfirm("Bu lidni butunlay o'chirib yuborasizmi? (Qayta tiklab bo'lmaydi)")) {
      try {
        await leadsApi.hardDeleteArchivedLead(id);
      } catch(e) { /* allaqachon o'chirilgan bo'lishi mumkin */ }
      setArchivedLeads(prev => prev.filter(l => l.id !== id));
    }
  };

  const filtered = archivedLeads.filter(l =>
    !search || (l.title || "").toLowerCase().includes(search.toLowerCase()) || (l.phone || "").includes(search)
  );

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ background: "rgba(0,0,0,0.5)", zIndex: 1060 }}
    >
      <div
        className="bg-white rounded-3 shadow-lg d-flex flex-column"
        style={{ width: '900px', maxWidth: '95vw', height: '85vh', animation: 'fadeIn 0.2s' }}
      >
        {/* HEADER */}
        <div
          className="d-flex justify-content-between align-items-center px-4 py-3 rounded-top"
          style={{ background: '#fff', color: '#ff6b26', flexShrink: 0 }} 
        > 
          <h5 className="m-0 fw-bold d-flex align-items-center gap-2">
            <i className="fa-solid fa-box-archive"></i>
             <main style={{color: "#ff6b2b"}}>  Lidlar </main> Arxivi
            {archivedLeads.length > 0 && (
              <span className="badge" style={{ background: 'rgba(255,255,255,0.25)', fontSize: '13px' }}>
                {archivedLeads.length}
              </span>
            )}
          </h5>
          <button
            className="btn btn-sm d-flex align-items-center justify-content-center"
            style={{ background: '#ff6b26', color: '#fff', border: 'none', width: 32, height: 32, borderRadius: 8 }}
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* TOOLBAR */}
        <div className="px-4 py-3 border-bottom d-flex flex-wrap gap-2 align-items-center" style={{ flexShrink: 0 }}>
          <div className="d-flex align-items-center border rounded-2 px-2" style={{ height: 36, flex: '1 1 200px', maxWidth: 280 }}>
            <i className="fa-solid fa-magnifying-glass text-muted me-2" style={{ fontSize: 13 }}></i>
            <input
              type="text"
              className="border-0 outline-none w-100"
              style={{ fontSize: 13, outline: 'none', color: '#374151' }}
              placeholder="Ism orqali qidirish..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="ms-auto">
            <button
              className="btn btn-sm fw-medium d-flex align-items-center gap-2"
              style={
                isManaging
                  ? { background: '#ff6b2b', color: '#fff', border: 'none', borderRadius: 7 }
                  : { background: '#fff', color: '#ff6b2b', border: '1.5px solid #ff6b2b', borderRadius: 7 }
              }
              onClick={() => setIsManaging(!isManaging)}
            >
              <i className="fa-solid fa-list-check"></i>
              Sabablarni boshqarish
            </button>
          </div>
        </div>

        {/* SABABLAR PANELI */}
        {isManaging && (
          <div className="px-4 py-3 border-bottom" style={{ background: '#fff9f6', flexShrink: 0 }}>
            <p className="mb-2 fw-semibold text-dark" style={{ fontSize: 13 }}>
              Arxivlash sabablari
            </p>
            <div className="d-flex flex-wrap gap-2 mb-3">
              {reasons.map(r => (
                <span
                  key={r.id}
                  className="d-flex align-items-center gap-1 px-2 py-1 rounded-2 border"
                  style={{ fontSize: 13, background: '#fff', borderColor: '#ffd5c2', color: '#374151' }}
                >
                  {r.text}
                  <button
                    className="btn btn-sm p-0 ms-1 d-flex align-items-center"
                    style={{ background: 'none', border: 'none', color: '#ff6b2b', fontSize: 13, cursor: 'pointer', lineHeight: 1 }}
                    onClick={() => handleDeleteReason(r.id)}
                    title="O'chirish"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </span>
              ))}
              {reasons.length === 0 && (
                <span className="text-muted" style={{ fontSize: 13 }}>Hali sabablar yo'q</span>
              )}
            </div>

            <div className="d-flex gap-2" style={{ maxWidth: 380 }}>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Yangi sabab kiriting..."
                value={newReason}
                onChange={e => setNewReason(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddReason()}
                style={{ borderColor: '#e5e7eb', fontSize: 13 }}
              />
              <button
                className="btn btn-sm fw-medium"
                style={{ background: '#ff6b2b', color: '#fff', border: 'none', borderRadius: 7, whiteSpace: 'nowrap' }}
                onClick={handleAddReason}
              >
                <i className="fa-solid fa-plus me-1"></i> Qo'shish
              </button>
            </div>
          </div>
        )}

        {/* JADVAL */}
        <div className="flex-grow-1 overflow-auto">
          <table className="table table-hover align-middle mb-0">
            <thead style={{ background: '#f9fafb', position: 'sticky', top: 0, zIndex: 1 }}>
              <tr>
                <th className="ps-4 text-muted fw-medium" style={{ fontSize: 12 }}>Ism va Telefon</th>
                <th className="text-muted fw-medium" style={{ fontSize: 12 }}>O'chirilgan sana</th>
                <th className="text-muted fw-medium" style={{ fontSize: 12 }}>Sabab</th>
                <th className="text-muted fw-medium" style={{ fontSize: 12 }}>Xodim</th>
                <th className="text-end pe-4 text-muted fw-medium" style={{ fontSize: 12 }}>Harakatlar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.id}>
                  <td className="ps-4">
                    <div className="fw-semibold text-dark" style={{ fontSize: 13 }}>{lead.title || lead.full_name}</div>
                    <div className="text-muted" style={{ fontSize: 12 }}>{lead.phone}</div>
                  </td>
                  <td className="text-muted" style={{ fontSize: 12 }}>{lead.archiveDate || "Noma'lum"}</td>
                  <td>
                    <span
                      className="px-2 py-1 rounded-2"
                      style={{ fontSize: 12, background: '#fff4f0', color: '#ff6b2b', border: '1px solid #ffd5c2' }}
                    >
                      {lead.archiveReason || "Sabab ko'rsatilmagan"}
                    </span>
                  </td>
                  <td className="text-muted" style={{ fontSize: 12 }}>{lead.archivedBy || "Tizim"}</td>
                  <td className="text-end pe-4">
                    <button
                      className="btn btn-sm border me-2"
                      style={{ fontSize: 12, color: '#10b981', borderColor: '#d1fae5', background: '#f0fdf4' }}
                      title="Tiklash"
                      onClick={() => onRestore(lead)}
                    >
                      <i className="fa-solid fa-rotate-left"></i>
                    </button>
                    <button
                      className="btn btn-sm border"
                      style={{ fontSize: 12, color: '#ef4444', borderColor: '#fee2e2', background: '#fef2f2' }}
                      title="Butunlay o'chirish"
                      onClick={() => handleHardDelete(lead.id)}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    <i className="fa-solid fa-box-archive fs-2 mb-2 d-block opacity-30"></i>
                    {search ? "Qidiruv natijasi topilmadi" : "Arxiv bo'sh"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LeadArchiveModal;

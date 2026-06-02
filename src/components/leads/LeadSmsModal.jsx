import React, { useState } from "react";
import toast from "react-hot-toast";

function LeadSmsModal({ lead, onClose }) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const templates = [
    "Assalomu alaykum! Sizni o'quvchilar qatoriga taklif qilamiz.",
    "Kurslarimiz haqida batafsil ma'lumot olish uchun bog'laning.",
    "Siz so'ragan kurs bo'yicha yangi guruh ochildi. Xurmatli " + (lead?.title || ""),
  ];

  const handleSend = async () => {
    if (!message.trim()) { toast.error("Xabar matni bo'sh!"); return; }
    setSending(true);
    await new Promise(r => setTimeout(r, 800));
    setSending(false);
    toast.success("SMS muvaffaqiyatli yuborildi!");
    onClose();
  };

  if (!lead) return null;

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ background: "rgba(0,0,0,0.5)", zIndex: 1200 }} onClick={onClose}>
      <div className="bg-white rounded-3 shadow-lg" style={{ width: '480px', animation: 'smsFade 0.2s' }}
        onClick={e => e.stopPropagation()}>
        <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
          <h6 className="m-0 fw-bold"><i className="fa-regular fa-comment-dots text-success me-2"></i>SMS yuborish</h6>
          <button className="btn btn-sm btn-light border-0" onClick={onClose}><i className="fa-solid fa-xmark"></i></button>
        </div>
        <div className="p-3">
          <div className="mb-3 p-2 rounded" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <div className="d-flex align-items-center gap-2">
              <i className="fa-regular fa-user text-muted"></i>
              <span className="fw-medium">{lead.title}</span>
              <span className="text-muted">·</span>
              <span className="text-muted">{lead.phone}</span>
            </div>
          </div>

          <label className="form-label small fw-medium text-muted mb-1">Tezkor shablonlar</label>
          <div className="d-flex flex-column gap-1 mb-3">
            {templates.map((t, i) => (
              <button key={i} className="btn btn-sm btn-outline-secondary text-start text-truncate"
                style={{ fontSize: '12px' }} onClick={() => setMessage(t)}>{t}</button>
            ))}
          </div>

          <label className="form-label small fw-medium text-muted mb-1">Xabar matni</label>
          <textarea className="form-control mb-1" rows="4" placeholder="Xabar yozing..."
            value={message} onChange={e => setMessage(e.target.value)} style={{ fontSize: '14px' }} />
          <div className="text-end text-muted" style={{ fontSize: '11px' }}>{message.length} belgi</div>

          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-light border flex-fill" onClick={onClose}>Bekor qilish</button>
            <button className="btn btn-success flex-fill" onClick={handleSend} disabled={sending}>
              {sending ? <span className="spinner-border spinner-border-sm me-2" /> : <i className="fa-solid fa-paper-plane me-2"></i>}
              Yuborish
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes smsFade{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

export default LeadSmsModal;

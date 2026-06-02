import React, { useState } from "react";
import toast from "react-hot-toast";

function SectionSmsModal({ section, leads, onClose }) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const templates = [
    "Assalomu alaykum! Yangi darslar boshlanishi haqida xabardor qilamiz.",
    "Hurmatli o'quvchi, kurs jadvali o'zgardi. Batafsil ma'lumot uchun bog'laning.",
    "Siz ro'yxatdan o'tgan kursimiz tez orada boshlanadi. Tayyorlaning!",
  ];

  const handleSend = async () => {
    if (!message.trim()) { toast.error("Xabar matni bo'sh!"); return; }
    setSending(true);
    await new Promise(r => setTimeout(r, 1000));
    setSending(false);
    toast.success(`${leads.length} ta lidga SMS muvaffaqiyatli yuborildi!`);
    onClose();
  };

  if (!section) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ background: "rgba(0,0,0,0.5)", zIndex: 1200 }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3 shadow-lg"
        style={{ width: '520px', maxWidth: '96vw', animation: 'smsFade 0.2s' }}
        onClick={e => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
          <h6 className="m-0 fw-bold">
            <i className="fa-regular fa-comment-dots text-success me-2"></i>
            Bo'limga ommaviy SMS yuborish
          </h6>
          <button className="btn btn-sm btn-light border-0" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="p-3">
          {/* SECTION INFO */}
          <div className="mb-3 p-2 rounded d-flex align-items-center gap-2" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
              style={{ width: 36, height: 36, background: '#ff6b2b', fontSize: 14, flexShrink: 0 }}>
              {(section.title || '?')[0].toUpperCase()}
            </div>
            <div>
              <div className="fw-semibold">{section.title}</div>
              <div className="text-muted" style={{ fontSize: 12 }}>
                {leads.length} ta lid · Hammasiga SMS yuboriladi
              </div>
            </div>
          </div>

          {/* LEADS LIST */}
          {leads.length > 0 ? (
            <div className="mb-3 rounded" style={{ border: '1px solid #e2e8f0', maxHeight: 140, overflowY: 'auto' }}>
              {leads.map((lead, i) => (
                <div key={lead.id} className="d-flex align-items-center gap-2 px-2 py-1"
                  style={{ borderBottom: i < leads.length - 1 ? '1px solid #f1f5f9' : 'none', fontSize: 13 }}>
                  <i className="fa-regular fa-user text-muted"></i>
                  <span className="fw-medium">{lead.title || lead.full_name}</span>
                  <span className="text-muted ms-auto">{lead.phone}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted mb-3 py-2" style={{ fontSize: 13 }}>
              Bu bo'limda hali lidlar yo'q
            </div>
          )}

          {/* TEMPLATES */}
          <label className="form-label small fw-medium text-muted mb-1">Tezkor shablonlar</label>
          <div className="d-flex flex-column gap-1 mb-3">
            {templates.map((t, i) => (
              <button key={i} className="btn btn-sm btn-outline-secondary text-start text-truncate"
                style={{ fontSize: '12px' }} onClick={() => setMessage(t)}>{t}</button>
            ))}
          </div>

          {/* MESSAGE */}
          <label className="form-label small fw-medium text-muted mb-1">Xabar matni</label>
          <textarea
            className="form-control mb-1"
            rows="4"
            placeholder="Xabar yozing..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            style={{ fontSize: '14px' }}
          />
          <div className="text-end text-muted" style={{ fontSize: '11px' }}>{message.length} belgi</div>

          {/* BUTTONS */}
          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-light border flex-fill" onClick={onClose}>Bekor qilish</button>
            <button
              className="btn btn-success flex-fill"
              onClick={handleSend}
              disabled={sending || leads.length === 0}
            >
              {sending
                ? <span className="spinner-border spinner-border-sm me-2" />
                : <i className="fa-solid fa-paper-plane me-2"></i>}
              {leads.length} ta lidga yuborish
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes smsFade{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

export default SectionSmsModal;

import React, { useState } from "react";

function LeadCard({ card, onDragStart, onDelete, onEdit, onSms, sources = [] }) {
  const [showInfo, setShowInfo] = useState(false);

  const getInitials = (name) => {
    if (!name) return "L";
    const parts = name.trim().split(" ");
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  };

  const getSourceName = () => {
    if (!card.source) return null;
    const found = sources.find(s => String(s.id) === String(card.source));
    return found ? found.name : null;
  };

  const sourceIcons = {
    'Instagram': { icon: 'fa-brands fa-instagram', color: '#e1306c' },
    'Telefon': { icon: 'fa-solid fa-phone', color: '#10b981' },
    "Do'st orqali": { icon: 'fa-solid fa-user-group', color: '#6366f1' },
    'Sayt': { icon: 'fa-solid fa-globe', color: '#f59e0b' },
  };

  const sourceName = getSourceName();
  const sourceStyle = sourceName ? (sourceIcons[sourceName] || { icon: 'fa-solid fa-tag', color: '#94a3b8' }) : null;

  const avatarColors = ['#f59e0b'];
  const colorIdx = (card.title || '').charCodeAt(0) % avatarColors.length;
  const avatarBg = avatarColors[colorIdx];

  return (
    <> 
      <div
        className="card mb-1 shadow-sm position-relative border-0"
        draggable
        onDragStart={onDragStart}
        onDoubleClick={() => onEdit(card)}
        style={{ cursor: "grab", backgroundColor: '#fff', borderRadius: '10px', transition: 'box-shadow 0.2s' }}
        onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.12)'}
        onMouseLeave={e => e.currentTarget.style.boxShadow = ''}
      >
        <div className="card-body px-2 d-flex gap-2 align-items-center" style={{ paddingTop: '5px', paddingBottom: '5px' }}>
          <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
            style={{ width: '30px', height: '30px', backgroundColor: avatarBg, fontSize: '11px', flexShrink: 0 }}>
            {getInitials(card.title)}
          </div>
          <div className="flex-grow-1 overflow-hidden">
            <div className="fw-semibold text-dark text-truncate" style={{ fontSize: '12.5px' }}>{card.title}</div>
            <div className="d-flex align-items-center gap-2">
              <span className="text-muted" style={{ fontSize: '10.5px' }}>{card.phone}</span>
              {sourceName && sourceStyle && (
                <span style={{ fontSize: '10px', color: sourceStyle.color, display: 'flex', alignItems: 'center', gap: '2px', whiteSpace: 'nowrap' }}>
                  <i className={sourceStyle.icon} style={{ fontSize: '10px' }}></i>
                  {sourceName}
                </span>
              )}
            </div>
          </div>
          <div className="d-flex align-items-center" style={{ flexShrink: 0 }}>
            <div className="d-flex align-items-center gap-1">
              <button className="btn btn-sm border-0 p-0 text-muted" style={{ fontSize: '13px', background: 'none', lineHeight: 1 }}
                title="Tafsilotlar" onClick={(e) => { e.stopPropagation(); setShowInfo(true); }}>
                <i className="fa-solid fa-circle-info"></i>
              </button>
              <div className="dropdown">
                <button className="btn btn-sm btn-light border-0 p-0 text-muted ms-1" data-bs-toggle="dropdown" data-bs-boundary="window"
                  onClick={(e) => e.stopPropagation()} style={{ lineHeight: 1 }}>
                  <i className="fa-solid fa-ellipsis"></i>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-1" style={{ fontSize: '13px', minWidth: '160px' }}>
                  <li><button className="dropdown-item py-2" onClick={(e) => { e.stopPropagation(); onEdit(card); }}>
                    <i className="fa-solid fa-pen me-2 text-primary"></i> Tahrirlash</button></li>
                  <li><button className="dropdown-item py-2" onClick={(e) => { e.stopPropagation(); onSms && onSms(card); }}>
                    <i className="fa-regular fa-comment-dots me-2 text-success"></i> SMS</button></li>
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li><button className="dropdown-item py-2 text-danger" onClick={(e) => { e.stopPropagation(); onDelete(card.id); }}>
                    <i className="fa-solid fa-box-archive me-2 text-danger"></i> O'chirish</button></li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      {showInfo && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: "rgba(0,0,0,0.45)", zIndex: 2000 }} onClick={() => setShowInfo(false)}>
          <div className="bg-white rounded-3 shadow-lg p-4" style={{ width: '360px', animation: 'lcFadeInUp 0.2s ease-out' }}
            onClick={e => e.stopPropagation()}>
            <div className="d-flex align-items-center mb-3">
              <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold me-3"
                style={{ width: '44px', height: '48px', backgroundColor: avatarBg, fontSize: '18px', flexShrink: 0 }}>
                {getInitials(card.title)}
              </div>
              <div>
                <div className="fw-bold text-dark" style={{ fontSize: '16px' }}>{card.title}</div>
                <div className="text-muted" style={{ fontSize: '13px' }}>{card.phone}</div>
              </div>
              <button className="btn btn-sm btn-light ms-auto border-0" onClick={() => setShowInfo(false)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <hr className="my-2" />
            <div className="d-flex flex-column gap-2" style={{ fontSize: '13px' }}>
              {card.comment && (
                <div className="d-flex gap-2">
                  <i className="fa-regular fa-comment-dots text-muted mt-1" style={{ width: '16px' }}></i>
                  <span className="text-muted">Izoh:</span>
                  <span className="text-dark ms-1">{card.comment}</span>
                </div>
              )}
              {card.date && (
                <div className="d-flex gap-2 align-items-center">
                  <i className="fa-regular fa-clock text-muted" style={{ width: '16px' }}></i>
                  <span className="text-muted">Sana:</span>
                  <span className="text-dark ms-1">{card.date}</span>
                </div>
              )}
              <div className="d-flex gap-2 align-items-center">
                <i className="fa-solid fa-phone text-muted" style={{ width: '16px' }}></i>
                <a href={"tel:"+card.phone} className="text-decoration-none">{card.phone}</a>
              </div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-sm btn-outline-primary flex-fill" onClick={() => { setShowInfo(false); onEdit(card); }}>
                <i className="fa-solid fa-pen me-1"></i> Tahrirlash</button>
              <button className="btn btn-sm btn-outline-success flex-fill" onClick={() => { setShowInfo(false); onSms && onSms(card); }}>
                <i className="fa-regular fa-comment-dots me-1"></i> SMS</button>
              <button className="btn btn-sm btn-outline-danger" onClick={() => { setShowInfo(false); onDelete(card.id); }}>
                <i className="fa-solid fa-box-archive"></i></button>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes lcFadeInUp{from{opacity:0;transform:translateY(10px) scale(0.97)}to{opacity:1;transform:translateY(0) scale(1)}}`}</style>
    </>
  );
}

export default LeadCard;

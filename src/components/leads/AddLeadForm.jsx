import React, { useState } from "react";
import toast from 'react-hot-toast';
import "./styles/addLeadModal.css"

function AddLeadForm({
  onSave,
  onCancel,
  sources,
  sections,
  currentSectionId,
  onOpenSourceManager,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    source: "",
    sectionId: currentSectionId || (sections.length > 0 ? sections[0].id : ""),
    comment: "",
  });

  const handlePhoneChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const truncatedValue = rawValue.slice(0, 9);

    let formattedValue = truncatedValue;
    if (truncatedValue.length > 2) {
      formattedValue = `${truncatedValue.slice(0, 2)} ${truncatedValue.slice(2)}`;
    }
    if (truncatedValue.length > 5) {
      formattedValue = `${formattedValue.slice(0, 6)} ${truncatedValue.slice(5)}`;
    }
    if (truncatedValue.length > 7) {
      formattedValue = `${formattedValue.slice(0, 9)} ${truncatedValue.slice(7)}`;
    }

    setForm({ ...form, phone: truncatedValue, displayPhone: formattedValue });
  };

  const handleSubmit = () => {
    if (!form.name.trim() || form.phone.length !== 9) {
      toast.error("Iltimos, Ism va Telefon raqamini (9 ta raqam) to'liq kiriting!");
      return;
    }

    if (!form.source) {
      toast.error("Iltimos, manbani tanlang!");
      return;
    }

    if (!form.sectionId) {
      toast.error("Iltimos, bo'limni (naborni) tanlang!");
      return;
    }

    const p = form.phone;
    const formattedBackendPhone = `998-${p.slice(0, 2)}-${p.slice(2, 5)}-${p.slice(5, 7)}-${p.slice(7, 9)}`;

    onSave({
      name: form.name.trim(),
      phone: formattedBackendPhone,
      source: form.source,
      sectionId: form.sectionId,
      comment: form.comment.trim(),
    });
  };

  const isNameEmpty = form.name.trim() === "";
  const isPhoneIncomplete = form.phone.length !== 9;
  const isSourceMissing = !form.source;
  const isSectionMissing = !form.sectionId;
  const isFormValid = !isNameEmpty && !isPhoneIncomplete && !isSourceMissing && !isSectionMissing;

  return (
    <div
      className="card border-0 shadow-lg p-0 overflow-hidden"
      style={{
        animation: "fadeIn 0.3s ease-out",
        borderRadius: "14px",
        background: "linear-gradient(135deg, #ffffff 0%, #f8f9fc 100%)",
      }}
    >

      <div className="form-header">
        <i className="fa-solid fa-user-plus"></i>
        Yangi lid qo'shish
      </div>

      <div className="form-body">
        {/* ISM */}
        <div className="form-group">
          <label className="form-label">
            Ism va Familiya
            <span className="required">*</span>
          </label>
          <div className="input-wrapper">
            <input
              type="text"
              className={`form-control-modern ${
                isNameEmpty ? "error" : form.name.trim() ? "success" : ""
              }`}
              placeholder="To'liq ism va familiyangizni kiriting"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {form.name.trim() && (
              <span className="input-icon">
                <i className="fa-solid fa-check"></i>
              </span>
            )}
          </div>
        </div>

        {/* TELEFON */}
        <div className="form-group">
          <label className="form-label">
            Telefon Raqami
            <span className="required">*</span>
          </label>
          <div
            className={`phone-input-group ${
              isPhoneIncomplete
                ? "error"
                : form.phone.length === 9
                  ? "success"
                  : ""
            }`}
          >
            <div className="phone-prefix">
              <span>🇺🇿</span>
              <span>+998</span>
            </div>
            <input
              type="text"
              placeholder="90 123 45 67"
              value={form.displayPhone || form.phone}
              onChange={handlePhoneChange}
              className="phone-input-field"
            />
            {form.phone.length === 9 && (
              <span
                style={{
                  paddingRight: "14px",
                  color: "#10b981",
                  fontSize: "16px",
                }}
              >
                <i className="fa-solid fa-check"></i>
              </span>
            )}
          </div>
        </div>

        {/* QAYERDAN VA + TUGMASI */}
        <div className="form-group">
          <label className="form-label">
            Manba
            <span className="required">*</span>
          </label>
          <div className="select-group">
            <div className="select-wrapper">
              <select
                className="select-modern"
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
              >
                <option value="">Manba'ni tanlang</option>
                {sources?.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="btn-add"
              onClick={onOpenSourceManager}
              title="Yangi manba qo'shish"
            >
              <i className="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>

        {/* BO'LIM */}
        <div className="form-group">
          <label className="form-label">
            Bo'lim
            <span className="required">*</span>
          </label>
          <select
            className="select-modern"
            value={form.sectionId}
            onChange={(e) => setForm({ ...form, sectionId: e.target.value ? (isNaN(e.target.value) ? e.target.value : +e.target.value) : '' })}
          >
            <option value="">Bo'limni tanlang</option>
            {sections?.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* IZOH */}
        <div className="form-group">
          <label className="form-label">Qo'shimcha Izoh</label>
          <input
            type="text"
            className="form-control-modern"
            placeholder="Qo'shimcha ma'lumot kiriting (ixtiyoriy)..."
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
          />
        </div>

        {/* TUGMALAR */}
        <div className="form-actions">
          <button style={{}}
            className="btn-submit"
            onClick={handleSubmit}
            disabled={!isFormValid}
          >
            <i className="fa-solid fa-paper-plane"></i>
            Yuborish
          </button>

          <button
            className="btn btn-x"
            onClick={onCancel}
            title="Bekor qilish"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddLeadForm;

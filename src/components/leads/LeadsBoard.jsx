import React, { useState, useEffect } from "react";
import toast from 'react-hot-toast';
import { toastConfirm } from '../../utils/toastConfirm.jsx';
import * as XLSX from 'xlsx';
import TopFilters from "./TopFilters";
import BoardColumn from "./BoardColumn";
import ColumnSettings from "./ColumnSettings";
import SourceManagerModal from "./SourceManagerModal";
import LeadArchiveModal from "./LeadArchiveModal";
import LeadFormBuilderModal from "./LeadFormBuilderModal";
import CreateNaborModal from "./CreateNaborModal";
import EditLeadDrawer from '/src/components/leads/EditLeadDrawer';
import LeadSmsModal from "./LeadSmsModal";
import SectionSmsModal from "./SectionSmsModal";
import { leadsApi } from '../../mock/db.js';

function LeadsBoard() {
  const [columns, setColumns] = useState([]);
  const [sections, setSections] = useState([]);
  const [leads, setLeads] = useState([]);
  const [sources, setSources] = useState([]);
  const [archivedLeads, setArchivedLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({ search: "", section: "", course: "", tag: "", source: "", employee: "", startDate: "", endDate: "" });
  const [dragItem, setDragItem] = useState(null);
  const [editCard, setEditCard] = useState(null);
  const [smsCard, setSmsCard] = useState(null);
  const [smsSectionData, setSmsSectionData] = useState(null);
  const [addingLeadColumnId, setAddingLeadColumnId] = useState(null);
  
  const [showSettings, setShowSettings] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [showSourceManager, setShowSourceManager] = useState(false);
  const [showFormBuilder, setShowFormBuilder] = useState(false);
  const [showNaborModal, setShowNaborModal] = useState(false);

  const [leadToArchive, setLeadToArchive] = useState(null);
  const [archiveReason, setArchiveReason] = useState("");
  const [archiveReasonsList, setArchiveReasonsList] = useState([]);

  // === MA'LUMOTLARNI YUKLASH ===
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [colsData, leadsData, srcsData, secsData, archivedData] = await Promise.all([
          leadsApi.getColumns(),
          leadsApi.getLeads(),
          leadsApi.getSources(),
          leadsApi.getSections(),
          leadsApi.getArchivedLeads(),
        ]);

        const rawColumns = colsData?.results || colsData || [];
        const fetchedColumns = rawColumns
          .map(col => ({ ...col, title: col.title || col.name }))
          .sort((a, b) => (a.position || 0) - (b.position || 0));
        setColumns(fetchedColumns);
        setSources(srcsData?.results || srcsData || []);

        // Naborlarni yuklash
        const rawSections = secsData?.results || secsData || [];
        const fetchedSections = rawSections.map(sec => ({
          ...sec,
          title: sec.title || sec.name,
          columnId: sec.columnId || sec.pipeline || sec.pipeline_id,
        }));
        setSections(fetchedSections);

        // Lidlarni yuklash
        const rawLeads = leadsData?.results || leadsData || [];
        const safeLeads = rawLeads.map(lead => ({
          ...lead,
          title: lead.full_name || lead.title || lead.name,
          phone: lead.phone_number || lead.phone,
          sectionId: lead.section || lead.section_id || lead.sectionId,
          columnId: lead.pipline || lead.pipeline || lead.columnId,
        }));
        setLeads(safeLeads);

        // Arxivlangan lidlarni yuklash
        setArchivedLeads(archivedData || []);

      } catch (error) {
        console.error("Ma'lumotlarni yuklashda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  /* ===== SECTION (NABOR) HARAKATLARI ===== */
  const handleAddSection = async (columnId, title) => {
    try {
      const newSec = await leadsApi.createSection({ name: title, title, columnId });
      const mapped = { ...newSec, title: newSec.title || newSec.name, columnId: newSec.columnId || newSec.pipeline || columnId };
      setSections(prev => [...prev, mapped]);
    } catch(e) {
      console.error(e);
    }
  };

  const handleEditSection = async (id, newTitle) => {
    // Avval UI ni yangilaymiz
    setSections(prev => prev.map(s => s.id === id ? { ...s, title: newTitle, name: newTitle } : s));
    // Keyin bazani yangilaymiz
    try {
      await leadsApi.updateSection(id, { title: newTitle, name: newTitle });
    } catch(e) {
      console.error("Nabor nomini yangilashda xatolik:", e);
    }
  };

  const handleDeleteSection = async (id) => {
    const hasLeads = leads.some(l => l.sectionId === id || l.sectionId?.toString() === id?.toString());
    if (hasLeads) {
      toast.error("Avval bu bo'limdagi lidlarni boshqa joyga ko'chiring!");
      return;
    }
    if (await toastConfirm("Bu bo'limni butunlay o'chirasizmi?")) {
      setSections(prev => prev.filter(s => s.id !== id));
      try {
        await leadsApi.deleteSection(id);
      } catch(e) { console.error(e); }
    }
  };

  const handleSmsSection = (section) => {
    const sectionLeads = leads.filter(l => l.sectionId === section.id || l.sectionId?.toString() === section.id?.toString());
    setSmsSectionData({ section, leads: sectionLeads });
  };

  /* ===== DRAG & DROP ===== */
  const handleDragStart = (...args) => {
    const card = args.find(arg => arg && typeof arg === 'object' && arg.id && !arg.preventDefault);
    const fromSectionId = args.find(arg => typeof arg === 'string' || typeof arg === 'number');
    if (card && fromSectionId !== undefined) {
      setDragItem({ card, fromSectionId });
    }
  };

  const handleDropCard = async (arg1, arg2) => {
    if (arg1 && typeof arg1.preventDefault === 'function') arg1.preventDefault();
    const toSectionId = arg2 !== undefined ? arg2 : arg1;
    if (!dragItem || toSectionId === undefined || toSectionId === null) return;

    const cardId = dragItem.card.id;
    const fromSectionId = dragItem.fromSectionId;
    if (String(fromSectionId) === String(toSectionId)) { setDragItem(null); return; }

    const targetSection = sections.find(s => String(s.id) === String(toSectionId));
    if (!targetSection) return;

    setLeads(prev => prev.map(l => String(l.id) === String(cardId) ? { ...l, sectionId: toSectionId, columnId: targetSection.columnId } : l));
    try {
      await leadsApi.updateLead(cardId, { pipline: targetSection.columnId, section: toSectionId, sectionId: toSectionId, columnId: targetSection.columnId });
    } catch (error) {
      console.error("Lidni ko'chirishda xatolik:", error);
      toast.error("Xatolik! Lid bazada ko'chmadi.");
    }
    setDragItem(null);
  };

  /* ===== LID QO'SHISH ===== */
  const handleAddLead = async (leadData, columnId) => {
    try {
      // sectionId ni number ga convert qilamiz (agar string bo'lsa)
      const sectionId = leadData.sectionId ? (isNaN(leadData.sectionId) ? leadData.sectionId : +leadData.sectionId) : null;
      const payload = {
        full_name: leadData.name,
        phone_number: leadData.phone,
        source: leadData.source || null,
        pipline: columnId,
        columnId: columnId,
        section: sectionId,
        sectionId: sectionId,
        comment: leadData.comment,
      };
      const createdLead = await leadsApi.createLead(payload);
      setLeads(prev => [...prev, {
        ...createdLead,
        title: createdLead.full_name || leadData.name,
        phone: createdLead.phone_number || leadData.phone,
        sectionId: sectionId,
        columnId: columnId,
      }]);
      setAddingLeadColumnId(null);
    } catch (error) {
      console.error("Lidni saqlashda xatolik:", error);
      toast.error("Xatolik! Lid bazaga saqlanmadi.");
    }
  };

  /* ===== LID ARXIVLASH ===== */
  const handleArchiveLead = (id) => {
    const lead = leads.find(l => l.id === id);
    setLeadToArchive(lead);
    setArchiveReason("");
    leadsApi.getArchiveReasons().then(setArchiveReasonsList).catch(() => setArchiveReasonsList([]));
  };

  const confirmArchive = async () => {
    if (!leadToArchive || !archiveReason.trim()) return;
    const archivedLead = {
      ...leadToArchive,
      archiveDate: new Date().toLocaleString('uz-UZ'),
      archiveReason,
      archivedBy: "Joriy Xodim"
    };
    setArchivedLeads(prev => [archivedLead, ...prev]);
    setLeads(prev => prev.filter(c => c.id !== leadToArchive.id));
    try {
      // db.js deleteLead avto arxivlaydi
      await leadsApi.deleteLead(leadToArchive.id);
    } catch (error) {
      console.error("Arxivlashda xatolik:", error);
    }
    setLeadToArchive(null);
  };

  /* ===== ARXIVDAN TIKLASH ===== */
  const handleRestoreLead = async (lead) => {
    try {
      // db.js restoreLead: arxivdan olib, leads ga qaytaradi
      const restored = await leadsApi.restoreLead(lead.id);
      if (restored) {
        // Birinchi ustun va nabor topamiz yoki asl joyini ishlatamiz
        const targetColId = lead.columnId || (columns[0] && columns[0].id);
        const targetSecId = lead.sectionId || (sections.find(s => String(s.columnId) === String(targetColId)) || sections[0] || {}).id;
        setLeads(prev => [...prev, {
          ...restored,
          title: restored.full_name || restored.title || lead.title,
          phone: restored.phone_number || restored.phone || lead.phone,
          sectionId: targetSecId || restored.sectionId,
          columnId: targetColId || restored.columnId,
          source: restored.source || lead.source,
        }]);
        setArchivedLeads(prev => prev.filter(l => l.id !== lead.id));
        toast.success("Lid muvaffaqiyatli tiklandi!");
      } else {
        // restoreLead null qaytarsa (id moslamagan bo'lsa) yangi lead sifatida qo'shamiz
        const targetCol = columns[0];
        const targetSec = sections.find(s => String(s.columnId) === String(targetCol && targetCol.id)) || sections[0];
        if (!targetSec) { toast.error("Avval kamida 1 ta nabor yarating!"); return; }
        const payload = {
          full_name: lead.title || lead.full_name || lead.name,
          phone_number: lead.phone,
          pipline: targetCol.id,
          columnId: targetCol.id,
          section: targetSec.id,
          sectionId: targetSec.id,
          source: lead.source,
        };
        const newLead = await leadsApi.createLead(payload);
        setLeads(prev => [...prev, {
          ...newLead,
          title: newLead.full_name || payload.full_name,
          phone: newLead.phone_number || lead.phone,
          sectionId: targetSec.id,
          columnId: targetCol.id,
        }]);
        setArchivedLeads(prev => prev.filter(l => l.id !== lead.id));
        toast.success("Lid muvaffaqiyatli tiklandi!");
      }
    } catch (error) {
      console.error("Tiklashda xatolik:", error);
      toast.error("Tiklashda xatolik yuz berdi.");
    }
  };

  /* ===== FILTR ===== */
  const filteredLeads = leads.filter(lead => {
    if (filters.search && !String(lead.title || '').toLowerCase().includes(filters.search.toLowerCase()) && !String(lead.phone || '').includes(filters.search)) return false;
    if (filters.section && String(lead.sectionId) !== String(filters.section)) return false;
    if (filters.source && String(lead.source) !== String(filters.source)) return false;
    return true;
  });

  // === EXCEL IMPORT ===
  const handleExcelImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const data = new Uint8Array(evt.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];
          const rows = XLSX.utils.sheet_to_json(sheet);
          if (rows.length === 0) { toast.error("Excel fayl bo'sh yoki noto'g'ri format!"); return; }
          // Har bir qatorni lead sifatida qo'shamiz
          const newLeads = rows.map((row, idx) => ({
            id: Date.now() + idx,
            title: row['Ism Familiya'] || row['ism'] || row['name'] || row['full_name'] || '',
            full_name: row['Ism Familiya'] || row['ism'] || row['name'] || row['full_name'] || '',
            phone: String(row['Telefon'] || row['phone'] || row['tel'] || ''),
            source: null,
            sectionId: sections[0]?.id || null,
            columnId: columns[0]?.id || null,
            created_at: new Date().toISOString().slice(0, 10),
          })).filter(l => l.title || l.phone);
          setLeads(prev => [...prev, ...newLeads]);
          toast.success(`${newLeads.length} ta lid Excel'dan yuklandi!`);
        } catch (err) {
          console.error(err);
          toast.error("Excel faylni o'qishda xatolik!");
        }
      };
      reader.readAsArrayBuffer(file);
    } catch(e) {
      console.error(e);
      toast.error('Yuklashda xatolik yuz berdi');
    }
    // Input ni tozalaymiz
    e.target.value = '';
  };

  return (
    <div className="container-fluid lf-wrapper" style={{ height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', padding: '12px 16px' }}>

      {loading && (
        <div className="position-absolute top-50 start-50 translate-middle d-flex align-items-center gap-3 bg-white p-3 rounded shadow" style={{zIndex: 1000}}>
          <div className="spinner-border text-primary" role="status"></div>
          <span className="fw-medium text-muted">Ma'lumotlar yuklanmoqda...</span>
        </div>
      )}

      <div className="w-100" style={{ flexShrink: 0 }}>
        <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
          <h4 className="fw-bold m-0 text-dark">Lidlar Doskasi</h4>
          <div className="d-flex gap-2 align-items-stretch flex-wrap leads-header-btns">
            <button
              className="btn fw-medium d-flex align-items-center gap-2"
              style={{ border: '1.5px solid #ff6b2b', color: '#ff6b2b', background: '#fff', borderRadius: 8, fontSize: 13 }}
              onClick={() => setShowArchive(true)}
            >
              <i className="fa-solid fa-box-archive"></i> Lid Arxivi
              {archivedLeads.length > 0 && (
                <span className="badge" style={{ background: '#ff6b2b', fontSize: 11 }}>{archivedLeads.length}</span>
              )}
            </button>
            <button
              className="btn fw-medium d-flex align-items-center gap-2"
              style={{ border: '1.5px solid #e5e7eb', color: '#374151', background: '#fff', borderRadius: 8, fontSize: 13 }}
              onClick={() => setShowSettings(true)}
            >
              <i className="fa-solid fa-list-ol"></i> Ustun sozlamalari
            </button>
            <button
              className="btn fw-medium d-flex align-items-center gap-2"
              style={{ border: '1.5px solid #e5e7eb', color: '#374151', background: '#fff', borderRadius: 8, fontSize: 13 }}
              onClick={() => setShowSourceManager(true)}
            >
              <i className="fa-solid fa-share-nodes"></i> Manbalar
            </button>
            <div className="dropdown d-flex">
              <button
                className="btn px-3 d-flex align-items-center justify-content-center"
                style={{ border: '1.5px solid #e5e7eb', background: '#fff', color: '#374151', borderRadius: 8 }}
                data-bs-toggle="dropdown" aria-expanded="false"
              >
                <i className="fa-solid fa-ellipsis-vertical"></i>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-1">
                <li>
                  <label className="dropdown-item d-flex align-items-center gap-2" style={{ cursor: 'pointer' }}>
                    <i className="fa-solid fa-file-excel text-success"></i> Excel'dan yuklash
                    <input type="file" accept=".xlsx,.xls" style={{ display: 'none' }} onChange={handleExcelImport} />
                  </label>
                </li>
                <li><button className="dropdown-item d-flex align-items-center gap-2" style={{ color: '#ff6b2b' }} onClick={() => setShowFormBuilder(true)}><i className="fa-solid fa-wpforms"></i> Maxsus Lid Forma yaratish</button></li>
              </ul>
            </div>
            <button
              className="btn fw-medium d-flex align-items-center justify-content-center"
              style={{ width: '40px', padding: '0', background: '#ff6b2b', color: '#fff', border: 'none', borderRadius: 8, fontSize: 20 }}
              onClick={() => setShowNaborModal(true)}
              title=""
            >
              =
            </button>
          </div>
        </div>
        <TopFilters filters={filters} setFilters={setFilters} sections={sections} sources={sources} />
      </div>

      {/* DOSKA */}
      <div
        className="mt-2 pb-5 flex-grow-1 leads-board-grid"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.max(columns.length, 1)}, minmax(260px, 1fr))`,
          gap: "1rem",
          alignItems: "start",
          overflowX: "auto",
          overflowY: "visible",
        }}
      >
        {columns.length === 0 && !loading ? (
          <div className="w-100 d-flex flex-column align-items-center justify-content-center text-muted mt-5" style={{ gridColumn: "1 / -1" }}>
            <i className="fa-solid fa-folder-open fs-1 mb-3 text-secondary opacity-50"></i>
            <h5>Hali hech qanday ustun (Pipeline) yo'q</h5>
            <p><b>'Ustun sozlamalari'</b> tugmasi orqali yangi ustunlar qo'shing</p>
          </div>
        ) : (
          columns.map((col, index) => {
            const columnSections = sections.filter(s => String(s.columnId) === String(col.id));
            const columnLeads = filteredLeads.filter(l => String(l.columnId) === String(col.id));
            return (
              <div key={col.id} className="d-flex flex-column shadow-sm rounded">
                <BoardColumn
                  column={col}
                  sections={columnSections}
                  leads={columnLeads}
                  sources={sources}
                  isAddingLead={addingLeadColumnId === col.id}
                  onToggleAddLead={() => setAddingLeadColumnId(addingLeadColumnId === col.id ? null : col.id)}
                  showAddButton={index === 0}
                  onAddLead={handleAddLead}
                  onOpenSourceManager={() => setShowSourceManager(true)}
                  onEditSection={handleEditSection}
                  onDeleteSection={handleDeleteSection}
                  onSmsSection={handleSmsSection}
                  onDragStart={handleDragStart}
                  onDropCard={handleDropCard}
                  onEditLead={(card) => setEditCard(card)}
                  onDeleteLead={handleArchiveLead}
                  onSmsLead={(card) => setSmsCard(card)}
                />
              </div>
            );
          })
        )}
      </div>

      {/* MODALLAR */}
      {showSettings && <ColumnSettings columns={columns} setColumns={setColumns} onClose={() => setShowSettings(false)} leads={leads} />}
      <SourceManagerModal isOpen={showSourceManager} onClose={() => setShowSourceManager(false)} sources={sources} setSources={setSources} />
      <LeadArchiveModal
        isOpen={showArchive}
        onClose={() => setShowArchive(false)}
        archivedLeads={archivedLeads}
        setArchivedLeads={setArchivedLeads}
        onRestore={handleRestoreLead}
      />
      <LeadFormBuilderModal isOpen={showFormBuilder} onClose={() => setShowFormBuilder(false)} columns={columns} sources={sources} />

      {/* NABOR YARATISH MODALI */}
      <CreateNaborModal
        isOpen={showNaborModal}
        onClose={() => setShowNaborModal(false)}
        columns={columns}
        onSave={async (data) => {
          try {
            const payload = {
              name: data.name,
              title: data.name,
              columnId: data.columnId,
              pipeline: data.columnId,
            };
            const newSection = await leadsApi.createSection(payload);
            setSections(prev => [...prev, {
              ...newSection,
              title: newSection.title || newSection.name || data.name,
              columnId: newSection.columnId || newSection.pipeline || data.columnId,
            }]);
            toast.success(`"${data.name}" nabori muvaffaqiyatli qo'shildi!`);
          } catch (error) {
            console.error("Nabor yaratishda xatolik:", error);
            toast.error("Xatolik! Nabor saqlanmadi.");
          }
        }}
      />

      {/* TAHRIRLASH DRAWER */}
      <EditLeadDrawer
        open={editCard !== null}
        lead={editCard}
        columns={columns}
        sections={sections}
        onClose={() => setEditCard(null)}
        onSave={async (updatedLead) => {
          try {
            // UI ni yangilaymiz - title ni full_name ga ham saqlaymiz
            setLeads(prev => prev.map(l => l.id === updatedLead.id ? {
              ...l,
              ...updatedLead,
              full_name: updatedLead.title || updatedLead.full_name,
              title: updatedLead.title || updatedLead.full_name,
            } : l));
            setEditCard(null);
            // Bazaga yuboramiz
            await leadsApi.updateLead(updatedLead.id, {
              full_name: updatedLead.title || updatedLead.full_name,
              title: updatedLead.title || updatedLead.full_name,
              phone: updatedLead.phone,
              phone_number: updatedLead.phone,
              comment: updatedLead.comment,
              columnId: updatedLead.columnId,
            });
          } catch (error) {
            console.error("Tahrirlashda xatolik:", error);
            toast.error("Saqlashda xatolik yuz berdi!");
          }
        }}
        onTransfer={(leadId, targetColumnId, targetSectionId, branchId) => {
          if (branchId === "joriy") {
            setLeads(prev => prev.map(l => l.id === leadId ? { ...l, columnId: targetColumnId, sectionId: targetSectionId } : l));
          } else {
            setLeads(prev => prev.filter(l => l.id !== leadId));
            toast.success("Lid muvaffaqiyatli Boshqa filialga ko'chirildi!");
          }
          setEditCard(null);
        }}
        onConvertToStudent={(leadId) => {
          setLeads(prevLeads => prevLeads.filter(l => l.id !== leadId));
        }}
      />

      {/* SMS MODAL */}
      {smsCard && <LeadSmsModal lead={smsCard} onClose={() => setSmsCard(null)} />}
      {smsSectionData && (
        <SectionSmsModal
          section={smsSectionData.section}
          leads={smsSectionData.leads}
          onClose={() => setSmsSectionData(null)}
        />
      )}

      {/* ARXIVLASH MODALI */}
      {leadToArchive && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: "rgba(0,0,0,0.5)", zIndex: 1100 }}>
          <div className="bg-white p-4 rounded-3 shadow-lg" style={{ width: '420px', maxWidth: '95vw' }}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 36, height: 36, background: '#fff4f0', color: '#ff6b2b', fontSize: 16 }}>
                <i className="fa-solid fa-box-archive"></i>
              </div>
              <h5 className="m-0 fw-bold text-dark">Lidni arxivlash</h5>
            </div>
            <p className="text-muted mb-3" style={{ fontSize: '14px' }}>
              <strong className="text-dark">{leadToArchive.title || leadToArchive.full_name}</strong> arxivga o'tkazilmoqda. Sababini tanlang:
            </p>
            <select
              className="form-select mb-3"
              value={archiveReason}
              onChange={(e) => setArchiveReason(e.target.value)}
              style={{ borderColor: '#e5e7eb', fontSize: 14 }}
              autoFocus
            >
              <option value="">— Sabab tanlang —</option>
              {archiveReasonsList.map(r => (
                <option key={r.id} value={r.text}>{r.text}</option>
              ))}
              <option value="__other__">Boshqa sabab...</option>
            </select>
            {archiveReason === '__other__' && (
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Sababni kiriting..."
                onChange={(e) => setArchiveReason(e.target.value === '' ? '__other__' : e.target.value)}
                style={{ fontSize: 14, borderColor: '#e5e7eb' }}
                autoFocus
              />
            )}
            <div className="d-flex justify-content-end gap-2">
              <button className="btn btn-light border fw-medium" style={{ fontSize: 14 }} onClick={() => setLeadToArchive(null)}>Bekor qilish</button>
              <button
                className="btn fw-medium"
                style={{ background: '#ff6b2b', color: '#fff', border: 'none', fontSize: 14 }}
                onClick={confirmArchive}
                disabled={!archiveReason.trim() || archiveReason === '__other__'}
              >
                <i className="fa-solid fa-box-archive me-2"></i>Arxivlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeadsBoard;

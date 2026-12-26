import React, { useState } from "react";
import { STAGES } from "../game/map.js";

export default function RewardModal({
  type,
  config,
  collected,
  claimedVouchers,
  stageIndex,
  maxStageUnlocked,
  onSelectStage,
  onRestartGame,
  onClaimVoucher,
  onOpenSection,
  onOpenEnding,
  onClose
}) {
  const [memoryIndex, setMemoryIndex] = useState(0);

  if (!type) return null;

  let title = "";
  let subtitle = "";

  if (type === "memories") {
    title = config.memories.title;
    subtitle = config.memories.subtitle;
  } else if (type === "notes") {
    title = config.notes.title;
    subtitle = config.notes.subtitle;
  } else if (type === "vouchers") {
    title = config.vouchers.title;
    subtitle = config.vouchers.subtitle;
  } else if (type === "bag") {
    title = "Tas Kado & Peta Stage";
    subtitle = `${collected.size} dari 3 kado udah kamu temuin`;
  }

  const memItems = config.memories.items;
  const activeMem = memItems[memoryIndex % memItems.length];

  const bagRows = [
    { id: "memories", name: "📸 Album Kenangan" },
    { id: "notes", name: "💌 Pesan & Doa Kecil" },
    { id: "vouchers", name: "🎟️ Voucher Spesial LDR" }
  ];

  return (
    <div className="overlay">
      <div className="card modal-card">
        <div className="modal-header">
          <div>
            <h2 className="pixel-font">{title}</h2>
            <p className="modal-sub">{subtitle}</p>
          </div>
          <button className="close-btn" type="button" aria-label="Tutup" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {type === "memories" && (
            <>
              <div className="polaroid">
                <div className="polaroid-photo">
                  {activeMem.image ? (
                    <img src={activeMem.image} alt={activeMem.date} />
                  ) : (
                    <div className="polaroid-placeholder">
                      <div style={{ fontSize: 34, marginBottom: 6 }}>📸🤍</div>
                      <div className="pixel-font" style={{ fontSize: 11 }}>
                        SLOT FOTO KENANGAN
                      </div>
                      <div style={{ fontSize: 11.5, marginTop: 4, color: "#8c6e63" }}>
                        Tambahin foto kalian di src/config/birthdayConfig.js
                      </div>
                    </div>
                  )}
                </div>
                <div className="polaroid-date">{activeMem.date}</div>
                <p className="polaroid-caption">{activeMem.caption}</p>
              </div>
              <div className="pager">
                <button
                  type="button"
                  onClick={() => setMemoryIndex((i) => (i - 1 + memItems.length) % memItems.length)}
                >
                  ◀ Sebelum
                </button>
                <span>
                  {memoryIndex + 1} / {memItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setMemoryIndex((i) => (i + 1) % memItems.length)}
                >
                  Lanjut ▶
                </button>
              </div>
            </>
          )}

          {type === "notes" &&
            config.notes.cards.map((c, idx) => (
              <div className="note-card" key={idx}>
                <span className="note-tag">{c.tag}</span>
                <p>{c.text}</p>
              </div>
            ))}

          {type === "vouchers" &&
            config.vouchers.items.map((v) => {
              const claimed = claimedVouchers.has(v.id);
              return (
                <div className={`voucher-card ${claimed ? "claimed" : ""}`} key={v.id}>
                  <span className="voucher-badge">{v.badge}</span>
                  <div className="voucher-title">{v.title}</div>
                  <p className="voucher-desc">{v.desc}</p>
                  <div className="voucher-bottom">
                    <span className="voucher-code pixel-font">{v.code}</span>
                    <button
                      className="claim-btn pixel-font"
                      type="button"
                      onClick={() => onClaimVoucher(v.id)}
                    >
                      {claimed ? "✓ TERKLAIM" : "KLAIM"}
                    </button>
                  </div>
                </div>
              );
            })}

          {type === "bag" && (
            <>
              <div className="bag-section-label pixel-font">KADO TERKUMPUL</div>
              {bagRows.map((r) => {
                const unlocked = collected.has(r.id);
                return (
                  <div className={`bag-item ${unlocked ? "" : "locked"}`} key={r.id}>
                    <strong>{r.name}</strong>
                    {unlocked ? (
                      <button
                        className="pixel-font"
                        type="button"
                        onClick={() => onOpenSection(r.id)}
                      >
                        BUKA
                      </button>
                    ) : (
                      <span style={{ fontSize: 12 }}>Belum ketemu</span>
                    )}
                  </div>
                );
              })}

              {collected.size === 3 && (
                <div className="bag-item rose-row">
                  <strong>🌹 Hadiah Utama Taman Mawar</strong>
                  <button className="pixel-font" type="button" onClick={onOpenEnding}>
                    BUKA
                  </button>
                </div>
              )}

              <div className="bag-section-label pixel-font" style={{ marginTop: 14 }}>
                PINDAH STAGE
              </div>
              <div className="stage-list">
                {STAGES.map((st) => {
                  const unlocked = st.index <= maxStageUnlocked;
                  const active = st.index === stageIndex;
                  return (
                    <button
                      key={st.index}
                      type="button"
                      disabled={!unlocked}
                      className={`stage-chip ${active ? "active" : ""} ${!unlocked ? "locked" : ""}`}
                      onClick={() => onSelectStage(st.index)}
                    >
                      <span className="pixel-font">S{st.index + 1}</span>
                      <span>{unlocked ? st.name : "Terkunci"}</span>
                    </button>
                  );
                })}
              </div>

              <div className="menu-reset-actions">
                <button
                  type="button"
                  className="menu-action-btn"
                  onClick={() => onSelectStage(0)}
                >
                  🏠 Kembali ke Stage 1
                </button>
                <button
                  type="button"
                  className="menu-action-btn danger"
                  onClick={onRestartGame}
                >
                  🔄 Ulangi Game dari Awal
                </button>
              </div>
            </>
          )}
        </div>

        <div className="modal-footer">
          <button className="primary-btn pixel-font" type="button" onClick={onClose}>
            LANJUT JALAN
          </button>
        </div>
      </div>
    </div>
  );
}

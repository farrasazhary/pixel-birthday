import React, { useCallback, useEffect, useRef, useState } from "react";
import { BIRTHDAY_CONFIG } from "./config/birthdayConfig.js";
import {
  isMuted,
  playChime,
  playNpcTalk,
  playQuack,
  setMuted,
  startEndingMusic,
  startExploreMusic,
  stopMusic
} from "./game/audio.js";
import { getStage, STAGES } from "./game/map.js";
import AnalogJoystick from "./components/AnalogJoystick.jsx";
import GameCanvas from "./components/GameCanvas.jsx";
import GrandEnding from "./components/GrandEnding.jsx";
import IntroModal from "./components/IntroModal.jsx";
import RewardModal from "./components/RewardModal.jsx";

const STORAGE_KEY = "bebek_ultah_stages_v1";

function loadSavedState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function App() {
  const saved = useRef(loadSavedState()).current;

  const [started, setStarted] = useState(false);
  const [stageIndex, setStageIndex] = useState(() =>
    typeof saved.stageIndex === "number" ? Math.min(STAGES.length - 1, Math.max(0, saved.stageIndex)) : 0
  );
  const [maxStageUnlocked, setMaxStageUnlocked] = useState(() =>
    typeof saved.maxStageUnlocked === "number"
      ? Math.min(STAGES.length - 1, Math.max(0, saved.maxStageUnlocked))
      : 0
  );
  const [collected, setCollected] = useState(() => new Set(saved.collected || []));
  const [claimedVouchers, setClaimedVouchers] = useState(() => new Set(saved.claimedVouchers || []));
  const [endingSeen, setEndingSeen] = useState(() => !!saved.endingSeen);

  const [activeModal, setActiveModal] = useState(null);
  const [npcDialogue, setNpcDialogue] = useState(null);
  const [inEnding, setInEnding] = useState(false);
  const [nearbyTarget, setNearbyTarget] = useState(null);
  const [muted, setMutedState] = useState(false);

  const [quackSignal, setQuackSignal] = useState(0);
  const [quackText, setQuackText] = useState("");
  const [toastText, setToastText] = useState("");
  const [stageBanner, setStageBanner] = useState(null);

  const keysRef = useRef({ up: false, down: false, left: false, right: false });
  const joystickRef = useRef({ x: 0, y: 0 });
  const toastTimerRef = useRef(null);
  const quackTimerRef = useRef(null);
  const bannerTimerRef = useRef(null);

  const currentStage = getStage(stageIndex);

  // Persist progress
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stageIndex,
          maxStageUnlocked,
          collected: Array.from(collected),
          claimedVouchers: Array.from(claimedVouchers),
          endingSeen
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [stageIndex, maxStageUnlocked, collected, claimedVouchers, endingSeen]);

  const showToast = useCallback((msg, duration = 2800) => {
    setToastText(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastText(""), duration);
  }, []);

  const showStageBanner = useCallback((st) => {
    setStageBanner({ num: st.index + 1, name: st.name, sub: st.subtitle });
    clearTimeout(bannerTimerRef.current);
    bannerTimerRef.current = setTimeout(() => setStageBanner(null), 2400);
  }, []);

  const triggerQuack = useCallback(() => {
    playQuack();
    setQuackSignal((n) => n + 1);
    const lines = BIRTHDAY_CONFIG.ending.quackLines;
    setQuackText(lines[Math.floor(Math.random() * lines.length)]);
    clearTimeout(quackTimerRef.current);
    quackTimerRef.current = setTimeout(() => setQuackText(""), 2000);
  }, []);

  const goToStage = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(STAGES.length - 1, nextIdx));
      setStageIndex(clamped);
      setMaxStageUnlocked((m) => Math.max(m, clamped));
      setActiveModal(null);
      playChime();
      showStageBanner(getStage(clamped));
    },
    [showStageBanner]
  );

  const openGrandEnding = useCallback(() => {
    setActiveModal(null);
    setEndingSeen(true);
    setInEnding(true);
  }, []);

  const handleRestartFromBeginning = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    stopMusic();
    setInEnding(false);
    setActiveModal(null);
    setNpcDialogue(null);
    setStageIndex(0);
    setMaxStageUnlocked(0);
    setCollected(new Set());
    setClaimedVouchers(new Set());
    setEndingSeen(false);
    setNearbyTarget(null);
    setStarted(false);
  }, []);

  const handleInteract = useCallback(
    (target) => {
      if (!target) return;

      // NPC animal or wooden signpost dialogue!
      if (target.isNpc) {
        const info = BIRTHDAY_CONFIG.npcs?.[target.id];
        if (info) {
          playNpcTalk();
          setNpcDialogue(info);
        }
        return;
      }

      // Final stage Rose Arch -> Grand Ending!
      if (target.id === "ending") {
        openGrandEnding();
        return;
      }

      // Stage Exit Gate -> Advance to next stage!
      if (target.id === "next_stage") {
        const st = getStage(stageIndex);
        if (st.rewardSpot && !collected.has(st.rewardSpot.id)) {
          showToast(`Ambil ${st.rewardSpot.label} dulu di stage ini ya!`, 2600);
          return;
        }
        goToStage(stageIndex + 1);
        return;
      }

      // Stage Reward Spot!
      const isNew = !collected.has(target.id);
      const nextCollected = new Set(collected);
      nextCollected.add(target.id);
      setCollected(nextCollected);
      playChime();
      setActiveModal(target.id);

      if (isNew) {
        const nextUnlock = Math.min(STAGES.length - 1, stageIndex + 1);
        setMaxStageUnlocked((m) => Math.max(m, nextUnlock));
        setTimeout(() => {
          showToast("Gerbang di atas udah kebuka! Ayo lanjut ke stage berikutnya!", 3600);
        }, 700);
      }
    },
    [collected, goToStage, openGrandEnding, showToast, stageIndex]
  );

  // Keyboard support for desktop testing
  useEffect(() => {
    function onKeyDown(e) {
      if (!started || activeModal || inEnding) return;
      if (npcDialogue) {
        if (e.key === " " || e.key === "Enter" || e.key === "Escape") {
          setNpcDialogue(null);
        }
        return;
      }
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") keysRef.current.up = true;
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") keysRef.current.down = true;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keysRef.current.left = true;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keysRef.current.right = true;
      if (e.key === "q" || e.key === "Q") triggerQuack();
      if (e.key === " " || e.key === "Enter") {
        if (nearbyTarget) handleInteract(nearbyTarget);
      }
    }
    function onKeyUp(e) {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") keysRef.current.up = false;
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") keysRef.current.down = false;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keysRef.current.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keysRef.current.right = false;
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [started, activeModal, npcDialogue, inEnding, nearbyTarget, handleInteract, triggerQuack]);

  function handleToggleSound() {
    const nextMuted = !isMuted();
    setMuted(nextMuted);
    setMutedState(nextMuted);
    if (!nextMuted) {
      if (inEnding) startEndingMusic();
      else if (started) startExploreMusic();
    }
  }

  function handleClaimVoucher(id) {
    if (claimedVouchers.has(id)) return;
    const next = new Set(claimedVouchers);
    next.add(id);
    setClaimedVouchers(next);
    playChime();
    showToast("Voucher tersimpan! Screenshot & kirim ke aku ya~", 2600);
  }

  const stageRewardDone = !currentStage.rewardSpot || collected.has(currentStage.rewardSpot.id);

  let nearbyLabel = "";
  if (nearbyTarget) {
    if (nearbyTarget.isNpc) {
      nearbyLabel = `💬 ${nearbyTarget.kind === "sign" ? "Baca" : "Sapa"} ${nearbyTarget.label}`;
    } else if (nearbyTarget.id === "ending") {
      nearbyLabel = "🌹 Buka Hadiah Utama!";
    } else if (nearbyTarget.id === "next_stage") {
      nearbyLabel = stageRewardDone
        ? `✨ ${nearbyTarget.label} →`
        : `🔒 Ambil ${currentStage.rewardSpot.label} dulu`;
    } else {
      nearbyLabel = `✨ Buka ${nearbyTarget.label}`;
    }
  }

  return (
    <div id="app">
      {/* TOP HUD */}
      <header className="hud">
        <div className="hud-left">
          <span className="hud-duck-dot" aria-hidden="true" />
          <div className="hud-stage-info">
            <span className="pixel-font hud-stage-num">
              STAGE {stageIndex + 1}/{STAGES.length}
            </span>
            <span className="hud-stage-name">{currentStage.name}</span>
          </div>
        </div>
        <div className="hud-right">
          <button
            className="hud-pill"
            type="button"
            aria-label="Lihat Kado & Peta Stage"
            onClick={() => setActiveModal("bag")}
          >
            <span>🎁</span>
            <span className="pixel-font">{collected.size}/3</span>
          </button>
          <button
            className="hud-icon-btn"
            type="button"
            aria-label="Suara"
            onClick={handleToggleSound}
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </div>
      </header>

      {/* GAME STAGE (FULL SCREEN) */}
      <main className="stage-wrap">
        <GameCanvas
          stageIndex={stageIndex}
          started={started}
          paused={!!activeModal || !!npcDialogue || inEnding}
          collected={collected}
          endingSeen={endingSeen}
          keysRef={keysRef}
          joystickRef={joystickRef}
          quackSignal={quackSignal}
          onNearbyChange={setNearbyTarget}
        />

        {stageBanner && (
          <div className="stage-banner" role="status">
            <div className="pixel-font stage-banner-tag">STAGE {stageBanner.num}</div>
            <div className="stage-banner-title">{stageBanner.name}</div>
            <div className="stage-banner-sub">{stageBanner.sub}</div>
          </div>
        )}

        {quackText && (
          <div className="quack-bubble" aria-live="polite">
            {quackText}
          </div>
        )}

        {toastText && (
          <div className="toast" role="status">
            {toastText}
          </div>
        )}

        {npcDialogue && (
          <div className="dialogue-box" role="dialog" aria-label={npcDialogue.name}>
            <div className="dialogue-head">
              <span className="dialogue-speaker">
                {npcDialogue.emoji} {npcDialogue.name}
              </span>
              <button
                type="button"
                className="dialogue-close"
                onClick={() => setNpcDialogue(null)}
              >
                OK ✓
              </button>
            </div>
            <p className="dialogue-text">{npcDialogue.text}</p>
          </div>
        )}

        {/* FLOATING CONTROLS OVER FULL-SCREEN MAP */}
        {started && !activeModal && !inEnding && (
          <div className="floating-controls" aria-label="Kontrol Permainan">
            <AnalogJoystick joystickRef={joystickRef} disabled={!!npcDialogue} />

            <div className="center-slot">
              {nearbyTarget && !npcDialogue && (
                <button
                  className="nearby-pill center-open-btn"
                  type="button"
                  onClick={() => handleInteract(nearbyTarget)}
                >
                  {nearbyLabel}
                </button>
              )}
            </div>

            <button
              className="quack-fab pixel-font"
              type="button"
              onClick={() => triggerQuack()}
            >
              QUACK!
            </button>
          </div>
        )}
      </main>

      {/* INTRO MODAL */}
      {!started && (
        <IntroModal
          config={BIRTHDAY_CONFIG}
          onStart={() => {
            setStarted(true);
            playQuack();
            startExploreMusic();
            showStageBanner(currentStage);
          }}
        />
      )}

      {/* REWARD / BAG & STAGE SWITCHER MODAL */}
      <RewardModal
        type={activeModal}
        config={BIRTHDAY_CONFIG}
        collected={collected}
        claimedVouchers={claimedVouchers}
        stageIndex={stageIndex}
        maxStageUnlocked={maxStageUnlocked}
        onSelectStage={goToStage}
        onRestartGame={handleRestartFromBeginning}
        onClaimVoucher={handleClaimVoucher}
        onOpenSection={(sec) => setActiveModal(sec)}
        onOpenEnding={openGrandEnding}
        onClose={() => setActiveModal(null)}
      />

      {/* GRAND ENDING */}
      {inEnding && (
        <GrandEnding
          config={BIRTHDAY_CONFIG}
          onOpenBag={() => setActiveModal("bag")}
          onBackToGarden={() => {
            setInEnding(false);
            goToStage(0);
            startExploreMusic();
            showToast("Kembali ke Stage 1 — Itik sekarang pakai mawar!", 2800);
          }}
        />
      )}
    </div>
  );
}

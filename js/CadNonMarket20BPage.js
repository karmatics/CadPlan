class CadNonMarket20BPage {
  static VIDEO_OVERRIDE_KEY = 'cadplan_20b_video_override_v1';

  static _extractYouTubeId(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    const m = s.match(/(?:youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (m && m[1]) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(s) ? s : '';
  }

  static _injectStyles() {
      if (typeof applyCss !== 'function') return;
      const css = `
        /* Theme-Aware Documentary Tokens for #non-market-20b (Light Archival + Refined Obsidian Dark) */
        :root, body.theme-light, .theme-light {
          --d20-bg: #f6f3ec;
          --d20-spotlight-bg: radial-gradient(circle at 50% 35%, #fffdf8 0%, #f1eadc 100%);
          --d20-surface: #ffffff;
          --d20-surface-2: #faf7f0;
          --d20-surface-muted: #f3efe6;
          --d20-prompt-banner-bg: #f1f5f9;
          --d20-verdict-bg: linear-gradient(150deg, #ffffff 0%, #fcf8ee 100%);
          --d20-verdict-quote-bg: #fef9e7;
          --d20-verdict-quote-lit: #fef08a;
          --d20-text: #1c1f24;
          --d20-text-strong: #111827;
          --d20-text-body: #272b33;
          --d20-text-subtle: #525866;
          --d20-text-muted: #6b7280;
          --d20-border: #e4ddd0;
          --d20-border-strong: #d5cec0;
          --d20-accent: #0e7490;
          --d20-accent-soft: rgba(14, 116, 144, 0.09);
          --d20-accent-border: rgba(14, 116, 144, 0.28);
          --d20-warm: #b45309;
          --d20-warm-strong: #92400e;
          --d20-warm-bg: #fef3c7;
          --d20-warm-border: #d97706;
          --d20-hl-rest: rgba(254, 240, 138, 0.42);
          --d20-hl-hover: rgba(254, 240, 138, 0.72);
          --d20-hl-lit-bg: linear-gradient(120deg, #fef08a 0%, #fde047 100%);
          --d20-hl-lit-text: #111827;
          --d20-hl-lit-shadow: 0 2px 14px rgba(217, 119, 6, 0.22);
          --d20-transport-bg: rgba(255, 253, 248, 0.96);
          --d20-track: #ece6da;
          --d20-chip-bg: #f3f4f6;
          --d20-chip-border: #e5e7eb;
          --d20-chip-text: #4b5563;
          --d20-card-shadow: 0 8px 26px rgba(24, 26, 31, 0.05);
        }

        body.theme-dark, .theme-dark,
        body.theme-blueprint, .theme-blueprint,
        body.theme-phosphor, .theme-phosphor {
          --d20-bg: var(--dr-bg, #111318);
          --d20-spotlight-bg: radial-gradient(circle at 50% 30%, #1b1f28 0%, #111318 100%);
          --d20-surface: var(--dr-surface, #181b22);
          --d20-surface-2: var(--dr-surface-2, #1f232c);
          --d20-surface-muted: #1c2028;
          --d20-prompt-banner-bg: #1e232e;
          --d20-verdict-bg: linear-gradient(150deg, #1b1e26 0%, #221f19 100%);
          --d20-verdict-quote-bg: rgba(229, 169, 76, 0.10);
          --d20-verdict-quote-lit: rgba(229, 169, 76, 0.22);
          --d20-text: var(--dr-text, #e6e8ec);
          --d20-text-strong: var(--dr-text-strong, #f6f7f9);
          --d20-text-body: #dde1e7;
          --d20-text-subtle: var(--dr-text-subtle, #a7b0be);
          --d20-text-muted: var(--dr-muted, #7b8494);
          --d20-border: var(--dr-border, #2a2f3a);
          --d20-border-strong: var(--dr-border-strong, #3b4252);
          --d20-accent: var(--dr-accent, #5cc8e6);
          --d20-accent-soft: rgba(92, 200, 230, 0.12);
          --d20-accent-border: rgba(92, 200, 230, 0.36);
          --d20-warm: #e5a94c;
          --d20-warm-strong: #f3c677;
          --d20-warm-bg: rgba(229, 169, 76, 0.14);
          --d20-warm-border: #c98a2e;
          --d20-hl-rest: rgba(229, 169, 76, 0.14);
          --d20-hl-hover: rgba(229, 169, 76, 0.26);
          --d20-hl-lit-bg: linear-gradient(120deg, rgba(229, 169, 76, 0.30) 0%, rgba(234, 179, 8, 0.24) 100%);
          --d20-hl-lit-text: #fef3c7;
          --d20-hl-lit-shadow: inset 0 -2px 0 rgba(245, 185, 66, 0.65);
          --d20-transport-bg: rgba(22, 25, 32, 0.96);
          --d20-track: #2a2f3a;
          --d20-chip-bg: #222630;
          --d20-chip-border: #323846;
          --d20-chip-text: #a7b0be;
          --d20-card-shadow: 0 10px 28px rgba(0, 0, 0, 0.36);
        }

        .cp-doc20b-shell-active {
          background-color: var(--d20-bg) !important;
          color: var(--d20-text) !important;
          padding: 74px 20px 116px !important;
        }
        .cp-doc20b-shell-active .dr-article-container {
          max-width: 1220px !important;
        }
        .cp-doc20b-shell-active .dr-article-header,
        .cp-doc20b-shell-active .dr-section-part,
        .cp-doc20b-shell-active .dr-section-title,
        .cp-doc20b-shell-active .dr-hover-action-pill {
          display: none !important;
        }
        .cp-doc20b-shell-active .dr-section-divider {
          margin: 0 !important;
          padding: 0 !important;
          border-top: none !important;
        }
        .cp-doc20b-shell-active .dr-block-wrapper,
        .cp-doc20b-shell-active .dr-block-wrapper:hover,
        .cp-doc20b-shell-active .dr-block-wrapper.block-selected,
        .cp-doc20b-shell-active .dr-component-mount-wrap,
        .cp-doc20b-shell-active .dr-component-mount-wrap:hover,
        .cp-doc20b-shell-active .dr-component-mount-wrap.block-selected {
          margin: 0 !important;
          padding: 0 !important;
          background: transparent !important;
          box-shadow: none !important;
          border: none !important;
          outline: none !important;
        }

        .doc20b-root {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: var(--d20-text);
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .doc20b-masthead {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          padding-bottom: 18px;
          border-bottom: 1px solid var(--d20-border);
        }
        .doc20b-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--d20-accent);
          margin-bottom: 8px;
        }
        .doc20b-h1 {
          margin: 0 0 8px 0;
          font-family: 'Newsreader', 'Lora', Georgia, serif;
          font-size: clamp(1.9rem, 3.2vw, 2.75rem);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
          color: var(--d20-text-strong);
        }
        .doc20b-subtitle {
          margin: 0;
          font-size: 1.02rem;
          line-height: 1.55;
          color: var(--d20-text-subtle);
          max-width: 720px;
        }

        .doc20b-narrator-tether {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 100026;
          display: none;
        }

        @keyframes doc20b-narrator-fade {
          0% { opacity: 0; transform: scale(0.985); }
          100% { opacity: 1; transform: scale(1); }
        }
        .doc20b-narrator-overlay {
          position: fixed;
          top: 66px;
          left: 24px;
          z-index: 100028;
          width: min(470px, calc(100vw - 24px));
          pointer-events: none;
          display: none;
          transition: left 0.24s cubic-bezier(0.22, 1, 0.36, 1), top 0.24s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-narrator-overlay.is-instant,
        .doc20b-narrator-overlay.is-dragging {
          transition: none !important;
        }
        .doc20b-narrator-overlay.is-visible {
          display: block;
        }
        .doc20b-narrator-overlay.is-popping .doc20b-narrator-card {
          animation: doc20b-narrator-fade 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .doc20b-narrator-card {
          pointer-events: auto;
          position: relative;
          overflow: hidden;
          background: rgba(18, 21, 28, 0.86);
          border: 1.5px solid rgba(92, 200, 230, 0.62);
          border-left: 4px solid var(--d20-accent);
          border-radius: 12px;
          padding: 9px 13px 11px;
          box-shadow: 0 10px 28px rgba(7, 10, 19, 0.32);
          display: flex;
          flex-direction: column;
          gap: 4px;
          color: #f3f5f8;
          cursor: pointer;
          user-select: none;
          touch-action: none;
          transition: background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
        }
        .doc20b-narrator-card:hover {
          background: rgba(18, 21, 28, 0.94);
          box-shadow: 0 12px 32px rgba(7, 10, 19, 0.42);
        }
        .doc20b-narrator-overlay.is-dragging .doc20b-narrator-card {
          cursor: grabbing;
          background: rgba(18, 21, 28, 0.72);
        }
        .doc20b-narrator-card.is-playful {
          background: rgba(28, 23, 15, 0.88);
          border-color: rgba(229, 169, 76, 0.72);
          border-left-color: #e5a94c;
        }
        .doc20b-narrator-card.is-paused {
          border-color: rgba(229, 169, 76, 0.88);
          border-left-color: #e5a94c;
          background: rgba(20, 22, 28, 0.94);
        }

        .doc20b-narrator-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 6px;
          flex-wrap: nowrap;
        }
        .doc20b-narrator-tag-group {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
          flex: 1;
        }
        .doc20b-narrator-grip {
          font-size: 11px;
          color: rgba(167, 176, 190, 0.8);
          cursor: grab;
          flex-shrink: 0;
          line-height: 1;
        }
        .doc20b-narrator-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #9be0f2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .doc20b-narrator-card.is-playful .doc20b-narrator-tag,
        .doc20b-narrator-card.is-paused .doc20b-narrator-tag {
          color: #f3c677;
        }
        .doc20b-narrator-state-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #a7f3d0;
          background: rgba(16, 185, 129, 0.16);
          border: 1px solid rgba(52, 211, 153, 0.40);
          padding: 1px 7px;
          border-radius: 10px;
          flex-shrink: 0;
          white-space: nowrap;
        }
        @keyframes doc20b-dot-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        .doc20b-narrator-state-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #34d399;
          display: inline-block;
          animation: doc20b-dot-pulse 1.6s ease-in-out infinite;
        }
        .doc20b-narrator-card.is-paused .doc20b-narrator-state-pill {
          color: #fde68a;
          background: rgba(217, 119, 6, 0.22);
          border-color: rgba(245, 158, 11, 0.55);
        }
        .doc20b-narrator-card.is-paused .doc20b-narrator-state-dot {
          background: #fbbf24;
          animation: none;
        }
        .doc20b-narrator-speed-btn {
          font-variant-numeric: tabular-nums;
          min-width: 38px;
          text-align: center;
          color: #f3c677;
          border-color: rgba(229, 169, 76, 0.42);
        }

        .doc20b-narrator-actions {
          display: flex;
          align-items: center;
          gap: 3px;
          flex-shrink: 0;
        }
        .doc20b-narrator-mini-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(148, 163, 184, 0.35);
          color: #e2e8f0;
          border-radius: 6px;
          padding: 1px 6px;
          font-size: 10px;
          line-height: 1.45;
          cursor: pointer;
          font-family: 'JetBrains Mono', monospace;
          transition: all 0.12s ease;
        }
        .doc20b-narrator-mini-btn:hover {
          background: rgba(255, 255, 255, 0.22);
          color: #ffffff;
          border-color: #ffffff;
        }
        .doc20b-narrator-text {
          margin: 0;
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          line-height: 1.44;
          color: #f3f5f8;
        }
        .doc20b-narrator-foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 10px;
          color: rgba(203, 213, 225, 0.65);
          margin-top: 2px;
        }
        .doc20b-narrator-progress {
          position: absolute;
          left: 0;
          bottom: 0;
          height: 2.5px;
          width: 0%;
          background: linear-gradient(90deg, var(--d20-accent), var(--d20-warm));
          pointer-events: none;
        }

        /* Floating Transport Pill with Visual Play/Pause Toggle + Speed Slider */
        .doc20b-fixed-transport {
          position: fixed;
          bottom: 12px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100025;
          width: auto;
          max-width: calc(100vw - 20px);
          background: var(--d20-transport-bg);
          border: 1.5px solid var(--d20-accent);
          border-radius: 26px;
          padding: 6px 12px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
          display: flex;
          flex-direction: column;
          gap: 5px;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: var(--d20-text);
          box-sizing: border-box;
        }
        .doc20b-transport-row {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
        }

        /* Segmented Visual Play / Pause Toggle Switch */
        .doc20b-play-toggle {
          display: inline-flex;
          align-items: center;
          background: var(--d20-surface-muted);
          border: 1.5px solid var(--d20-border-strong);
          border-radius: 20px;
          padding: 2px;
          gap: 2px;
          cursor: pointer;
          user-select: none;
        }
        .doc20b-play-seg {
          border: none;
          background: transparent;
          color: var(--d20-text-muted);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 16px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: all 0.16s ease;
          white-space: nowrap;
        }
        .doc20b-play-seg:hover {
          color: var(--d20-text-strong);
        }
        .doc20b-play-seg.is-active-play {
          background: var(--d20-accent);
          color: #ffffff;
          box-shadow: 0 2px 8px rgba(14, 116, 144, 0.28);
        }
        body.theme-dark .doc20b-play-seg.is-active-play {
          color: #0e1116;
        }
        .doc20b-play-seg.is-active-pause {
          background: #d97706;
          color: #ffffff;
          box-shadow: 0 2px 8px rgba(217, 119, 6, 0.28);
        }

        /* Smooth Inline Speed Slider */
        .doc20b-speed-slider-wrap {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--d20-surface-muted);
          border: 1px solid var(--d20-border);
          border-radius: 18px;
          padding: 3px 9px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          color: var(--d20-text-subtle);
        }
        .doc20b-speed-slider {
          width: 82px;
          accent-color: var(--d20-accent);
          cursor: pointer;
          height: 4px;
          margin: 0;
        }
        .doc20b-speed-readout {
          font-weight: 800;
          color: var(--d20-accent);
          min-width: 34px;
          text-align: right;
          font-variant-numeric: tabular-nums;
        }

        .doc20b-btn {
          background: var(--d20-surface);
          color: var(--d20-text);
          border: 1px solid var(--d20-border-strong);
          border-radius: 20px;
          padding: 4px 10px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: all 0.14s ease;
          text-decoration: none;
          white-space: nowrap;
        }
        .doc20b-btn:hover {
          border-color: var(--d20-accent);
          color: var(--d20-accent);
          background: var(--d20-accent-soft);
        }
        .doc20b-btn:disabled {
          opacity: 0.38;
          cursor: not-allowed;
        }
        .doc20b-btn.primary {
          background: var(--d20-accent);
          color: #ffffff;
          border-color: var(--d20-accent);
        }
        body.theme-dark .doc20b-btn.primary {
          color: #0e1116;
        }
        .doc20b-btn-icon {
          padding: 4px 8px;
          gap: 2px;
        }
        .doc20b-progress-track {
          width: 100%;
          height: 3px;
          background: var(--d20-track);
          border-radius: 4px;
          overflow: hidden;
        }
        .doc20b-progress-fill {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, var(--d20-accent), var(--d20-warm));
          transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .doc20b-beat-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 700;
          color: var(--d20-accent);
          background: var(--d20-accent-soft);
          border: 1px solid var(--d20-accent-border);
          padding: 2px 8px;
          border-radius: 12px;
          white-space: nowrap;
        }

        /* Full-Screen Cold Open Spotlight Stage */
        @keyframes doc20b-spotlight-in {
          from { opacity: 0; transform: translateY(10px) scale(0.99); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .doc20b-spotlight-stage {
          position: fixed;
          inset: 0;
          z-index: 100010;
          background: var(--d20-spotlight-bg);
          padding: 40px 24px 170px;
          box-sizing: border-box;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: var(--d20-text);
        }
        .doc20b-spotlight-inner {
          width: 100%;
          max-width: 900px;
          margin: 12px auto 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
          animation: doc20b-spotlight-in 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-spot-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          border-bottom: 1px solid var(--d20-border);
          padding-bottom: 10px;
        }
        .doc20b-spot-prompt-item {
          background: var(--d20-surface);
          border: 1.5px solid var(--d20-border);
          border-radius: 14px;
          padding: 14px 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
          animation: doc20b-spotlight-in 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-spot-prompt-item.is-current {
          border: 2px solid var(--d20-accent);
          padding: 18px 22px;
          box-shadow: var(--d20-card-shadow), 0 0 0 4px var(--d20-accent-soft);
        }
        .doc20b-spot-prompt-item.is-current.is-rambly {
          border-color: var(--d20-warm-border);
          box-shadow: var(--d20-card-shadow), 0 0 0 4px var(--d20-warm-bg);
        }
        .doc20b-spot-prompt-item.is-prior {
          opacity: 0.72;
          background: var(--d20-surface-2);
          padding: 10px 16px;
        }
        .doc20b-spot-prompt-text {
          margin: 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: clamp(1.22rem, 2.15vw, 1.78rem);
          line-height: 1.4;
          color: var(--d20-text-strong);
          font-weight: 500;
        }
        .doc20b-spot-prompt-item.is-prior .doc20b-spot-prompt-text {
          font-size: 0.98rem;
          line-height: 1.36;
        }
        .doc20b-spot-verdict-box {
          background: var(--d20-verdict-bg);
          border: 2px solid var(--d20-warm-border);
          border-left: 8px solid var(--d20-warm-border);
          border-radius: 18px;
          padding: clamp(22px, 3.6vw, 34px);
          box-shadow: var(--d20-card-shadow);
          display: flex;
          flex-direction: column;
          gap: 14px;
          animation: doc20b-spotlight-in 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-spot-quote-huge {
          margin: 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: clamp(1.4rem, 2.55vw, 2.1rem);
          line-height: 1.4;
          color: var(--d20-text-strong);
          font-weight: 600;
        }
        .doc20b-spot-quote-huge mark {
          background: var(--d20-hl-lit-bg);
          color: var(--d20-hl-lit-text);
          padding: 2px 6px;
          border-radius: 5px;
          box-shadow: var(--d20-hl-lit-shadow);
          box-decoration-break: clone;
          -webkit-box-decoration-break: clone;
        }

        /* 3 Prompts Grid */
        .doc20b-prompts-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        @media (max-width: 920px) {
          .doc20b-prompts-grid { grid-template-columns: 1fr; }
        }
        .doc20b-prompt-card {
          background: var(--d20-surface);
          border: 1.5px solid var(--d20-border);
          border-radius: 14px;
          padding: 15px 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          cursor: pointer;
          position: relative;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, box-shadow 0.28s ease, opacity 0.28s ease;
          box-shadow: var(--d20-card-shadow);
        }
        .doc20b-prompt-card:hover {
          transform: translateY(-2px);
          border-color: var(--d20-border-strong);
        }
        .doc20b-prompt-card.is-lit {
          border-color: var(--d20-accent);
          box-shadow: var(--d20-card-shadow), 0 0 0 3px var(--d20-accent-soft);
          transform: translateY(-2px);
        }
        .doc20b-root.is-walkthrough-playing .doc20b-prompt-card.is-dimmed {
          opacity: 0.72;
        }
        .doc20b-prompt-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 800;
          color: var(--d20-accent);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .doc20b-prompt-caption {
          font-size: 12.5px;
          font-weight: 700;
          color: var(--d20-text-strong);
        }
        .doc20b-prompt-quote-wrap {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 8px 0 4px;
        }
        .doc20b-prompt-quote {
          font-family: 'Newsreader', Georgia, serif;
          font-size: 14.5px;
          line-height: 1.5;
          color: var(--d20-text);
          margin: 0;
          width: 100%;
        }
        .doc20b-prompt-quote.is-short-prompt {
          font-size: 1.7rem;
          line-height: 1.3;
          font-weight: 500;
          text-align: center;
          color: var(--d20-text-strong);
        }
        .doc20b-prompt-quote.is-med-prompt {
          font-size: 1.28rem;
          line-height: 1.38;
          font-weight: 500;
          text-align: center;
          color: var(--d20-text-strong);
        }
        .doc20b-prompt-quote.is-long-prompt {
          font-size: 0.96rem;
          line-height: 1.56;
          color: var(--d20-text-subtle);
        }
        .doc20b-spot-prompt-text.is-short-spot {
          font-size: clamp(1.7rem, 3.0vw, 2.45rem);
          line-height: 1.32;
          text-align: center;
          padding: 10px 0;
        }
        .doc20b-spot-prompt-text.is-med-spot {
          font-size: clamp(1.42rem, 2.45vw, 1.98rem);
          line-height: 1.38;
          text-align: center;
          padding: 6px 0;
        }

        /* Hero Stage */
        .doc20b-hero-split {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 16px;
          align-items: stretch;
          transition: grid-template-columns 0.65s cubic-bezier(0.22, 1, 0.36, 1), gap 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-hero-split.is-video-expanded {
          grid-template-columns: 0fr 1fr;
          gap: 0px;
        }
        .doc20b-verdict-hero {
          min-width: 0;
          background: var(--d20-verdict-bg);
          border: 1.5px solid var(--d20-border);
          border-radius: 16px;
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 14px;
          position: relative;
          overflow: hidden;
          opacity: 1;
          transform: translateX(0) scale(1);
          transition: opacity 0.42s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), padding 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, border-width 0.35s ease, box-shadow 0.4s ease;
          box-shadow: var(--d20-card-shadow);
        }
        .doc20b-hero-split.is-video-expanded .doc20b-verdict-hero {
          opacity: 0;
          transform: translateX(-28px) scale(0.95);
          padding-left: 0;
          padding-right: 0;
          border-width: 0;
          pointer-events: none;
        }
        @media (max-width: 900px) {
          .doc20b-hero-split,
          .doc20b-hero-split.is-video-expanded {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .doc20b-hero-split.is-video-expanded .doc20b-verdict-hero {
            display: none;
          }
        }

        .doc20b-verdict-hero.is-lit {
          border-color: var(--d20-warm-border);
          box-shadow: var(--d20-card-shadow), 0 0 0 3px var(--d20-warm-bg);
        }
        .doc20b-verdict-number {
          font-family: 'Newsreader', Georgia, serif;
          font-size: clamp(2.6rem, 4.6vw, 3.8rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.02;
          color: var(--d20-text-strong);
          transition: color 0.3s ease;
        }
        .doc20b-verdict-hero.is-lit .doc20b-verdict-number {
          color: var(--d20-warm-strong);
        }
        .doc20b-verdict-quote {
          margin: 0;
          padding: 12px 14px;
          background: var(--d20-verdict-quote-bg);
          border-left: 4px solid var(--d20-warm-border);
          border-radius: 0 10px 10px 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 18px;
          font-weight: 600;
          line-height: 1.5;
          color: var(--d20-text-strong);
          transition: box-shadow 0.35s ease, background-color 0.35s ease;
        }
        .doc20b-verdict-quote.is-lit-quote {
          background: var(--d20-verdict-quote-lit);
        }

        .doc20b-mini-bars {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 4px;
        }
        .doc20b-bar-row {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .doc20b-bar-meta {
          display: flex;
          justify-content: space-between;
          font-size: 11.5px;
          font-weight: 700;
          color: var(--d20-text-subtle);
        }
        .doc20b-bar-track {
          width: 100%;
          height: 7px;
          background: var(--d20-track);
          border-radius: 6px;
          overflow: hidden;
        }
        .doc20b-bar-fill {
          height: 100%;
          border-radius: 6px;
          transition: width 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .doc20b-video-panel {
          min-width: 0;
          background: var(--d20-surface);
          border: 1.5px solid var(--d20-border);
          border-radius: 16px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: var(--d20-card-shadow);
          transition: border-color 0.35s ease, box-shadow 0.45s ease;
        }
        .doc20b-hero-split.is-video-expanded .doc20b-video-panel {
          border-color: var(--d20-accent);
        }
        .doc20b-video-controls-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .doc20b-zoom-cluster {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: var(--d20-surface-muted);
          border: 1px solid var(--d20-border);
          border-radius: 20px;
          padding: 2px 5px;
        }
        .doc20b-zoom-readout {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          font-weight: 800;
          color: var(--d20-text);
          min-width: 38px;
          text-align: center;
        }
        .doc20b-video-viewport {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          max-height: 78vh;
          border-radius: 10px;
          overflow: hidden;
          background: #0d1117;
          border: 1px solid var(--d20-border-strong);
        }
        .doc20b-video-inner {
          position: absolute;
          left: 0%;
          top: 0%;
          width: 100%;
          height: 100%;
          transition: width 0.38s cubic-bezier(0.22, 1, 0.36, 1), height 0.38s cubic-bezier(0.22, 1, 0.36, 1), left 0.38s cubic-bezier(0.22, 1, 0.36, 1), top 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-video-transport {
          display: none;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          padding: 7px 10px;
          background: var(--d20-surface-muted);
          border: 1px solid var(--d20-border);
          border-radius: 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--d20-text);
        }
        .doc20b-video-transport.is-visible { display: flex; }
        .doc20b-video-scrubber {
          flex: 1 1 180px;
          min-width: 120px;
          accent-color: var(--d20-accent);
          cursor: pointer;
          height: 5px;
        }
        .doc20b-video-pan-wrap {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 10.5px;
          color: var(--d20-text-subtle);
        }
        .doc20b-video-pan-slider {
          width: 72px;
          accent-color: var(--d20-warm);
          cursor: pointer;
          height: 5px;
        }
        .doc20b-video-frame {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 10px;
          overflow: hidden;
          background: var(--d20-surface-muted);
          border: 1px dashed var(--d20-border-strong);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 18px;
          text-align: center;
          box-sizing: border-box;
          gap: 10px;
        }

        /* Guided Transcript Acts */
        .doc20b-acts-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .doc20b-act-card {
          background: var(--d20-surface);
          border: 1.5px solid var(--d20-border);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: var(--d20-card-shadow);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .doc20b-act-card.is-active-turn {
          border-color: var(--d20-accent);
        }
        .doc20b-act-header {
          background: var(--d20-surface-2);
          border-bottom: 1px solid var(--d20-border);
          padding: 12px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }
        .doc20b-act-body {
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .doc20b-prompt-banner {
          background: var(--d20-prompt-banner-bg);
          border-left: 3.5px solid var(--d20-accent);
          border-radius: 0 8px 8px 0;
          padding: 11px 15px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 16px;
          line-height: 1.5;
          color: var(--d20-text-strong);
        }
        .doc20b-prose-p {
          margin: 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 18px;
          line-height: 1.7;
          color: var(--d20-text-body);
          opacity: 1;
          transition: opacity 0.28s ease;
        }
        .doc20b-prose-h3 {
          margin: 14px 0 2px 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 16.5px;
          font-weight: 800;
          color: var(--d20-text-strong);
          opacity: 1;
          transition: opacity 0.28s ease;
        }
        .doc20b-prose-li {
          margin: 0 0 0 20px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 17.5px;
          line-height: 1.65;
          color: var(--d20-text-body);
          opacity: 1;
          transition: opacity 0.28s ease;
        }
        .doc20b-prose-subli {
          margin: 0 0 0 42px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 17px;
          line-height: 1.6;
          color: var(--d20-text-body);
          opacity: 1;
          transition: opacity 0.28s ease;
        }

        .doc20b-root.is-walkthrough-playing .doc20b-act-card.has-active-highlight .doc20b-dimmable {
          opacity: 0.56;
        }
        .doc20b-root.is-walkthrough-playing .doc20b-act-card.has-active-highlight .doc20b-dimmable.is-focus-line {
          opacity: 1;
        }

        .doc20b-hl-span {
          border-radius: 4px;
          padding: 1px 3px;
          transition: background-color 0.35s ease, box-shadow 0.35s ease;
          background: var(--d20-hl-rest);
          cursor: pointer;
        }
        .doc20b-hl-span:hover {
          background: var(--d20-hl-hover);
        }

        @keyframes doc20b-ink-sweep {
          0% { background-size: 0% 100%; }
          100% { background-size: 100% 100%; }
        }
        .doc20b-hl-span.is-lit-hl {
          background-color: transparent;
          background-image: var(--d20-hl-lit-bg);
          background-repeat: no-repeat;
          background-size: 100% 100%;
          color: var(--d20-hl-lit-text);
          font-weight: 600;
          padding: 2px 5px;
          box-shadow: var(--d20-hl-lit-shadow);
          box-decoration-break: clone;
          -webkit-box-decoration-break: clone;
          animation: doc20b-ink-sweep 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .doc20b-verdict-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13.5px;
          margin: 6px 0;
          border-radius: 10px;
          overflow: hidden;
          border: 1px solid var(--d20-border);
          opacity: 1;
          transition: opacity 0.28s ease;
        }
        .doc20b-verdict-table th {
          background: var(--d20-surface-muted);
          color: var(--d20-text-subtle);
          text-align: left;
          padding: 9px 12px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          border-bottom: 1px solid var(--d20-border);
        }
        .doc20b-verdict-table td {
          padding: 9px 12px;
          border-bottom: 1px solid var(--d20-border);
          color: var(--d20-text);
        }
        .doc20b-verdict-table tr:last-child td {
          font-weight: 800;
          background: var(--d20-verdict-quote-bg);
          color: var(--d20-warm-strong);
          border-bottom: none;
        }

        .doc20b-sources-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
          padding-top: 10px;
          border-top: 1px solid var(--d20-border);
          font-size: 11px;
          color: var(--d20-text-muted);
          font-family: 'JetBrains Mono', monospace;
        }
        .doc20b-source-chip {
          background: var(--d20-chip-bg);
          border: 1px solid var(--d20-chip-border);
          border-radius: 10px;
          padding: 1px 8px;
          color: var(--d20-chip-text);
        }
      `;
      applyCss(css, 'CadNonMarket20BStyles');
    }

  static _activatePageTheme() {
      const shell = document.querySelector('.dr-shell');
      if (shell) shell.classList.add('cp-doc20b-shell-active');

      let restored = false;
      const restore = () => {
        if (restored) return;
        restored = true;
        document.querySelectorAll('.doc20b-root').forEach(el => el.remove());
        document.getElementById('doc20b-fixed-transport')?.remove();
        document.getElementById('doc20b-spotlight-stage')?.remove();
        document.getElementById('doc20b-narrator-overlay')?.remove();
        document.getElementById('doc20b-narrator-tether')?.remove();
        if (shell) shell.classList.remove('cp-doc20b-shell-active');
        document.querySelectorAll('.cp-doc20b-shell-active').forEach(el => el.classList.remove('cp-doc20b-shell-active'));
      };

      if (globalThis._activeDocumentReader && typeof globalThis._activeDocumentReader.registerPageCleanup === 'function') {
        globalThis._activeDocumentReader.registerPageCleanup(restore);
      }

      return restore;
    }
  static render(container) {
      container.innerHTML = '';
      document.getElementById('doc20b-fixed-transport')?.remove();
      document.getElementById('doc20b-spotlight-stage')?.remove();
      document.getElementById('doc20b-narrator-overlay')?.remove();
      document.getElementById('doc20b-narrator-tether')?.remove();

      this._injectStyles();
      const restoreShell = this._activatePageTheme();

      const data = typeof CadNonMarket20BData !== 'undefined' ? CadNonMarket20BData : null;
      if (!data) {
        container.innerHTML = '<div style="padding:20px;color:#b91c1c;">CadNonMarket20BData not loaded.</div>';
        return;
      }

      const meta = data.getConversationMeta();
      const turns = data.getTurns();
      const beats = data.getSequenceBeats();
      const videoCfg = data.VIDEO_CONFIG;

      const SPEED_STORAGE_KEY = 'cadplan_20b_speed_v1';
      const loadSavedSpeed = () => {
        try {
          const v = parseFloat(localStorage.getItem(SPEED_STORAGE_KEY));
          if (Number.isFinite(v) && v >= 0.35 && v <= 2.0) return Math.round(v * 20) / 20;
        } catch (e) {}
        return 0.70; // ~43% slower/calmer default so both captions and highlights are easy to read
      };

      let beatIdx = 0;
      let isPlaying = true;
      let speedMult = loadSavedSpeed();
      const speedStops = [0.40, 0.55, 0.70, 0.85, 1.0, 1.35, 1.75];
      let cardSpeedBtn = null;
      let speedSliderEl = null;
      let speedReadoutEl = null;

      const formatSpeed = (v) => `${Number(v).toFixed(2).replace(/\.00$/, '.0')}x`;
      const setWalkthroughSpeed = (nextVal) => {
        const clamped = Math.max(0.35, Math.min(2.0, Math.round(Number(nextVal) * 20) / 20));
        speedMult = clamped;
        try { localStorage.setItem(SPEED_STORAGE_KEY, String(clamped)); } catch (e) {}
        const lbl = formatSpeed(clamped);
        if (speedSliderEl && Math.abs(parseFloat(speedSliderEl.value) - clamped) > 0.001) {
          speedSliderEl.value = String(clamped);
        }
        if (speedReadoutEl) speedReadoutEl.textContent = lbl;
        if (cardSpeedBtn) cardSpeedBtn.textContent = lbl;
        syncBeatTargetFromSpeed();
      };
      const cycleWalkthroughSpeed = () => {
        const next = speedStops.find(s => s > speedMult + 0.02) ?? speedStops[0];
        setWalkthroughSpeed(next);
      };

      let timerId = null;
      let progressRafId = null;
      let beatStartMs = 0;
      let beatElapsedMs = 0;
      let beatTargetMs = 9500;
      let spotlightDismissed = false;
      let narratorEnabled = true;
      let userPinnedPos = null;
      let repositionRafId = null;

      let wasInSpotlightMode = false;
      let sidebarWasOpenBeforeDemo = null;
      const getChapterSidePanel = () => {
        if (globalThis._cadPlanInstance?.sidePanel) return globalThis._cadPlanInstance.sidePanel;
        if (typeof SidePanel !== 'undefined' && typeof SidePanel.getInstances === 'function') {
          return SidePanel.getInstances()?.left || null;
        }
        return null;
      };
      const syncSidebarForSpotlight = (inColdOpen) => {
        const sp = getChapterSidePanel();
        if (inColdOpen && !wasInSpotlightMode) {
          wasInSpotlightMode = true;
          if (sp && sidebarWasOpenBeforeDemo === null) {
            sidebarWasOpenBeforeDemo = Boolean(sp.isOpen);
          }
          if (sp && sp.isOpen && typeof sp.close === 'function') {
            sp.close();
          }
        } else if (!inColdOpen && wasInSpotlightMode) {
          wasInSpotlightMode = false;
          if (sp && sidebarWasOpenBeforeDemo === true && !sp.isOpen && typeof sp.open === 'function') {
            sp.open();
          }
          sidebarWasOpenBeforeDemo = null;
        }
      };
      const restoreSidebarIfNeeded = () => {
        const sp = getChapterSidePanel();
        if (sp && sidebarWasOpenBeforeDemo === true && !sp.isOpen && typeof sp.open === 'function') {
          sp.open();
        }
        sidebarWasOpenBeforeDemo = null;
        wasInSpotlightMode = false;
      };

      let activeYtPlayer = null;
      let ytPollTimer = null;
      let videoExpanded = false;
      let zoomIdx = 0;
      const zoomLevels = [1.0, 1.35, 1.65, 2.0];
      let panYFrac = 0.5;
      let isScrubbingVideo = false;

      const makeMagSvg = (isPlus) => {
        const svg = makeElement('svg:svg', {
          viewBox: '0 0 24 24',
          width: '15',
          height: '15',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '2.2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          style: { display: 'block', flexShrink: '0' }
        });
        svg.append(
          makeElement('svg:circle', { cx: '11', cy: '11', r: '7' }),
          makeElement('svg:line', { x1: '20', y1: '20', x2: '16.2', y2: '16.2' }),
          makeElement('svg:line', { x1: '8', y1: '11', x2: '14', y2: '11' })
        );
        if (isPlus) {
          svg.appendChild(makeElement('svg:line', { x1: '11', y1: '8', x2: '11', y2: '14' }));
        }
        return svg;
      };

      const formatSec = (s) => {
        const sec = Math.max(0, Math.floor(Number(s) || 0));
        const m = Math.floor(sec / 60);
        const rem = sec % 60;
        return `${m}:${rem < 10 ? '0' : ''}${rem}`;
      };

      const root = makeElement('div', { className: 'doc20b-root is-walkthrough-playing' });

      // 1. Masthead
      const masthead = makeElement('header', { className: 'doc20b-masthead' }, [
        makeElement('div', {}, [
          makeElement('div', { className: 'doc20b-eyebrow' }, `Archive Record • ${meta.recordedDate} • ${meta.platform} (${meta.model})`),
          makeElement('h1', { className: 'doc20b-h1' }, 'Three Unprimed Questions → $20 Billion in Non-Market Value'),
          makeElement('p', { className: 'doc20b-subtitle' }, 'A clean documentary walkthrough of an unprimed Gemini Neon session: first checking who invented AccuDraw, SmartLine, and Aardvark, then how much they mattered, then asking for an unhedged economic & social valuation.')
        ]),
        makeElement('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } }, [
          makeElement('button', {
            className: 'doc20b-btn',
            onclick: () => globalThis._cadPlanInstance?.selectChapter?.('llm-valuation')
          }, '← Back to For the Skeptics'),
          makeElement('a', {
            href: meta.sourceUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'doc20b-btn'
          }, 'Open Original AI Studio Chat ↗')
        ])
      ]);
      root.appendChild(masthead);

      // 2. Subtle SVG Tether
      const tetherSvg = makeElement('svg:svg', {
        id: 'doc20b-narrator-tether',
        className: 'doc20b-narrator-tether',
        'data-aardvark-ignore': 'true'
      });
      const tetherLine = makeElement('svg:line', {
        stroke: 'rgba(14, 116, 144, 0.48)',
        'stroke-width': '1.6',
        'stroke-dasharray': '4 4',
        'stroke-linecap': 'round'
      });
      const tetherDot = makeElement('svg:circle', {
        r: '3.5',
        fill: 'rgba(14, 116, 144, 0.72)'
      });
      tetherSvg.append(tetherLine, tetherDot);
      document.body.appendChild(tetherSvg);

      // 3. Draggable, Translucent, Click-to-Pause Narrator Callout
      let narratorCard, narratorTagEl, narratorStatePill, narratorTextEl, narratorHintEl, narratorProgressEl, narratorReanchorBtn;
      const narratorOverlay = makeElement('div', {
        id: 'doc20b-narrator-overlay',
        className: 'doc20b-narrator-overlay',
        'data-aardvark-ignore': 'true'
      }, [
        narratorCard = makeElement('div', {
          className: 'doc20b-narrator-card',
          title: 'Click to toggle Play/Pause • Drag to move anywhere'
        }, [
          makeElement('div', { className: 'doc20b-narrator-head' }, [
            makeElement('div', { className: 'doc20b-narrator-tag-group' }, [
              makeElement('span', { className: 'doc20b-narrator-grip', title: 'Drag to move' }, '⠿'),
              narratorTagEl = makeElement('span', { className: 'doc20b-narrator-tag' }, ''),
              narratorStatePill = makeElement('span', { className: 'doc20b-narrator-state-pill' }, [
                makeElement('span', { className: 'doc20b-narrator-state-dot' }),
                makeElement('span', { className: 'doc20b-narrator-state-label' }, 'Playing')
              ])
            ]),
            makeElement('div', { className: 'doc20b-narrator-actions' }, [
              narratorReanchorBtn = makeElement('button', {
                className: 'doc20b-narrator-mini-btn',
                title: 'Snap narrator back next to the active quote',
                style: { display: 'none' },
                onclick: (e) => {
                  e.stopPropagation();
                  userPinnedPos = null;
                  narratorReanchorBtn.style.display = 'none';
                  positionNarratorNearTarget(beats[beatIdx], isCurrentlyColdOpen(beats[beatIdx]), false);
                }
              }, '⌖'),
              makeElement('button', {
                className: 'doc20b-narrator-mini-btn',
                title: 'Previous beat (←)',
                onclick: (e) => { e.stopPropagation(); stepBeat(-1); }
              }, '◀'),
              makeElement('button', {
                className: 'doc20b-narrator-mini-btn',
                title: 'Next beat (→)',
                onclick: (e) => { e.stopPropagation(); stepBeat(1); }
              }, '▶'),
              cardSpeedBtn = makeElement('button', {
                className: 'doc20b-narrator-mini-btn doc20b-narrator-speed-btn',
                title: 'Step speed (or drag the speed slider below)',
                onclick: (e) => { e.stopPropagation(); cycleWalkthroughSpeed(); }
              }, formatSpeed(speedMult)),
              makeElement('button', {
                className: 'doc20b-narrator-mini-btn',
                title: 'Hide narrator captions (toggle back on below)',
                onclick: (e) => {
                  e.stopPropagation();
                  narratorEnabled = false;
                  syncNarratorToggle();
                  renderNarratorForBeat(beats[beatIdx], isCurrentlyColdOpen(beats[beatIdx]), true);
                }
              }, '✕')
            ])
          ]),
          narratorTextEl = makeElement('p', { className: 'doc20b-narrator-text' }, ''),
          makeElement('div', { className: 'doc20b-narrator-foot' }, [
            narratorHintEl = makeElement('span', {}, 'Click card or Space to pause · Drag to move'),
            makeElement('span', { style: { fontVariantNumeric: 'tabular-nums' } }, '')
          ]),
          narratorProgressEl = makeElement('div', { className: 'doc20b-narrator-progress' })
        ])
      ]);
      document.body.appendChild(narratorOverlay);

      let dragState = null;
      narratorCard.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || e.target.closest('button, a')) return;
        const r = narratorOverlay.getBoundingClientRect();
        dragState = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origLeft: r.left,
          origTop: r.top,
          moved: false
        };
        try { narratorCard.setPointerCapture(e.pointerId); } catch (err) {}
      });

      narratorCard.addEventListener('pointermove', (e) => {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;
        if (!dragState.moved && Math.hypot(dx, dy) > 5) {
          dragState.moved = true;
          narratorOverlay.classList.add('is-dragging');
        }
        if (dragState.moved) {
          const cardW = narratorOverlay.offsetWidth || 440;
          const cardH = narratorOverlay.offsetHeight || 96;
          const nx = Math.max(8, Math.min(window.innerWidth - cardW - 8, dragState.origLeft + dx));
          const ny = Math.max(8, Math.min(window.innerHeight - cardH - 8, dragState.origTop + dy));
          userPinnedPos = { x: Math.round(nx), y: Math.round(ny) };
          narratorOverlay.style.left = `${userPinnedPos.x}px`;
          narratorOverlay.style.top = `${userPinnedPos.y}px`;
          narratorReanchorBtn.style.display = 'inline-block';
          updateTetherLine(beats[beatIdx], isCurrentlyColdOpen(beats[beatIdx]));
        }
      });

      const endCardPointer = (e) => {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const wasDrag = dragState.moved;
        try { narratorCard.releasePointerCapture(e.pointerId); } catch (err) {}
        dragState = null;
        narratorOverlay.classList.remove('is-dragging');
        if (!wasDrag) {
          togglePlay();
        }
      };
      narratorCard.addEventListener('pointerup', endCardPointer);
      narratorCard.addEventListener('pointercancel', endCardPointer);

      // 4. Compact Always-On-Screen Bottom Transport Pill with Visual Play/Pause Toggle + Speed Slider
      let segPlayBtn, segPauseBtn, btnNarratorToggle, btnSkipToDetails, beatBadgeEl, progressFillEl;
      const playToggleGroup = makeElement('div', {
        id: 'doc20b-fixed-pause-btn',
        className: 'doc20b-play-toggle',
        role: 'group',
        'aria-label': 'Walkthrough Play/Pause Toggle',
        title: 'Visual Play / Pause Toggle (Spacebar)'
      }, [
        segPlayBtn = makeElement('button', {
          type: 'button',
          className: 'doc20b-play-seg is-active-play',
          onclick: () => setPlayingState(true)
        }, '▶ Playing'),
        segPauseBtn = makeElement('button', {
          type: 'button',
          className: 'doc20b-play-seg',
          onclick: () => setPlayingState(false)
        }, '⏸ Paused')
      ]);

      const speedControlWrap = makeElement('label', {
        className: 'doc20b-speed-slider-wrap',
        title: 'Adjust walkthrough reading speed (0.35x slow to 2.0x fast)'
      }, [
        makeElement('span', { style: { fontSize: '11px' } }, '🐢'),
        speedSliderEl = makeElement('input', {
          type: 'range',
          className: 'doc20b-speed-slider',
          min: '0.35',
          max: '2.0',
          step: '0.05',
          value: String(speedMult),
          oninput: (e) => setWalkthroughSpeed(parseFloat(e.target.value))
        }),
        speedReadoutEl = makeElement('span', { className: 'doc20b-speed-readout' }, formatSpeed(speedMult))
      ]);

      const fixedTransport = makeElement('div', {
        id: 'doc20b-fixed-transport',
        className: 'doc20b-fixed-transport',
        'data-aardvark-ignore': 'true'
      }, [
        makeElement('div', { className: 'doc20b-transport-row' }, [
          playToggleGroup,
          makeElement('button', {
            className: 'doc20b-btn',
            title: 'Previous beat (←)',
            onclick: () => stepBeat(-1)
          }, '◀'),
          makeElement('button', {
            className: 'doc20b-btn',
            title: 'Next beat (→)',
            onclick: () => stepBeat(1)
          }, '▶'),
          speedControlWrap,
          makeElement('button', {
            className: 'doc20b-btn',
            title: 'Replay from the opening',
            onclick: () => replayColdOpen()
          }, '↺ Replay'),
          beatBadgeEl = makeElement('span', { className: 'doc20b-beat-badge' }, ''),
          btnNarratorToggle = makeElement('button', {
            className: 'doc20b-btn',
            onclick: () => {
              narratorEnabled = !narratorEnabled;
              syncNarratorToggle();
              renderNarratorForBeat(beats[beatIdx], isCurrentlyColdOpen(beats[beatIdx]), false);
            }
          }, '💬 Note: ON'),
          btnSkipToDetails = makeElement('button', {
            className: 'doc20b-btn',
            onclick: () => {
              if (isCurrentlyColdOpen(beats[beatIdx])) {
                const firstDetailIdx = beats.findIndex(b => b.phase === 'highlight');
                if (firstDetailIdx !== -1) jumpToBeat(firstDetailIdx, false, true);
              } else {
                jumpToTurn(3);
              }
            }
          }, 'Details ↓')
        ]),
        makeElement('div', { className: 'doc20b-progress-track' }, [
          progressFillEl = makeElement('div', { className: 'doc20b-progress-fill' })
        ])
      ]);
      document.body.appendChild(fixedTransport);

      // 5. Full-Screen Cold Open Spotlight Stage
      const spotlightStage = makeElement('div', {
        id: 'doc20b-spotlight-stage',
        className: 'doc20b-spotlight-stage',
        'data-aardvark-ignore': 'true'
      });
      const spotlightInner = makeElement('div', { className: 'doc20b-spotlight-inner' });
      spotlightStage.appendChild(spotlightInner);
      document.body.appendChild(spotlightStage);

      const promptContextHints = {
        1: 'No Rob Brown name, no valuation hints — just asking who built them.',
        2: 'Quick neutral follow-up: asking whether these tools actually mattered.',
        3: 'Spoken out loud into voice dictation (forgive the rambliness!) — asking for an unhedged number without suggesting billions.'
      };

      const isCurrentlyColdOpen = (beat) => Boolean(beat && !spotlightDismissed && (beat.phase === 'cold-open' || beat.phase === 'cold-open-verdict'));

      const syncNarratorToggle = () => {
        btnNarratorToggle.textContent = narratorEnabled ? '💬 Note: ON' : '💬 Note: OFF';
        btnNarratorToggle.style.borderColor = narratorEnabled ? 'var(--d20-accent)' : 'var(--d20-border-strong)';
        btnNarratorToggle.style.color = narratorEnabled ? 'var(--d20-accent)' : 'var(--d20-text-muted)';
      };

      const syncCardPlayState = () => {
        const atEnd = !isPlaying && beatIdx >= beats.length - 1;
        root.classList.toggle('is-walkthrough-playing', isPlaying);
        narratorCard.classList.toggle('is-paused', !isPlaying);
        const lblEl = narratorStatePill.querySelector('.doc20b-narrator-state-label');
        if (isPlaying) {
          if (lblEl) lblEl.textContent = 'Playing';
          narratorHintEl.textContent = 'Click card or Space to pause · Drag to move';
        } else if (atEnd) {
          if (lblEl) lblEl.textContent = 'Finished';
          narratorHintEl.textContent = 'Click card or ▶ Play to replay · Drag to move';
        } else {
          if (lblEl) lblEl.textContent = 'Paused';
          narratorHintEl.textContent = 'Click card or Space to resume · Drag to move';
        }
      };

      const getActiveTargetElement = (beat, inColdOpen) => {
        if (!beat) return null;
        if (inColdOpen) {
          if (beat.phase === 'cold-open') {
            return spotlightInner.querySelector('.doc20b-spot-prompt-item.is-current') || spotlightInner;
          }
          if (beat.phase === 'cold-open-verdict') {
            return spotlightInner.querySelector('.doc20b-spot-verdict-box') || spotlightInner;
          }
        }
        if (beat.paraId) {
          return highlightSpans.get(beat.id) || paraElements.get(beat.paraId) || null;
        }
        return null;
      };

      const rectsOverlap = (a, b, margin = 2) => (
        a.left < b.right + margin &&
        a.right > b.left - margin &&
        a.top < b.bottom + margin &&
        a.bottom > b.top - margin
      );

      const updateTetherLine = (beat, inColdOpen) => {
        if (!narratorEnabled || !narratorOverlay.classList.contains('is-visible')) {
          tetherSvg.style.display = 'none';
          return;
        }
        const targetEl = getActiveTargetElement(beat, inColdOpen);
        if (!targetEl) {
          tetherSvg.style.display = 'none';
          return;
        }
        const tRect = targetEl.getBoundingClientRect();
        const cRect = narratorOverlay.getBoundingClientRect();
        const vh = window.innerHeight;
        const vw = window.innerWidth;

        if (tRect.width === 0 || tRect.height === 0 || tRect.bottom < 0 || tRect.top > vh || rectsOverlap(cRect, tRect, 0)) {
          tetherSvg.style.display = 'none';
          return;
        }

        const cCx = cRect.left + cRect.width * 0.5;
        const cCy = cRect.top + cRect.height * 0.5;
        const tx = Math.max(tRect.left + 8, Math.min(tRect.right - 8, cCx));
        const ty = Math.max(tRect.top + 6, Math.min(tRect.bottom - 6, cCy));
        const sx = Math.max(cRect.left, Math.min(cRect.right, tx));
        const sy = Math.max(cRect.top, Math.min(cRect.bottom, ty));

        if (tx < 0 || tx > vw || ty < 0 || ty > vh || Math.hypot(tx - sx, ty - sy) < 6) {
          tetherSvg.style.display = 'none';
          return;
        }

        const isWarm = beat.id === 'cold_p3' || beat.id === 'cold_20b' || !isPlaying;
        const lineColor = isWarm ? 'rgba(229, 169, 76, 0.56)' : 'rgba(92, 200, 230, 0.52)';
        const dotColor = isWarm ? 'rgba(229, 169, 76, 0.88)' : 'rgba(92, 200, 230, 0.85)';

        tetherLine.setAttribute('x1', sx.toFixed(1));
        tetherLine.setAttribute('y1', sy.toFixed(1));
        tetherLine.setAttribute('x2', tx.toFixed(1));
        tetherLine.setAttribute('y2', ty.toFixed(1));
        tetherLine.setAttribute('stroke', lineColor);
        tetherDot.setAttribute('cx', tx.toFixed(1));
        tetherDot.setAttribute('cy', ty.toFixed(1));
        tetherDot.setAttribute('fill', dotColor);
        tetherSvg.style.display = 'block';
      };

      const positionNarratorNearTarget = (beat, inColdOpen, instant = false) => {
        if (!narratorEnabled || !narratorOverlay.classList.contains('is-visible')) {
          tetherSvg.style.display = 'none';
          return;
        }

        if (instant) narratorOverlay.classList.add('is-instant');
        else narratorOverlay.classList.remove('is-instant');

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const sp = getChapterSidePanel();
        const sidebarOffset = (!inColdOpen && sp && sp.isOpen && vw >= 860)
          ? ((sp.element?.offsetWidth || sp.width || 320) + 12)
          : 12;

        const cardW = narratorOverlay.offsetWidth || Math.min(470, vw - sidebarOffset - 12);
        const cardH = narratorOverlay.offsetHeight || 104;
        const minLeft = sidebarOffset;
        const padRight = 12;
        const minTop = inColdOpen ? 10 : 64;
        const maxBottom = vh - 76;
        const gap = 14;

        const clampX = (x) => Math.max(minLeft, Math.min(vw - cardW - padRight, x));
        const clampY = (y) => Math.max(8, Math.min(vh - cardH - 8, y));

        if (userPinnedPos) {
          narratorOverlay.style.left = `${Math.round(clampX(userPinnedPos.x))}px`;
          narratorOverlay.style.top = `${Math.round(clampY(userPinnedPos.y))}px`;
          updateTetherLine(beat, inColdOpen);
          return;
        }

        const targetEl = getActiveTargetElement(beat, inColdOpen);
        if (!targetEl) {
          narratorOverlay.style.left = `${Math.round(clampX(minLeft + (vw - minLeft - padRight - cardW) * 0.5))}px`;
          narratorOverlay.style.top = `${minTop}px`;
          tetherSvg.style.display = 'none';
          return;
        }

        const tRect = targetEl.getBoundingClientRect();
        const alignX = clampX(tRect.left + Math.min(tRect.width * 0.5, 220) - cardW * 0.5);

        const candAbove = { x: alignX, y: tRect.top - cardH - gap, ok: (tRect.top - cardH - gap) >= minTop };
        const candBelow = { x: alignX, y: tRect.bottom + gap, ok: (tRect.bottom + gap + cardH) <= maxBottom };
        const candRight = {
          x: tRect.right + gap,
          y: Math.max(minTop, Math.min(maxBottom - cardH, tRect.top + (tRect.height - cardH) * 0.5)),
          ok: (tRect.right + gap + cardW) <= vw - padRight
        };
        const candLeft = {
          x: tRect.left - cardW - gap,
          y: Math.max(minTop, Math.min(maxBottom - cardH, tRect.top + (tRect.height - cardH) * 0.5)),
          ok: (tRect.left - gap - cardW) >= minLeft
        };

        const order = (inColdOpen && beat.phase === 'cold-open')
          ? [candBelow, candRight, candLeft, candAbove]
          : [candAbove, candBelow, candRight, candLeft];

        let chosen = null;
        for (const c of order) {
          const box = { left: c.x, top: c.y, right: c.x + cardW, bottom: c.y + cardH };
          if (c.ok && !rectsOverlap(box, tRect, 6)) {
            chosen = c;
            break;
          }
        }

        if (!chosen) {
          const spaceAbove = Math.max(0, tRect.top - minTop);
          const spaceBelow = Math.max(0, maxBottom - tRect.bottom);
          chosen = spaceBelow >= spaceAbove
            ? { x: alignX, y: Math.max(tRect.bottom + 8, maxBottom - cardH) }
            : { x: alignX, y: minTop };
        }

        narratorOverlay.style.left = `${Math.round(clampX(chosen.x))}px`;
        narratorOverlay.style.top = `${Math.round(clampY(chosen.y))}px`;
        updateTetherLine(beat, inColdOpen);
      };

      const scheduleReposition = (instant = true) => {
        if (repositionRafId) cancelAnimationFrame(repositionRafId);
        repositionRafId = requestAnimationFrame(() => {
          repositionRafId = null;
          if (!root.isConnected || dragState?.moved) return;
          const beat = beats[beatIdx];
          positionNarratorNearTarget(beat, isCurrentlyColdOpen(beat), instant);
        });
      };

      let lastNarratorKey = '';
      const renderNarratorForBeat = (beat, inColdOpen, forceStaticHide = false) => {
        const msg = beat?.narrator || beat?.directorNote || '';
        const shouldShow = Boolean(narratorEnabled && msg && !forceStaticHide);

        if (!shouldShow) {
          narratorOverlay.classList.remove('is-visible', 'is-popping');
          tetherSvg.style.display = 'none';
          lastNarratorKey = '';
          return;
        }

        const isPlayful = beat.id === 'cold_p3' || beat.id === 'cold_20b';
        narratorCard.classList.toggle('is-playful', isPlayful);
        narratorTagEl.textContent = beat.narratorTag || beat.badge || '🎙️ Narrator';
        narratorTextEl.textContent = msg;
        syncCardPlayState();

        const key = `${beat.id}:${inColdOpen ? '1' : '0'}`;
        narratorOverlay.classList.add('is-visible');
        if (lastNarratorKey !== key) {
          lastNarratorKey = key;
          narratorOverlay.classList.remove('is-popping');
          void narratorOverlay.offsetWidth;
          narratorOverlay.classList.add('is-popping');
        }

        positionNarratorNearTarget(beat, inColdOpen, true);
        requestAnimationFrame(() => {
          positionNarratorNearTarget(beat, inColdOpen, false);
        });
      };

      let lastSpotlightBeatId = null;
      const renderSpotlightForBeat = (beat) => {
        const isCold = isCurrentlyColdOpen(beat);
        syncSidebarForSpotlight(isCold);
        spotlightStage.style.display = isCold ? 'flex' : 'none';
        if (!isCold) {
          lastSpotlightBeatId = null;
          return;
        }
        if (lastSpotlightBeatId === beat.id) return;
        lastSpotlightBeatId = beat.id;

        spotlightInner.innerHTML = '';

        spotlightInner.appendChild(makeElement('div', { className: 'doc20b-spot-topbar' }, [
          makeElement('div', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--d20-accent)' } },
            `${meta.recordedDate} • ${meta.model} (Google Search Grounded)`
          ),
          makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } }, [
            makeElement('button', {
              className: 'doc20b-btn',
              style: { padding: '4px 10px', fontSize: '11px' },
              title: 'Toggle Light / Dark Theme',
              onclick: () => globalThis._activeDocumentReader?.toggleTheme?.()
            }, '🌓 Theme'),
            makeElement('button', {
              className: 'doc20b-btn',
              style: { padding: '4px 11px', fontSize: '11px' },
              onclick: () => {
                const firstDetailIdx = beats.findIndex(b => b.phase === 'highlight');
                if (firstDetailIdx !== -1) jumpToBeat(firstDetailIdx, false, true);
              }
            }, 'Exit to Full Page ✕')
          ])
        ]));

        if (beat.phase === 'cold-open') {
          const curPromptNum = beat.promptIndex || 1;
          spotlightInner.appendChild(makeElement('div', { style: { textAlign: 'center', marginBottom: '2px' } }, [
            makeElement('h2', {
              style: { margin: '0 0 4px 0', fontFamily: "'Newsreader', Georgia, serif", fontSize: 'clamp(1.4rem, 2.55vw, 2rem)', fontWeight: '600', color: 'var(--d20-text-strong)' }
            }, 'Just These Three Prompts — Asked in Order'),
            makeElement('div', { style: { fontSize: '12.5px', color: 'var(--d20-text-subtle)' } },
              'Nothing about Rob Brown’s name, nothing suggesting billions.'
            )
          ]));

          const stack = makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } });
          for (let i = 1; i <= curPromptNum; i++) {
            const turn = turns[i - 1];
            if (!turn) continue;
            const isCur = i === curPromptNum;
            const isRamblyPrompt = i === 3;
            stack.appendChild(makeElement('div', {
              className: `doc20b-spot-prompt-item ${isCur ? 'is-current' : 'is-prior'}${isCur && isRamblyPrompt ? ' is-rambly' : ''}`
            }, [
              makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                makeElement('span', {
                  style: { fontFamily: "'JetBrains Mono', monospace", fontSize: isCur ? '11px' : '10px', fontWeight: '800', color: isCur && isRamblyPrompt ? 'var(--d20-warm)' : 'var(--d20-accent)', letterSpacing: '0.08em' }
                }, `PROMPT 0${turn.index} OF 03 • ${turn.shortTitle.toUpperCase()}`),
                isCur && isRamblyPrompt ? makeElement('span', {
                  style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', fontWeight: '700', background: 'var(--d20-warm-bg)', color: 'var(--d20-warm-strong)', border: '1px solid var(--d20-warm-border)', padding: '2px 8px', borderRadius: '12px' }
                }, '🎙️ Unedited voice dictation — forgive the rambliness!') : makeElement('span', {
                  style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: 'var(--d20-text-muted)' }
                }, turn.timestamp)
              ]),
              makeElement('p', { className: 'doc20b-spot-prompt-text' + (isCur ? (turn.prompt.length <= 60 ? ' is-short-spot' : (turn.prompt.length <= 125 ? ' is-med-spot' : '')) : '') }, `“${turn.prompt}”`),
              isCur ? makeElement('div', {
                style: { fontSize: '12px', color: isRamblyPrompt ? 'var(--d20-warm-strong)' : 'var(--d20-accent)', fontWeight: '700', paddingTop: '4px', borderTop: '1px solid var(--d20-border)' }
              }, `↳ ${promptContextHints[i] || turn.shortCaption}`) : null
            ]));
          }
          spotlightInner.appendChild(stack);
        } else if (beat.phase === 'cold-open-verdict') {
          spotlightInner.appendChild(makeElement('div', {
            style: { display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }
          }, turns.map(t => makeElement('span', {
            style: {
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              background: 'var(--d20-surface)',
              border: '1px solid var(--d20-border)',
              borderRadius: '14px',
              padding: '3px 10px',
              color: 'var(--d20-text-subtle)'
            }
          }, `0${t.index}: ${t.shortTitle}`))));

          const verdictBox = makeElement('div', { className: 'doc20b-spot-verdict-box' }, [
            makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' } }, [
              makeElement('span', {
                style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--d20-warm)' }
              }, 'Those three unprimed questions led straight to this:'),
              makeElement('span', {
                style: { fontFamily: "'Newsreader', Georgia, serif", fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)', fontWeight: '700', color: 'var(--d20-warm-strong)', lineHeight: '1' }
              }, '~$20 Billion')
            ]),
            makeElement('blockquote', { className: 'doc20b-spot-quote-huge' }, [
              '“For a software interaction designer like Rob Brown—whose tools sit invisibly beneath highways, bridges, and web browsers—',
              makeElement('mark', {}, 'he probably captured less than 0.01% of the value he created, leaving roughly $20 billion on the table for the rest of the world to enjoy.'),
              '”'
            ]),
            makeElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', paddingTop: '10px', borderTop: '1px solid var(--d20-border)', fontSize: '13px', color: 'var(--d20-text-subtle)' }
            }, [
              makeElement('span', {}, `— ${meta.model} (${meta.platform}) • Non-market economic & social surplus (2026 dollars)`),
              makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11.5px', color: 'var(--d20-accent)', fontWeight: '700' } }, 'Up next: all the logic it used to get there →')
            ])
          ]);
          spotlightInner.appendChild(verdictBox);
        }

        positionNarratorNearTarget(beat, true, true);
        requestAnimationFrame(() => {
          const curEl = getActiveTargetElement(beat, true);
          if (curEl && beat.phase === 'cold-open') {
            const sr = spotlightStage.getBoundingClientRect();
            const er = curEl.getBoundingClientRect();
            if (er.bottom + 150 > sr.bottom) {
              spotlightStage.scrollTo({ top: spotlightStage.scrollTop + (er.bottom + 160 - sr.bottom), behavior: 'smooth' });
            }
          }
          positionNarratorNearTarget(beat, true, false);
        });
      };

      // 6. The 3 Prompts Row (On Main Page)
      const promptCards = new Map();
      const promptsGrid = makeElement('section', { className: 'doc20b-prompts-grid' });
      turns.forEach((t) => {
        const pCard = makeElement('div', {
          className: 'doc20b-prompt-card',
          onclick: () => {
            const targetIdx = beats.findIndex(b => b.turnIndex === t.index);
            if (targetIdx !== -1) jumpToBeat(targetIdx, true);
          }
        }, [
          makeElement('div', { className: 'doc20b-prompt-num' }, [
            makeElement('span', {}, `PROMPT 0${t.index}`),
            makeElement('span', { style: { color: 'var(--d20-text-muted)', fontWeight: '500' } }, t.timestamp.split('•')[0].trim())
          ]),
          makeElement('div', { className: 'doc20b-prompt-caption' }, t.shortTitle + ' — ' + t.shortCaption),
          makeElement('div', { className: 'doc20b-prompt-quote-wrap' }, makeElement('p', { className: 'doc20b-prompt-quote ' + (t.prompt.length <= 60 ? 'is-short-prompt' : (t.prompt.length <= 125 ? 'is-med-prompt' : 'is-long-prompt')) }, `"${t.prompt}"`))
        ]);
        promptCards.set(t.index, pCard);
        promptsGrid.appendChild(pCard);
      });
      root.appendChild(promptsGrid);

      // 7. Hero Split
      let verdictHeroCard, verdictNumberEl, verdictQuoteEl, heroSplitEl;
      const barFillEls = [];

      const destroyVideoPlayer = () => {
        if (ytPollTimer) { clearInterval(ytPollTimer); ytPollTimer = null; }
        if (activeYtPlayer && typeof activeYtPlayer.destroy === 'function') {
          try { activeYtPlayer.destroy(); } catch (e) {}
        }
        activeYtPlayer = null;
      };

      const buildHeroSection = () => {
        const verdictCard = makeElement('div', { className: 'doc20b-verdict-hero' }, [
          makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } }, [
            makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' } }, [
              makeElement('span', {
                style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--d20-warm)' }
              }, 'This is what those 3 prompts led to:'),
              verdictNumberEl = makeElement('div', {
                className: 'doc20b-verdict-number',
                style: { fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }
              }, '~$20 Billion')
            ]),
            verdictQuoteEl = makeElement('blockquote', {
              className: 'doc20b-verdict-quote'
            }, '“For a software interaction designer like Rob Brown—whose tools sit invisibly beneath highways, bridges, and web browsers—he probably captured less than 0.01% of the value he created, leaving roughly $20 billion on the table for the rest of the world to enjoy.”')
          ]),
          makeElement('div', { className: 'doc20b-mini-bars' }, turns[2].verdictRows.map((vr, idx) => {
            const barColorVar = idx === 0 ? 'var(--dr-accent)' : (idx === 1 ? 'var(--dr-amber)' : 'var(--dr-purple)');
            const fill = makeElement('div', {
              className: 'doc20b-bar-fill',
              style: { width: `${vr.pct}%`, background: barColorVar }
            });
            barFillEls.push({ el: fill, pct: vr.pct });
            return makeElement('div', { className: 'doc20b-bar-row' }, [
              makeElement('div', { className: 'doc20b-bar-meta' }, [
                makeElement('span', {}, vr.invention),
                makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", color: barColorVar } }, vr.value)
              ]),
              makeElement('div', { className: 'doc20b-bar-track' }, fill)
            ]);
          }))
        ]);
        verdictHeroCard = verdictCard;

        const videoFrameHost = makeElement('div', { style: { width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' } });
        let expandBtn, zoomOutBtn, zoomInBtn, zoomReadoutEl, customTransportEl, vPlayPauseBtn, vScrubberEl, vTimeEl, vPanWrapEl, vPanSliderEl, videoInnerEl;

        const setVideoExpanded = (next) => {
          videoExpanded = Boolean(next);
          if (heroSplitEl) {
            heroSplitEl.classList.toggle('is-video-expanded', videoExpanded);
          }
          if (expandBtn) {
            expandBtn.textContent = videoExpanded ? '⤡ Split' : '⤢ Wide';
            expandBtn.title = videoExpanded ? 'Restore split view with $20B summary' : 'Expand video smoothly across both columns';
          }
        };

        const applyVideoZoom = () => {
          const z = zoomLevels[zoomIdx] || 1.0;
          const pct = Math.round(z * 100);
          if (zoomReadoutEl) zoomReadoutEl.textContent = `${pct}%`;
          if (zoomOutBtn) zoomOutBtn.disabled = zoomIdx <= 0;
          if (zoomInBtn) zoomInBtn.disabled = zoomIdx >= zoomLevels.length - 1;

          if (videoInnerEl) {
            const extraW = (z - 1) * 100;
            const extraH = (z - 1) * 100;
            videoInnerEl.style.width = `${pct}%`;
            videoInnerEl.style.height = `${pct}%`;
            videoInnerEl.style.left = `-${extraW.toFixed(2)}%`;
            videoInnerEl.style.top = `-${(extraH * panYFrac).toFixed(2)}%`;
          }

          if (customTransportEl) {
            customTransportEl.classList.toggle('is-visible', zoomIdx > 0);
          }
          if (vPanWrapEl) {
            vPanWrapEl.style.display = zoomIdx > 0 ? 'inline-flex' : 'none';
          }
        };

        const zoomCluster = makeElement('div', { className: 'doc20b-zoom-cluster' }, [
          zoomOutBtn = makeElement('button', {
            className: 'doc20b-btn doc20b-btn-icon',
            title: 'Zoom out (show full video)',
            disabled: true,
            onclick: () => {
              if (zoomIdx > 0) {
                zoomIdx--;
                applyVideoZoom();
              }
            }
          }, makeMagSvg(false)),
          zoomReadoutEl = makeElement('span', { className: 'doc20b-zoom-readout' }, '100%'),
          zoomInBtn = makeElement('button', {
            className: 'doc20b-btn doc20b-btn-icon',
            title: 'Zoom in on page (crops talking face on the left, up to 50%)',
            onclick: () => {
              if (zoomIdx < zoomLevels.length - 1) {
                zoomIdx++;
                if (!videoExpanded) setVideoExpanded(true);
                applyVideoZoom();
              }
            }
          }, makeMagSvg(true))
        ]);

        expandBtn = makeElement('button', {
          className: 'doc20b-btn',
          title: 'Expand video smoothly across both columns',
          onclick: () => setVideoExpanded(!videoExpanded)
        }, '⤢ Wide');

        const getSavedOverrideId = () => {
          try { return localStorage.getItem(this.VIDEO_OVERRIDE_KEY) || ''; } catch (e) { return ''; }
        };

        const renderVideoSlot = () => {
          destroyVideoPlayer();
          videoFrameHost.innerHTML = '';
          const activeId = this._extractYouTubeId(videoCfg.youtubeId) || this._extractYouTubeId(getSavedOverrideId());

          if (activeId) {
            const viewport = makeElement('div', { className: 'doc20b-video-viewport' });
            videoInnerEl = makeElement('div', { className: 'doc20b-video-inner' });
            viewport.appendChild(videoInnerEl);

            vPlayPauseBtn = makeElement('button', {
              className: 'doc20b-btn primary',
              style: { minWidth: '78px', justifyContent: 'center' },
              onclick: () => {
                if (!activeYtPlayer?.isReady) return;
                if (activeYtPlayer.isPlaying()) activeYtPlayer.pause();
                else activeYtPlayer.play();
              }
            }, '▶ Play');

            vScrubberEl = makeElement('input', {
              type: 'range',
              className: 'doc20b-video-scrubber',
              min: '0',
              max: '100',
              value: '0',
              step: '0.5'
            });
            vScrubberEl.addEventListener('pointerdown', () => { isScrubbingVideo = true; });
            vScrubberEl.addEventListener('pointerup', () => {
              isScrubbingVideo = false;
              if (activeYtPlayer?.isReady) activeYtPlayer.seekTo(parseFloat(vScrubberEl.value) || 0);
            });
            vScrubberEl.addEventListener('change', () => {
              if (activeYtPlayer?.isReady) activeYtPlayer.seekTo(parseFloat(vScrubberEl.value) || 0);
            });

            vTimeEl = makeElement('span', { style: { minWidth: '76px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' } }, '0:00 / 0:00');

            vPanSliderEl = makeElement('input', {
              type: 'range',
              className: 'doc20b-video-pan-slider',
              min: '0',
              max: '1',
              step: '0.02',
              value: String(panYFrac),
              title: 'Shift cropped video vertically (top ↔ bottom)',
              oninput: (e) => {
                panYFrac = parseFloat(e.target.value) || 0;
                applyVideoZoom();
              }
            });
            vPanWrapEl = makeElement('label', { className: 'doc20b-video-pan-wrap', style: { display: 'none' } }, [
              makeElement('span', {}, '⇕'),
              vPanSliderEl
            ]);

            customTransportEl = makeElement('div', { className: 'doc20b-video-transport' }, [
              vPlayPauseBtn,
              vScrubberEl,
              vTimeEl,
              vPanWrapEl
            ]);

            videoFrameHost.append(viewport, customTransportEl);
            applyVideoZoom();

            const PlayerCtor = (typeof VideoPlayer !== 'undefined') ? VideoPlayer : (globalThis.VideoPlayer || null);
            if (PlayerCtor) {
              activeYtPlayer = new PlayerCtor({
                container: videoInnerEl,
                playerType: 'youtube',
                videoId: activeId,
                autoplay: 0,
                controls: 1
              }, (evt) => {
                if (evt.type === 'play') {
                  vPlayPauseBtn.textContent = '⏸ Pause';
                  if (!videoExpanded) setVideoExpanded(true);
                } else if (evt.type === 'pause' || evt.type === 'end') {
                  vPlayPauseBtn.textContent = '▶ Play';
                } else if (evt.type === 'ready') {
                  const dur = activeYtPlayer?.getDuration?.() || 0;
                  if (dur > 0) {
                    vScrubberEl.max = String(dur);
                    vTimeEl.textContent = `0:00 / ${formatSec(dur)}`;
                  }
                }
              });

              ytPollTimer = setInterval(() => {
                if (!activeYtPlayer?.isReady || !root.isConnected) return;
                const dur = activeYtPlayer.getDuration() || 0;
                const cur = activeYtPlayer.getCurrentRawTime() || 0;
                if (dur > 0) {
                  vScrubberEl.max = String(dur);
                  if (!isScrubbingVideo) vScrubberEl.value = String(Math.min(dur, cur));
                  vTimeEl.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
                  vPlayPauseBtn.textContent = activeYtPlayer.isPlaying() ? '⏸ Pause' : '▶ Play';
                }
              }, 250);
            } else {
              videoInnerEl.appendChild(makeElement('iframe', {
                src: `https://www.youtube-nocookie.com/embed/${activeId}?rel=0&modestbranding=1`,
                title: videoCfg.title,
                style: { width: '100%', height: '100%', border: 'none', display: 'block' },
                allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                allowFullscreen: true
              }));
            }

            if (!videoCfg.youtubeId) {
              videoFrameHost.appendChild(makeElement('div', {
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--d20-text-muted)', fontFamily: "'JetBrains Mono', monospace" }
              }, [
                makeElement('span', {}, `Preview ID: ${activeId}`),
                makeElement('button', {
                  className: 'doc20b-btn',
                  style: { padding: '2px 8px', fontSize: '10.5px' },
                  onclick: () => {
                    try { localStorage.removeItem(this.VIDEO_OVERRIDE_KEY); } catch (e) {}
                    renderVideoSlot();
                  }
                }, 'Clear')
              ]));
            }
            return;
          }

          const urlInput = makeElement('input', {
            type: 'text',
            placeholder: 'Paste YouTube URL or 11-char ID to load here...',
            style: {
              width: '100%',
              maxWidth: '340px',
              padding: '7px 10px',
              borderRadius: '8px',
              border: '1px solid var(--d20-border-strong)',
              background: 'var(--d20-surface)',
              color: 'var(--d20-text-strong)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11.5px',
              outline: 'none'
            }
          });

          const placeholderFrame = makeElement('div', { className: 'doc20b-video-frame' }, [
            makeElement('div', {
              style: {
                width: '44px', height: '44px', borderRadius: '50%',
                background: 'var(--d20-surface)', border: '1px solid var(--d20-border-strong)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', color: 'var(--d20-accent)'
              }
            }, '▶'),
            makeElement('div', { style: { fontWeight: '700', fontSize: '13.5px', color: 'var(--d20-text-strong)' } }, 'Companion Video Placeholder Ready'),
            makeElement('div', { style: { fontSize: '11.5px', color: 'var(--d20-text-muted)', maxWidth: '340px', lineHeight: '1.45' } },
              'Once uploaded to YouTube, paste the link below to preview immediately — or drop the ID into CadNonMarket20BData.VIDEO_CONFIG.youtubeId.'
            ),
            makeElement('div', { style: { display: 'flex', gap: '6px', width: '100%', maxWidth: '380px', justifyContent: 'center' } }, [
              urlInput,
              makeElement('button', {
                className: 'doc20b-btn primary',
                style: { padding: '6px 12px', fontSize: '11px' },
                onclick: () => {
                  const parsed = this._extractYouTubeId(urlInput.value);
                  if (!parsed) {
                    urlInput.style.borderColor = '#dc2626';
                    return;
                  }
                  try { localStorage.setItem(this.VIDEO_OVERRIDE_KEY, parsed); } catch (e) {}
                  renderVideoSlot();
                }
              }, 'Attach')
            ])
          ]);
          videoFrameHost.appendChild(placeholderFrame);
        };
        renderVideoSlot();

        const videoPanel = makeElement('div', { className: 'doc20b-video-panel' }, [
          makeElement('div', { className: 'doc20b-video-controls-bar' }, [
            makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0', flex: '1 1 200px' } }, [
              makeElement('strong', { style: { fontSize: '14px', color: 'var(--d20-text-strong)' } }, videoCfg.title),
              makeElement('span', { style: { fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace", color: 'var(--d20-accent)', fontWeight: '700' } }, videoCfg.recordedDate)
            ]),
            makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' } }, [
              zoomCluster,
              expandBtn
            ])
          ]),
          videoFrameHost,
          makeElement('div', { style: { fontSize: '12px', color: 'var(--d20-text-muted)', lineHeight: '1.45' } }, videoCfg.caption)
        ]);

        heroSplitEl = makeElement('section', { className: 'doc20b-hero-split' }, [verdictCard, videoPanel]);
        return heroSplitEl;
      };
      root.appendChild(buildHeroSection());

      // 8. Acts I, II, III Transcript Cards with Highlightable Spans
      const turnCards = new Map();
      const paraElements = new Map();
      const highlightSpans = new Map();

      const actsStack = makeElement('section', { className: 'doc20b-acts-stack' });
      turns.forEach((turn) => {
        const turnBeats = beats.filter(b => b.turnIndex === turn.index);
        const actBody = makeElement('div', { className: 'doc20b-act-body' });

        actBody.appendChild(makeElement('div', { className: 'doc20b-prompt-banner' }, [
          makeElement('div', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', fontWeight: '800', color: 'var(--d20-accent)', textTransform: 'uppercase', marginBottom: '3px' } }, `Prompt 0${turn.index} • ${turn.shortCaption}`),
          makeElement('div', {}, `"${turn.prompt}"`)
        ]));

        turn.paragraphs.forEach((para) => {
          if (para.type === 'verdict-table') {
            const tbl = makeElement('table', { className: 'doc20b-verdict-table doc20b-dimmable' }, [
              makeElement('thead', {}, makeElement('tr', {}, [
                makeElement('th', {}, 'Invention'),
                makeElement('th', {}, 'Valuation Mechanism'),
                makeElement('th', {}, 'Speculative Value')
              ])),
              makeElement('tbody', {}, [
                ...turn.verdictRows.map((vr, idx) => {
                  const valColor = idx === 0 ? 'var(--dr-accent)' : (idx === 1 ? 'var(--dr-amber)' : 'var(--dr-purple)');
                  return makeElement('tr', {}, [
                    makeElement('td', { style: { fontWeight: '700' } }, vr.invention),
                    makeElement('td', {}, vr.mechanism),
                    makeElement('td', { style: { fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: valColor } }, vr.value)
                  ]);
                }),
                makeElement('tr', {}, [
                  makeElement('td', {}, 'Total Non-Market Value'),
                  makeElement('td', {}, '2026 dollars (economic & social surplus)'),
                  makeElement('td', { style: { fontFamily: "'JetBrains Mono', monospace" } }, '~$20 billion')
                ])
              ])
            ]);
            actBody.appendChild(tbl);
            return;
          }

          const clsMap = {
            h3: 'doc20b-prose-h3 doc20b-dimmable',
            li: 'doc20b-prose-li doc20b-dimmable',
            subli: 'doc20b-prose-subli doc20b-dimmable',
            p: 'doc20b-prose-p doc20b-dimmable'
          };
          const tagName = para.type === 'h3' ? 'h3' : 'p';
          const pEl = makeElement(tagName, { className: clsMap[para.type] || 'doc20b-prose-p doc20b-dimmable' });

          const matchingBeats = turnBeats.filter(b => b.paraId === para.id && b.phrase);
          if (matchingBeats.length > 0) {
            const b = matchingBeats[0];
            const pos = para.text.indexOf(b.phrase);
            if (pos !== -1) {
              if (pos > 0) pEl.appendChild(document.createTextNode(para.text.slice(0, pos)));
              const hlSpan = makeElement('span', {
                className: 'doc20b-hl-span',
                title: 'Click to focus this highlight in the sequence',
                onclick: () => {
                  const idx = beats.findIndex(x => x.id === b.id);
                  if (idx !== -1) jumpToBeat(idx, false);
                }
              }, b.phrase);
              highlightSpans.set(b.id, hlSpan);
              pEl.appendChild(hlSpan);
              const rest = para.text.slice(pos + b.phrase.length);
              if (rest) pEl.appendChild(document.createTextNode(rest));
            } else {
              pEl.textContent = para.text;
            }
          } else {
            pEl.textContent = para.text;
          }

          paraElements.set(para.id, pEl);
          actBody.appendChild(pEl);
        });

        if (Array.isArray(turn.sources) && turn.sources.length > 0) {
          actBody.appendChild(makeElement('div', { className: 'doc20b-sources-row' }, [
            makeElement('span', {}, 'Google Search sources:'),
            ...turn.sources.map(s => makeElement('span', { className: 'doc20b-source-chip' }, s))
          ]));
        }

        const actCard = makeElement('article', {
          className: 'doc20b-act-card',
          id: `doc20b-act-${turn.index}`
        }, [
          makeElement('div', { className: 'doc20b-act-header' }, [
            makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' } }, [
              makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: '800', color: 'var(--d20-accent)' } }, turn.actLabel),
              makeElement('strong', { style: { fontSize: '14.5px', color: 'var(--d20-text-strong)' } }, turn.shortTitle)
            ]),
            makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--d20-text-muted)' } }, `${meta.model} • ${turn.timestamp}`)
          ]),
          actBody
        ]);
        turnCards.set(turn.index, actCard);
        actsStack.appendChild(actCard);
      });
      root.appendChild(actsStack);

      container.appendChild(root);

      // =========================================================================
      // Playback, Exact Progress Timer & Visual Toggle Engine
      // =========================================================================
      const syncPlayButton = () => {
        const atEnd = !isPlaying && beatIdx >= beats.length - 1;
        segPlayBtn.classList.toggle('is-active-play', isPlaying);
        segPauseBtn.classList.toggle('is-active-pause', !isPlaying);
        segPlayBtn.textContent = isPlaying ? '▶ Playing' : (atEnd ? '▶ Replay' : '▶ Play');
        segPauseBtn.textContent = isPlaying ? '⏸ Pause' : '⏸ Paused';
        syncCardPlayState();
      };

      const stopBeatTimers = () => {
        if (timerId) { clearTimeout(timerId); timerId = null; }
        if (progressRafId) { cancelAnimationFrame(progressRafId); progressRafId = null; }
      };

      const tickProgressBar = () => {
        if (!isPlaying || !root.isConnected) return;
        const elapsed = beatElapsedMs + (performance.now() - beatStartMs);
        const pct = Math.max(0, Math.min(100, (elapsed / Math.max(100, beatTargetMs)) * 100));
        narratorProgressEl.style.width = `${pct.toFixed(1)}%`;
        progressRafId = requestAnimationFrame(tickProgressBar);
      };

      const syncBeatTargetFromSpeed = () => {
        const beat = beats[beatIdx];
        const nextTarget = Math.max(1200, Math.round((beat?.durationMs || 6500) / speedMult));
        if (isPlaying) {
          const curElapsed = beatElapsedMs + (performance.now() - beatStartMs);
          const frac = Math.min(0.99, curElapsed / Math.max(100, beatTargetMs));
          beatTargetMs = nextTarget;
          beatElapsedMs = frac * beatTargetMs;
          beatStartMs = performance.now();
          scheduleNext(false);
        } else {
          const frac = Math.min(1, beatElapsedMs / Math.max(100, beatTargetMs));
          beatTargetMs = nextTarget;
          beatElapsedMs = frac * beatTargetMs;
        }
      };

      const applyBeat = (idx, scrollToTarget = false, hideNarratorStatic = false) => {
        beatIdx = Math.max(0, Math.min(beats.length - 1, idx));
        const beat = beats[beatIdx];

        beatElapsedMs = 0;
        beatTargetMs = Math.max(1200, Math.round((beat.durationMs || 6500) / speedMult));
        narratorProgressEl.style.width = '0%';

        if (beat.phase === 'highlight') {
          spotlightDismissed = true;
        }

        beatBadgeEl.textContent = `${beatIdx + 1}/${beats.length}`;
        progressFillEl.style.width = `${Math.round(((beatIdx + 1) / beats.length) * 100)}%`;

        const inColdOpen = isCurrentlyColdOpen(beat);
        btnSkipToDetails.textContent = inColdOpen ? 'Skip → Details ↓' : '$20B Verdict ↓';

        renderSpotlightForBeat(beat);
        renderNarratorForBeat(beat, inColdOpen, hideNarratorStatic);

        promptCards.forEach((c, pIdx) => {
          const isPromptBeat = (beat.phase === 'cold-open' && beat.promptIndex === pIdx) ||
                               (beat.phase === 'highlight' && beat.turnIndex === pIdx);
          c.classList.toggle('is-lit', isPromptBeat);
          c.classList.toggle('is-dimmed', beat.phase === 'cold-open' && beat.promptIndex !== pIdx);
        });

        const verdictLit = beat.phase === 'cold-open-verdict' || (beat.turnIndex === 3 && (beat.paraId === 't3_p1' || beat.paraId === 't3_p7'));
        verdictHeroCard.classList.toggle('is-lit', verdictLit);
        verdictQuoteEl.classList.toggle('is-lit-quote', beat.phase === 'cold-open-verdict');

        turnCards.forEach((card, tIdx) => {
          const activeThisTurn = beat.phase === 'highlight' && beat.turnIndex === tIdx;
          card.classList.toggle('is-active-turn', activeThisTurn);
          card.classList.toggle('has-active-highlight', activeThisTurn);
        });

        paraElements.forEach((el, pId) => {
          el.classList.toggle('is-focus-line', beat.phase === 'highlight' && beat.paraId === pId);
        });

        highlightSpans.forEach((sp, bId) => {
          if (beat.id === bId) {
            sp.classList.remove('is-lit-hl');
            void sp.offsetWidth;
            sp.classList.add('is-lit-hl');
          } else {
            sp.classList.remove('is-lit-hl');
          }
        });

        if (scrollToTarget && !inColdOpen) {
          if (beat.phase === 'cold-open' || beat.phase === 'cold-open-verdict') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (beat.paraId && paraElements.has(beat.paraId)) {
            paraElements.get(beat.paraId).scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          setTimeout(() => positionNarratorNearTarget(beats[beatIdx], isCurrentlyColdOpen(beats[beatIdx]), false), 460);
        } else {
          positionNarratorNearTarget(beat, inColdOpen, true);
        }
      };

      const scheduleNext = (resetElapsed = true) => {
        stopBeatTimers();
        if (!isPlaying || !root.isConnected) return;
        if (resetElapsed) beatElapsedMs = 0;
        beatStartMs = performance.now();
        const remaining = Math.max(80, beatTargetMs - beatElapsedMs);

        timerId = setTimeout(() => {
          if (!isPlaying || !root.isConnected) return;
          if (beatIdx < beats.length - 1) {
            const nextBeat = beats[beatIdx + 1];
            const shouldScroll = nextBeat.phase === 'highlight';
            applyBeat(beatIdx + 1, shouldScroll);
            scheduleNext(true);
          } else {
            isPlaying = false;
            narratorProgressEl.style.width = '100%';
            stopBeatTimers();
            syncPlayButton();
            updateTetherLine(beats[beatIdx], isCurrentlyColdOpen(beats[beatIdx]));
          }
        }, remaining);

        progressRafId = requestAnimationFrame(tickProgressBar);
      };

      const setPlayingState = (shouldPlay) => {
        const targetPlay = Boolean(shouldPlay);
        if (targetPlay === isPlaying) {
          if (!isPlaying && beatIdx >= beats.length - 1) {
            replayColdOpen();
          }
          return;
        }
        if (!targetPlay) {
          beatElapsedMs = Math.min(beatTargetMs, beatElapsedMs + (performance.now() - beatStartMs));
          isPlaying = false;
          stopBeatTimers();
        } else {
          if (beatIdx >= beats.length - 1 && beatElapsedMs >= beatTargetMs - 120) {
            spotlightDismissed = false;
            beatIdx = 0;
            isPlaying = true;
            applyBeat(0, false);
            scheduleNext(true);
            syncPlayButton();
            return;
          }
          isPlaying = true;
          scheduleNext(false);
        }
        syncPlayButton();
        updateTetherLine(beats[beatIdx], isCurrentlyColdOpen(beats[beatIdx]));
      };

      const togglePlay = () => setPlayingState(!isPlaying);

      const stepBeat = (delta) => {
        isPlaying = false;
        stopBeatTimers();
        const next = Math.max(0, Math.min(beats.length - 1, beatIdx + delta));
        if (beats[next].phase !== 'highlight') spotlightDismissed = false;
        applyBeat(next, true);
        syncPlayButton();
      };

      const jumpToBeat = (idx, autoResume = false, hideNarratorStatic = false) => {
        stopBeatTimers();
        if (beats[idx]?.phase !== 'highlight') spotlightDismissed = false;
        applyBeat(idx, true, hideNarratorStatic);
        isPlaying = Boolean(autoResume);
        if (isPlaying) scheduleNext(true);
        syncPlayButton();
      };

      const replayColdOpen = () => {
        spotlightDismissed = false;
        lastSpotlightBeatId = null;
        jumpToBeat(0, true);
      };

      const jumpToTurn = (tNum) => {
        spotlightDismissed = true;
        const idx = beats.findIndex(b => b.turnIndex === tNum);
        if (idx !== -1) jumpToBeat(idx, false);
      };

      const onKey = (e) => {
        if (!root.isConnected) return;
        const tag = e.target?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
        if (e.key === ' ') {
          e.preventDefault();
          togglePlay();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepBeat(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepBeat(-1);
        } else if (e.key === 'Escape' && isCurrentlyColdOpen(beats[beatIdx])) {
          const firstDetailIdx = beats.findIndex(b => b.phase === 'highlight');
          if (firstDetailIdx !== -1) jumpToBeat(firstDetailIdx, false, true);
        }
      };

      const onViewportScroll = () => scheduleReposition(true);
      const onSafeAreaChange = () => setTimeout(() => scheduleReposition(false), 60);
      window.addEventListener('keydown', onKey);
      window.addEventListener('scroll', onViewportScroll, { passive: true });
      window.addEventListener('resize', onViewportScroll, { passive: true });
      window.addEventListener('layout-safe-area-change', onSafeAreaChange);
      spotlightStage.addEventListener('scroll', onViewportScroll, { passive: true });

      syncNarratorToggle();
      syncPlayButton();
      applyBeat(0, false);
      scheduleNext(true);

      const observer = new MutationObserver(() => {
        if (!document.body.contains(root)) {
          stopBeatTimers();
          destroyVideoPlayer();
          if (repositionRafId) cancelAnimationFrame(repositionRafId);
          window.removeEventListener('keydown', onKey);
          window.removeEventListener('scroll', onViewportScroll);
          window.removeEventListener('resize', onViewportScroll);
          window.removeEventListener('layout-safe-area-change', onSafeAreaChange);
          spotlightStage.removeEventListener('scroll', onViewportScroll);
          fixedTransport.remove();
          spotlightStage.remove();
          narratorOverlay.remove();
          tetherSvg.remove();
          restoreSidebarIfNeeded();
          restoreShell();
          observer.disconnect();
        }
      });
      observer.observe(container.parentNode || document.body, { childList: true, subtree: true });
    }
}

globalThis.CadNonMarket20BPage = CadNonMarket20BPage;
if (typeof module !== 'undefined' && module.exports) module.exports = CadNonMarket20BPage;
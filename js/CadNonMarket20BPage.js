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
        /* Light Archival Documentary Mode (scoped ONLY while #non-market-20b is mounted) */
        .cp-doc20b-shell-active {
          background-color: #f6f3ec !important;
          color: #181a1f !important;
          padding: 74px 20px 132px !important;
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
        .cp-doc20b-shell-active .dr-block-wrapper {
          margin: 0 !important;
          padding: 0 !important;
        }
        .cp-doc20b-shell-active .dr-block-wrapper:hover {
          background: transparent !important;
        }

        .doc20b-root {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: #1c1f24;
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
          border-bottom: 1px solid #dfd8cb;
        }
        .doc20b-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #0e7490;
          margin-bottom: 8px;
        }
        .doc20b-h1 {
          margin: 0 0 8px 0;
          font-family: 'Newsreader', 'Lora', Georgia, serif;
          font-size: clamp(1.9rem, 3.2vw, 2.75rem);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
          color: #14171c;
        }
        .doc20b-subtitle {
          margin: 0;
          font-size: 1.02rem;
          line-height: 1.55;
          color: #525866;
          max-width: 720px;
        }

        /* Ephemeral Top-Floating Narrator Overlay (Not baked into static prose) */
        @keyframes doc20b-narrator-pop {
          0% { opacity: 0; transform: translate(-50%, -8px) scale(0.985); }
          100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        .doc20b-narrator-overlay {
          position: fixed;
          top: 66px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100028;
          width: min(820px, calc(100vw - 24px));
          pointer-events: none;
          display: none;
        }
        .doc20b-narrator-overlay.in-spotlight {
          top: 14px;
        }
        .doc20b-narrator-overlay.is-visible {
          display: block;
          animation: doc20b-narrator-pop 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .doc20b-narrator-card {
          pointer-events: auto;
          background: rgba(15, 23, 42, 0.94);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1.5px solid rgba(56, 189, 248, 0.55);
          border-left: 5px solid #38bdf8;
          border-radius: 14px;
          padding: 11px 16px;
          box-shadow: 0 16px 40px rgba(7, 10, 19, 0.35), 0 0 22px rgba(56, 189, 248, 0.16);
          display: flex;
          flex-direction: column;
          gap: 4px;
          color: #f8fafc;
        }
        .doc20b-narrator-card.is-playful {
          border-color: rgba(251, 191, 36, 0.72);
          border-left-color: #fbbf24;
          box-shadow: 0 16px 42px rgba(7, 10, 19, 0.38), 0 0 24px rgba(251, 191, 36, 0.2);
        }
        .doc20b-narrator-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }
        .doc20b-narrator-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #7dd3fc;
        }
        .doc20b-narrator-card.is-playful .doc20b-narrator-tag {
          color: #fde047;
        }
        .doc20b-narrator-text {
          margin: 0;
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
          font-size: clamp(0.92rem, 1.45vw, 1.04rem);
          font-weight: 500;
          line-height: 1.45;
          color: #f8fafc;
        }
        .doc20b-narrator-close {
          background: transparent;
          border: 1px solid rgba(148, 163, 184, 0.35);
          color: #cbd5e1;
          border-radius: 10px;
          padding: 1px 7px;
          font-size: 10.5px;
          cursor: pointer;
          font-family: 'JetBrains Mono', monospace;
        }
        .doc20b-narrator-close:hover {
          color: #ffffff;
          border-color: #ffffff;
        }

        /* Always-On-Screen Fixed Transport & Pause Bar */
        .doc20b-fixed-transport {
          position: fixed;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100025;
          width: min(940px, calc(100vw - 24px));
          background: rgba(255, 253, 248, 0.96);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1.5px solid #0e7490;
          border-radius: 16px;
          padding: 9px 14px;
          box-shadow: 0 16px 46px rgba(17, 24, 39, 0.24), 0 0 0 3px rgba(14, 116, 144, 0.10);
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: #1c1f24;
          box-sizing: border-box;
        }
        .doc20b-transport-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 7px;
        }
        .doc20b-btn {
          background: #ffffff;
          color: #1f2937;
          border: 1px solid #d5cec0;
          border-radius: 20px;
          padding: 5px 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: all 0.16s ease;
          text-decoration: none;
        }
        .doc20b-btn:hover {
          border-color: #0e7490;
          color: #0e7490;
          background: #f0fdfa;
        }
        .doc20b-btn.primary {
          background: #0e7490;
          color: #ffffff;
          border-color: #0e7490;
          box-shadow: 0 4px 14px rgba(14, 116, 144, 0.28);
        }
        .doc20b-btn.primary:hover {
          background: #155e75;
          color: #ffffff;
        }
        .doc20b-btn.paused-state {
          background: #d97706;
          color: #ffffff;
          border-color: #b45309;
          box-shadow: 0 4px 14px rgba(217, 119, 6, 0.32);
        }
        .doc20b-btn.paused-state:hover {
          background: #b45309;
          color: #ffffff;
        }
        .doc20b-progress-track {
          width: 100%;
          height: 4px;
          background: #ece6da;
          border-radius: 4px;
          overflow: hidden;
        }
        .doc20b-progress-fill {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #0e7490, #d97706);
          transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .doc20b-beat-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          font-weight: 700;
          color: #0e7490;
          background: rgba(14, 116, 144, 0.09);
          border: 1px solid rgba(14, 116, 144, 0.25);
          padding: 2px 9px;
          border-radius: 12px;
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
          background: radial-gradient(circle at 50% 35%, #fffdf8 0%, #f1eadc 100%);
          padding: 112px 24px 124px;
          box-sizing: border-box;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: #14171c;
        }
        .doc20b-spotlight-inner {
          width: 100%;
          max-width: 940px;
          margin: auto 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: doc20b-spotlight-in 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-spot-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          border-bottom: 1px solid #dfd7c8;
          padding-bottom: 10px;
        }
        .doc20b-spot-prompt-item {
          background: #ffffff;
          border: 1.5px solid #dfd8cb;
          border-radius: 14px;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
          animation: doc20b-spotlight-in 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-spot-prompt-item.is-current {
          border: 2px solid #0e7490;
          padding: 20px 24px;
          box-shadow: 0 20px 50px rgba(14, 116, 144, 0.16), 0 0 0 4px rgba(14, 116, 144, 0.08);
        }
        .doc20b-spot-prompt-item.is-current.is-rambly {
          border-color: #d97706;
          box-shadow: 0 20px 50px rgba(217, 119, 6, 0.14), 0 0 0 4px rgba(245, 158, 11, 0.08);
        }
        .doc20b-spot-prompt-item.is-prior {
          opacity: 0.62;
          background: #faf7f0;
          padding: 10px 16px;
        }
        .doc20b-spot-prompt-text {
          margin: 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: clamp(1.28rem, 2.25vw, 1.85rem);
          line-height: 1.42;
          color: #111827;
          font-weight: 500;
        }
        .doc20b-spot-prompt-item.is-prior .doc20b-spot-prompt-text {
          font-size: 1rem;
          line-height: 1.38;
        }
        .doc20b-spot-verdict-box {
          background: linear-gradient(155deg, #ffffff 0%, #fef9ea 100%);
          border: 2px solid #d97706;
          border-left: 8px solid #d97706;
          border-radius: 18px;
          padding: clamp(24px, 4vw, 38px);
          box-shadow: 0 24px 64px rgba(146, 64, 14, 0.16), 0 0 0 5px rgba(245, 158, 11, 0.10);
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: doc20b-spotlight-in 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .doc20b-spot-quote-huge {
          margin: 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: clamp(1.45rem, 2.75vw, 2.25rem);
          line-height: 1.42;
          color: #111827;
          font-weight: 600;
        }
        .doc20b-spot-quote-huge mark {
          background: linear-gradient(120deg, #fef08a 0%, #fde047 100%);
          color: #111827;
          padding: 2px 6px;
          border-radius: 5px;
          box-decoration-break: clone;
          -webkit-box-decoration-break: clone;
        }

        /* Cold Open: 3 Prompts Grid (On Main Page) */
        .doc20b-prompts-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        @media (max-width: 920px) {
          .doc20b-prompts-grid {
            grid-template-columns: 1fr;
          }
        }
        .doc20b-prompt-card {
          background: #ffffff;
          border: 1.5px solid #e4ddd0;
          border-radius: 14px;
          padding: 15px 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          cursor: pointer;
          position: relative;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.28s ease,
                      box-shadow 0.28s ease,
                      opacity 0.28s ease;
          box-shadow: 0 4px 14px rgba(24, 26, 31, 0.04);
        }
        .doc20b-prompt-card:hover {
          transform: translateY(-2px);
          border-color: #94a3b8;
        }
        .doc20b-prompt-card.is-lit {
          border-color: #0e7490;
          box-shadow: 0 12px 30px rgba(14, 116, 144, 0.14), 0 0 0 3px rgba(14, 116, 144, 0.10);
          transform: translateY(-2px);
        }
        .doc20b-prompt-card.is-dimmed {
          opacity: 0.62;
        }
        .doc20b-prompt-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 800;
          color: #0e7490;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .doc20b-prompt-caption {
          font-size: 12.5px;
          font-weight: 700;
          color: #111827;
        }
        .doc20b-prompt-quote {
          font-family: 'Newsreader', Georgia, serif;
          font-size: 14.5px;
          line-height: 1.5;
          color: #374151;
          margin: 0;
        }

        /* Hero Stage: $20B Verdict + Video Companion */
        .doc20b-hero-split {
          display: grid;
          grid-template-columns: minmax(290px, 1.05fr) minmax(300px, 1fr);
          gap: 16px;
          align-items: stretch;
        }
        @media (max-width: 900px) {
          .doc20b-hero-split {
            grid-template-columns: 1fr;
          }
        }
        .doc20b-verdict-hero {
          background: linear-gradient(150deg, #ffffff 0%, #fcf8ee 100%);
          border: 1.5px solid #dfd4bd;
          border-radius: 16px;
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 14px;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.4s ease, border-color 0.4s ease;
          box-shadow: 0 8px 26px rgba(24, 26, 31, 0.05);
        }
        .doc20b-verdict-hero.is-lit {
          border-color: #d97706;
          box-shadow: 0 16px 42px rgba(217, 119, 6, 0.16), 0 0 0 3px rgba(245, 158, 11, 0.14);
        }
        .doc20b-verdict-number {
          font-family: 'Newsreader', Georgia, serif;
          font-size: clamp(2.6rem, 4.6vw, 3.8rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.02;
          color: #111827;
          transition: color 0.3s ease, text-shadow 0.3s ease;
        }
        .doc20b-verdict-hero.is-lit .doc20b-verdict-number {
          color: #92400e;
          text-shadow: 0 4px 24px rgba(245, 158, 11, 0.25);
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
          color: #374151;
        }
        .doc20b-bar-track {
          width: 100%;
          height: 7px;
          background: #ede6d8;
          border-radius: 6px;
          overflow: hidden;
        }
        .doc20b-bar-fill {
          height: 100%;
          border-radius: 6px;
          transition: width 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .doc20b-video-panel {
          background: #ffffff;
          border: 1.5px solid #e4ddd0;
          border-radius: 16px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: 0 8px 26px rgba(24, 26, 31, 0.05);
        }
        .doc20b-video-frame {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 10px;
          overflow: hidden;
          background: #f3efe6;
          border: 1px dashed #c8bfae;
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
          background: #ffffff;
          border: 1.5px solid #e4ddd0;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 8px 26px rgba(24, 26, 31, 0.05);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .doc20b-act-card.is-active-turn {
          border-color: #0e7490;
          box-shadow: 0 14px 36px rgba(14, 116, 144, 0.11);
        }
        .doc20b-act-header {
          background: #faf7f0;
          border-bottom: 1px solid #e9e2d5;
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
          background: #f1f5f9;
          border-left: 3.5px solid #0e7490;
          border-radius: 0 8px 8px 0;
          padding: 11px 15px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 16px;
          line-height: 1.5;
          color: #1e293b;
        }
        .doc20b-prose-p {
          margin: 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 18px;
          line-height: 1.7;
          color: #272b33;
          transition: opacity 0.35s ease;
        }
        .doc20b-prose-h3 {
          margin: 14px 0 2px 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 16.5px;
          font-weight: 800;
          color: #0f172a;
          transition: opacity 0.35s ease;
        }
        .doc20b-prose-li {
          margin: 0 0 0 20px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 17.5px;
          line-height: 1.65;
          color: #272b33;
          transition: opacity 0.35s ease;
        }
        .doc20b-prose-subli {
          margin: 0 0 0 42px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 17px;
          line-height: 1.6;
          color: #272b33;
          transition: opacity 0.35s ease;
        }

        /* Sequence Dimming & Luminous Highlighter Sweep */
        .doc20b-act-card.has-active-highlight .doc20b-dimmable {
          opacity: 0.44;
        }
        .doc20b-act-card.has-active-highlight .doc20b-dimmable.is-focus-line {
          opacity: 1;
        }

        .doc20b-hl-span {
          border-radius: 4px;
          padding: 1px 3px;
          transition: background-color 0.35s ease, box-shadow 0.35s ease;
          background: rgba(254, 240, 138, 0.38);
          cursor: pointer;
        }
        .doc20b-hl-span:hover {
          background: rgba(254, 240, 138, 0.72);
        }

        @keyframes doc20b-ink-sweep {
          0% {
            background-size: 0% 100%;
            box-shadow: 0 0 0 rgba(217, 119, 6, 0);
          }
          100% {
            background-size: 100% 100%;
            box-shadow: 0 2px 16px rgba(217, 119, 6, 0.24);
          }
        }
        .doc20b-hl-span.is-lit-hl {
          background-color: transparent;
          background-image: linear-gradient(120deg, #fef08a 0%, #fde047 100%);
          background-repeat: no-repeat;
          background-size: 100% 100%;
          color: #111827;
          font-weight: 600;
          padding: 2px 5px;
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
          border: 1px solid #dfd8cb;
        }
        .doc20b-verdict-table th {
          background: #f3efe6;
          color: #374151;
          text-align: left;
          padding: 9px 12px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          border-bottom: 1px solid #dfd8cb;
        }
        .doc20b-verdict-table td {
          padding: 9px 12px;
          border-bottom: 1px solid #ede7db;
          color: #1f2937;
        }
        .doc20b-verdict-table tr:last-child td {
          font-weight: 800;
          background: #fcf8ee;
          color: #92400e;
          border-bottom: none;
        }

        .doc20b-sources-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
          padding-top: 10px;
          border-top: 1px solid #ede7db;
          font-size: 11px;
          color: #6b7280;
          font-family: 'JetBrains Mono', monospace;
        }
        .doc20b-source-chip {
          background: #f3f4f6;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 1px 8px;
          color: #4b5563;
        }
      `;
      applyCss(css, 'CadNonMarket20BStyles');
    }
  static _activatePageTheme() {
    const shell = document.querySelector('.dr-shell');
    if (shell) shell.classList.add('cp-doc20b-shell-active');
    return () => {
      if (shell) shell.classList.remove('cp-doc20b-shell-active');
    };
  }

  static render(container) {
        container.innerHTML = '';
        document.getElementById('doc20b-fixed-transport')?.remove();
        document.getElementById('doc20b-spotlight-stage')?.remove();
        document.getElementById('doc20b-narrator-overlay')?.remove();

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

        let beatIdx = 0;
        let isPlaying = true;
        let speedMult = 1.0;
        let timerId = null;
        let spotlightDismissed = false;
        let narratorEnabled = true;

        const root = makeElement('div', { className: 'doc20b-root' });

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

        // 2. Ephemeral On-Screen Narrator Overlay (mounted to document.body; NOT part of static page text)
        let narratorCard, narratorTagEl, narratorTextEl;
        const narratorOverlay = makeElement('div', {
          id: 'doc20b-narrator-overlay',
          className: 'doc20b-narrator-overlay',
          'data-aardvark-ignore': 'true'
        }, [
          narratorCard = makeElement('div', { className: 'doc20b-narrator-card' }, [
            makeElement('div', { className: 'doc20b-narrator-head' }, [
              narratorTagEl = makeElement('span', { className: 'doc20b-narrator-tag' }, ''),
              makeElement('button', {
                className: 'doc20b-narrator-close',
                title: 'Hide narrator captions (toggle back on below)',
                onclick: () => {
                  narratorEnabled = false;
                  syncNarratorToggle();
                  renderNarratorForBeat(beats[beatIdx], false);
                }
              }, 'Hide ✕')
            ]),
            narratorTextEl = makeElement('p', { className: 'doc20b-narrator-text' }, '')
          ])
        ]);
        document.body.appendChild(narratorOverlay);

        // 3. Always-On-Screen Fixed Transport & Pause Bar (mounted to document.body)
        let btnPlay, btnSpeed, btnNarratorToggle, btnSkipToDetails, beatBadgeEl, progressFillEl;
        const fixedTransport = makeElement('div', {
          id: 'doc20b-fixed-transport',
          className: 'doc20b-fixed-transport',
          'data-aardvark-ignore': 'true'
        }, [
          makeElement('div', { className: 'doc20b-transport-row' }, [
            makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } }, [
              btnPlay = makeElement('button', {
                id: 'doc20b-fixed-pause-btn',
                className: 'doc20b-btn primary',
                onclick: () => togglePlay()
              }, '⏸ Pause Demo'),
              makeElement('button', {
                className: 'doc20b-btn',
                onclick: () => stepBeat(-1)
              }, '◀ Prev'),
              makeElement('button', {
                className: 'doc20b-btn',
                onclick: () => stepBeat(1)
              }, 'Next ▶'),
              makeElement('button', {
                className: 'doc20b-btn',
                onclick: () => replayColdOpen()
              }, '↺ Replay Opening'),
              beatBadgeEl = makeElement('span', { className: 'doc20b-beat-badge' }, '')
            ]),
            makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } }, [
              btnNarratorToggle = makeElement('button', {
                className: 'doc20b-btn',
                onclick: () => {
                  narratorEnabled = !narratorEnabled;
                  syncNarratorToggle();
                  renderNarratorForBeat(beats[beatIdx], true);
                }
              }, '💬 Narrator: ON'),
              btnSpeed = makeElement('button', {
                className: 'doc20b-btn',
                onclick: () => {
                  speedMult = speedMult === 1.0 ? 1.4 : (speedMult === 1.4 ? 0.75 : 1.0);
                  btnSpeed.textContent = `Pace: ${speedMult}x`;
                }
              }, 'Pace: 1x'),
              btnSkipToDetails = makeElement('button', {
                className: 'doc20b-btn',
                onclick: () => {
                  if (!spotlightDismissed && (beats[beatIdx].phase === 'cold-open' || beats[beatIdx].phase === 'cold-open-verdict')) {
                    const firstDetailIdx = beats.findIndex(b => b.phase === 'highlight');
                    if (firstDetailIdx !== -1) jumpToBeat(firstDetailIdx, false);
                  } else {
                    jumpToTurn(3);
                  }
                }
              }, 'Skip to Full Breakdown ↓')
            ])
          ]),
          makeElement('div', { className: 'doc20b-progress-track' }, [
            progressFillEl = makeElement('div', { className: 'doc20b-progress-fill' })
          ])
        ]);
        document.body.appendChild(fixedTransport);

        // 4. Full-Screen Cold Open Spotlight Stage (mounted to document.body during Opening beats)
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

        const syncNarratorToggle = () => {
          btnNarratorToggle.textContent = narratorEnabled ? '💬 Narrator: ON' : '💬 Narrator: OFF';
          btnNarratorToggle.style.borderColor = narratorEnabled ? '#0e7490' : '#d5cec0';
          btnNarratorToggle.style.color = narratorEnabled ? '#0e7490' : '#6b7280';
        };

        let lastNarratorKey = '';
        const renderNarratorForBeat = (beat, inColdOpen, forceStaticHide = false) => {
          const msg = beat?.narrator || beat?.directorNote || '';
          const shouldShow = Boolean(narratorEnabled && msg && !forceStaticHide);

          narratorOverlay.classList.toggle('in-spotlight', Boolean(inColdOpen));
          if (!shouldShow) {
            narratorOverlay.classList.remove('is-visible');
            lastNarratorKey = '';
            return;
          }

          const isPlayful = beat.id === 'cold_p3' || beat.id === 'cold_20b';
          narratorCard.classList.toggle('is-playful', isPlayful);
          narratorTagEl.textContent = beat.narratorTag || beat.badge || '🎙️ Narrator';
          narratorTextEl.textContent = msg;

          const key = `${beat.id}:${inColdOpen ? '1' : '0'}`;
          if (lastNarratorKey !== key) {
            lastNarratorKey = key;
            narratorOverlay.classList.remove('is-visible');
            void narratorOverlay.offsetWidth;
            narratorOverlay.classList.add('is-visible');
          }
        };

        let lastSpotlightBeatId = null;
        const renderSpotlightForBeat = (beat) => {
          const isCold = !spotlightDismissed && (beat.phase === 'cold-open' || beat.phase === 'cold-open-verdict');
          spotlightStage.style.display = isCold ? 'flex' : 'none';
          if (!isCold) {
            lastSpotlightBeatId = null;
            return;
          }
          if (lastSpotlightBeatId === beat.id) return;
          lastSpotlightBeatId = beat.id;

          spotlightInner.innerHTML = '';

          spotlightInner.appendChild(makeElement('div', { className: 'doc20b-spot-topbar' }, [
            makeElement('div', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0e7490' } },
              `${meta.recordedDate} • ${meta.model} (Google Search Grounded)`
            ),
            makeElement('button', {
              className: 'doc20b-btn',
              style: { padding: '4px 11px', fontSize: '11px' },
              onclick: () => {
                const firstDetailIdx = beats.findIndex(b => b.phase === 'highlight');
                if (firstDetailIdx !== -1) jumpToBeat(firstDetailIdx, false, true);
              }
            }, 'Exit to Full Page ✕')
          ]));

          if (beat.phase === 'cold-open') {
            const curPromptNum = beat.promptIndex || 1;
            spotlightInner.appendChild(makeElement('div', { style: { textAlign: 'center', marginBottom: '2px' } }, [
              makeElement('h2', {
                style: { margin: '0 0 4px 0', fontFamily: "'Newsreader', Georgia, serif", fontSize: 'clamp(1.45rem, 2.7vw, 2.1rem)', fontWeight: '600', color: '#14171c' }
              }, 'Just These Three Prompts — Asked in Order'),
              makeElement('div', { style: { fontSize: '13px', color: '#525866' } },
                'Nothing about Rob Brown’s name, nothing suggesting billions.'
              )
            ]));

            const stack = makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px' } });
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
                    style: { fontFamily: "'JetBrains Mono', monospace", fontSize: isCur ? '11.5px' : '10.5px', fontWeight: '800', color: isCur && isRamblyPrompt ? '#b45309' : '#0e7490', letterSpacing: '0.08em' }
                  }, `PROMPT 0${turn.index} OF 03 • ${turn.shortTitle.toUpperCase()}`),
                  isCur && isRamblyPrompt ? makeElement('span', {
                    style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', fontWeight: '700', background: '#fef3c7', color: '#92400e', border: '1px solid #f59e0b', padding: '2px 8px', borderRadius: '12px' }
                  }, '🎙️ Unedited voice dictation — forgive the rambliness!') : makeElement('span', {
                    style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#6b7280' }
                  }, turn.timestamp)
                ]),
                makeElement('p', { className: 'doc20b-spot-prompt-text' }, `“${turn.prompt}”`),
                isCur ? makeElement('div', {
                  style: { fontSize: '12.5px', color: isRamblyPrompt ? '#92400e' : '#0e7490', fontWeight: '700', paddingTop: '4px', borderTop: '1px solid #ece6da' }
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
                background: '#ffffff',
                border: '1px solid #dfd8cb',
                borderRadius: '14px',
                padding: '3px 10px',
                color: '#374151'
              }
            }, `0${t.index}: ${t.shortTitle}`))));

            const verdictBox = makeElement('div', { className: 'doc20b-spot-verdict-box' }, [
              makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' } }, [
                makeElement('span', {
                  style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b45309' }
                }, 'Those three unprimed questions led straight to this:'),
                makeElement('span', {
                  style: { fontFamily: "'Newsreader', Georgia, serif", fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: '700', color: '#92400e', lineHeight: '1' }
                }, '~$20 Billion')
              ]),
              makeElement('blockquote', { className: 'doc20b-spot-quote-huge' }, [
                '“For a software interaction designer like Rob Brown—whose tools sit invisibly beneath highways, bridges, and web browsers—',
                makeElement('mark', {}, 'he probably captured less than 0.01% of the value he created, leaving roughly $20 billion on the table for the rest of the world to enjoy.'),
                '”'
              ]),
              makeElement('div', {
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', paddingTop: '10px', borderTop: '1px solid #e7dcc4', fontSize: '13px', color: '#525866' }
              }, [
                makeElement('span', {}, `— ${meta.model} (${meta.platform}) • Non-market economic & social surplus (2026 dollars)`),
                makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11.5px', color: '#0e7490', fontWeight: '700' } }, 'Up next: all the logic it used to get there →')
              ])
            ]);
            spotlightInner.appendChild(verdictBox);
          }
        };

        // 5. The 3 Prompts Row (On Main Page)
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
              makeElement('span', { style: { color: '#6b7280', fontWeight: '500' } }, t.timestamp.split('•')[0].trim())
            ]),
            makeElement('div', { className: 'doc20b-prompt-caption' }, t.shortTitle + ' — ' + t.shortCaption),
            makeElement('p', { className: 'doc20b-prompt-quote' }, `"${t.prompt}"`)
          ]);
          promptCards.set(t.index, pCard);
          promptsGrid.appendChild(pCard);
        });
        root.appendChild(promptsGrid);

        // 6. Hero Split: Bold Capstone Quote + ~$20 Billion Verdict + Video Slot
        let verdictHeroCard, verdictNumberEl, verdictQuoteEl;
        const barFillEls = [];

        const buildHeroSection = () => {
          const verdictCard = makeElement('div', { className: 'doc20b-verdict-hero' }, [
            makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } }, [
              makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' } }, [
                makeElement('span', {
                  style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b45309' }
                }, 'This is what those 3 prompts led to:'),
                verdictNumberEl = makeElement('div', {
                  className: 'doc20b-verdict-number',
                  style: { fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }
                }, '~$20 Billion')
              ]),
              verdictQuoteEl = makeElement('blockquote', {
                style: {
                  margin: 0,
                  padding: '12px 14px',
                  background: '#fef9e7',
                  borderLeft: '4px solid #d97706',
                  borderRadius: '0 10px 10px 0',
                  fontFamily: "'Newsreader', Georgia, serif",
                  fontSize: '18px',
                  fontWeight: '700',
                  lineHeight: '1.5',
                  color: '#111827',
                  transition: 'box-shadow 0.35s ease, background-color 0.35s ease'
                }
              }, '“For a software interaction designer like Rob Brown—whose tools sit invisibly beneath highways, bridges, and web browsers—he probably captured less than 0.01% of the value he created, leaving roughly $20 billion on the table for the rest of the world to enjoy.”')
            ]),
            makeElement('div', { className: 'doc20b-mini-bars' }, turns[2].verdictRows.map((vr) => {
              const fill = makeElement('div', {
                className: 'doc20b-bar-fill',
                style: { width: `${vr.pct}%`, background: vr.color }
              });
              barFillEls.push({ el: fill, pct: vr.pct });
              return makeElement('div', { className: 'doc20b-bar-row' }, [
                makeElement('div', { className: 'doc20b-bar-meta' }, [
                  makeElement('span', {}, vr.invention),
                  makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", color: vr.color } }, vr.value)
                ]),
                makeElement('div', { className: 'doc20b-bar-track' }, fill)
              ]);
            }))
          ]);
          verdictHeroCard = verdictCard;

          const videoFrameHost = makeElement('div', { style: { width: '100%' } });
          const getSavedOverrideId = () => {
            try { return localStorage.getItem(this.VIDEO_OVERRIDE_KEY) || ''; } catch (e) { return ''; }
          };

          const renderVideoSlot = () => {
            videoFrameHost.innerHTML = '';
            const activeId = this._extractYouTubeId(videoCfg.youtubeId) || this._extractYouTubeId(getSavedOverrideId());

            if (activeId) {
              const iframeBox = makeElement('div', {
                style: { width: '100%', aspectRatio: '16 / 9', borderRadius: '10px', overflow: 'hidden', background: '#111827', border: '1px solid #d5cec0' }
              }, makeElement('iframe', {
                src: `https://www.youtube-nocookie.com/embed/${activeId}?rel=0&modestbranding=1`,
                title: videoCfg.title,
                style: { width: '100%', height: '100%', border: 'none', display: 'block' },
                allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                allowFullscreen: true
              }));
              videoFrameHost.appendChild(iframeBox);

              if (!videoCfg.youtubeId) {
                videoFrameHost.appendChild(makeElement('div', {
                  style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', fontSize: '11px', color: '#6b7280', fontFamily: "'JetBrains Mono', monospace" }
                }, [
                  makeElement('span', {}, `Preview ID: ${activeId} (paste into CadNonMarket20BData.VIDEO_CONFIG.youtubeId to publish)`),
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
                border: '1px solid #cfc7b8',
                background: '#ffffff',
                color: '#111827',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11.5px',
                outline: 'none'
              }
            });

            const placeholderFrame = makeElement('div', { className: 'doc20b-video-frame' }, [
              makeElement('div', {
                style: {
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: '#ffffff', border: '1px solid #d5cec0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px', color: '#0e7490', boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
                }
              }, '▶'),
              makeElement('div', { style: { fontWeight: '700', fontSize: '13.5px', color: '#1f2937' } }, 'Companion Video Placeholder Ready'),
              makeElement('div', { style: { fontSize: '11.5px', color: '#6b7280', maxWidth: '340px', lineHeight: '1.45' } },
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
            makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
              makeElement('strong', { style: { fontSize: '14px', color: '#111827' } }, videoCfg.title),
              makeElement('span', { style: { fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace", color: '#0e7490', fontWeight: '700' } }, videoCfg.recordedDate)
            ]),
            videoFrameHost,
            makeElement('div', { style: { fontSize: '12px', color: '#6b7280', lineHeight: '1.45' } }, videoCfg.caption)
          ]);

          return makeElement('section', { className: 'doc20b-hero-split' }, [verdictCard, videoPanel]);
        };
        root.appendChild(buildHeroSection());

        // 7. Acts I, II, III Transcript Cards with Highlightable Spans
        const turnCards = new Map();
        const paraElements = new Map();
        const highlightSpans = new Map();

        const actsStack = makeElement('section', { className: 'doc20b-acts-stack' });
        turns.forEach((turn) => {
          const turnBeats = beats.filter(b => b.turnIndex === turn.index);
          const actBody = makeElement('div', { className: 'doc20b-act-body' });

          actBody.appendChild(makeElement('div', { className: 'doc20b-prompt-banner' }, [
            makeElement('div', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', fontWeight: '800', color: '#0e7490', textTransform: 'uppercase', marginBottom: '3px' } }, `Prompt 0${turn.index} • ${turn.shortCaption}`),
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
                  ...turn.verdictRows.map(vr => makeElement('tr', {}, [
                    makeElement('td', { style: { fontWeight: '700' } }, vr.invention),
                    makeElement('td', {}, vr.mechanism),
                    makeElement('td', { style: { fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: vr.color } }, vr.value)
                  ])),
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
                makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: '800', color: '#0e7490' } }, turn.actLabel),
                makeElement('strong', { style: { fontSize: '14.5px', color: '#111827' } }, turn.shortTitle)
              ]),
              makeElement('span', { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#6b7280' } }, `${meta.model} • ${turn.timestamp}`)
            ]),
            actBody
          ]);
          turnCards.set(turn.index, actCard);
          actsStack.appendChild(actCard);
        });
        root.appendChild(actsStack);

        container.appendChild(root);

        // =========================================================================
        // Documentary Playback & Narrator Engine
        // =========================================================================
        const syncPlayButton = () => {
          if (isPlaying) {
            btnPlay.textContent = '⏸ Pause Demo';
            btnPlay.className = 'doc20b-btn primary';
          } else {
            btnPlay.textContent = beatIdx >= beats.length - 1 ? '▶ Replay Demo' : '▶ Resume Demo';
            btnPlay.className = 'doc20b-btn paused-state';
          }
        };

        const applyBeat = (idx, scrollToTarget = false, hideNarratorStatic = false) => {
          beatIdx = Math.max(0, Math.min(beats.length - 1, idx));
          const beat = beats[beatIdx];

          if (beat.phase === 'highlight') {
            spotlightDismissed = true;
          }

          beatBadgeEl.textContent = `${beat.badge} (${beatIdx + 1}/${beats.length})`;
          progressFillEl.style.width = `${Math.round(((beatIdx + 1) / beats.length) * 100)}%`;

          const inColdOpen = !spotlightDismissed && (beat.phase === 'cold-open' || beat.phase === 'cold-open-verdict');
          btnSkipToDetails.textContent = inColdOpen ? 'Skip Opening → Details ↓' : 'Jump to $20B Verdict ↓';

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
          verdictQuoteEl.style.backgroundColor = beat.phase === 'cold-open-verdict' ? '#fef08a' : '#fef9e7';
          verdictQuoteEl.style.boxShadow = beat.phase === 'cold-open-verdict' ? '0 4px 20px rgba(217, 119, 6, 0.22)' : 'none';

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
          }
        };

        const scheduleNext = () => {
          if (timerId) clearTimeout(timerId);
          if (!isPlaying || !root.isConnected) return;
          const beat = beats[beatIdx];
          const delay = Math.round((beat.durationMs || 3200) / speedMult);
          timerId = setTimeout(() => {
            if (!isPlaying || !root.isConnected) return;
            if (beatIdx < beats.length - 1) {
              const nextBeat = beats[beatIdx + 1];
              const shouldScroll = nextBeat.phase === 'highlight';
              applyBeat(beatIdx + 1, shouldScroll);
              scheduleNext();
            } else {
              isPlaying = false;
              syncPlayButton();
            }
          }, delay);
        };

        const togglePlay = () => {
          if (isPlaying) {
            isPlaying = false;
            if (timerId) clearTimeout(timerId);
          } else {
            if (beatIdx >= beats.length - 1) {
              spotlightDismissed = false;
              beatIdx = 0;
            }
            isPlaying = true;
            applyBeat(beatIdx, beats[beatIdx].phase === 'highlight');
            scheduleNext();
          }
          syncPlayButton();
        };

        const stepBeat = (delta) => {
          isPlaying = false;
          if (timerId) clearTimeout(timerId);
          const next = Math.max(0, Math.min(beats.length - 1, beatIdx + delta));
          if (beats[next].phase !== 'highlight') spotlightDismissed = false;
          applyBeat(next, true);
          syncPlayButton();
        };

        const jumpToBeat = (idx, autoResume = false, hideNarratorStatic = false) => {
          if (timerId) clearTimeout(timerId);
          if (beats[idx]?.phase !== 'highlight') spotlightDismissed = false;
          applyBeat(idx, true, hideNarratorStatic);
          isPlaying = Boolean(autoResume);
          if (isPlaying) scheduleNext();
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
          } else if (e.key === 'Escape' && !spotlightDismissed && (beats[beatIdx].phase === 'cold-open' || beats[beatIdx].phase === 'cold-open-verdict')) {
            const firstDetailIdx = beats.findIndex(b => b.phase === 'highlight');
            if (firstDetailIdx !== -1) jumpToBeat(firstDetailIdx, false, true);
          }
        };
        window.addEventListener('keydown', onKey);

        syncNarratorToggle();
        syncPlayButton();
        applyBeat(0, false);
        scheduleNext();

        const observer = new MutationObserver(() => {
          if (!document.body.contains(root)) {
            if (timerId) clearTimeout(timerId);
            window.removeEventListener('keydown', onKey);
            fixedTransport.remove();
            spotlightStage.remove();
            narratorOverlay.remove();
            restoreShell();
            observer.disconnect();
          }
        });
        observer.observe(container.parentNode || document.body, { childList: true, subtree: true });
      }
}

globalThis.CadNonMarket20BPage = CadNonMarket20BPage;
if (typeof module !== 'undefined' && module.exports) module.exports = CadNonMarket20BPage;
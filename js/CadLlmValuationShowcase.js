class CadLlmValuationShowcase {

  static _appendFormattedText(container, rawText, highlightPhrases = [], sessionId = '') {
      const lines = String(rawText || '').split('\n');
      let activeList = null;
      let activeTableRows = null;

      const flushList = () => {
        if (activeList) {
          container.appendChild(activeList);
          activeList = null;
        }
      };

      const flushTable = () => {
        if (!activeTableRows || activeTableRows.length === 0) {
          activeTableRows = null;
          return;
        }
        const tableWrap = makeElement('div', { style: { overflowX: 'auto', margin: '8px 0 12px 0' } });
        const tbl = makeElement('table', {
          style: { width: '100%', borderCollapse: 'collapse', fontSize: '12px', background: 'var(--dr-surface)' }
        });

        const headerCells = activeTableRows[0];
        const hasDivider = activeTableRows.length > 1 && activeTableRows[1].every(c => /^:?-{2,}:?$/.test(c.trim()));
        const bodyStartIdx = hasDivider ? 2 : 1;

        const thead = makeElement('thead');
        const hRow = makeElement('tr', { style: { background: 'var(--dr-surface-muted)', color: 'var(--dr-accent)', textAlign: 'left', fontFamily: 'var(--dr-font-mono, monospace)', fontSize: '11px' } });
        headerCells.forEach(cell => {
          hRow.appendChild(makeElement('th', { style: { padding: '6px 9px', border: '1px solid var(--dr-border)' } }, cell.trim()));
        });
        thead.appendChild(hRow);
        tbl.appendChild(thead);

        const tbody = makeElement('tbody');
        for (let r = bodyStartIdx; r < activeTableRows.length; r++) {
          const tr = makeElement('tr', { style: { background: r % 2 === 0 ? 'var(--dr-surface-2)' : 'transparent' } });
          activeTableRows[r].forEach((cell, cIdx) => {
            const td = makeElement('td', {
              style: {
                padding: '6px 9px',
                border: '1px solid var(--dr-border)',
                color: cIdx === 0 ? 'var(--dr-text-strong)' : 'var(--dr-text)',
                fontWeight: cIdx === 0 ? '600' : '400'
              }
            });
            appendInline(td, cell.trim());
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        }
        tbl.appendChild(tbody);
        tableWrap.appendChild(tbl);
        container.appendChild(tableWrap);
        activeTableRows = null;
      };

      const appendInline = (el, str) => {
        const tokens = String(str).split(/(\*\*[^*]+\*\*)/g);
        tokens.forEach((tok) => {
          if (!tok) return;
          if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
            el.appendChild(makeElement('strong', { style: { color: 'var(--dr-text-strong)', fontWeight: '700' } }, tok.slice(2, -2)));
          } else {
            let hitIdx = -1;
            let hitPos = Infinity;
            for (let q = 0; q < highlightPhrases.length; q++) {
              const hp = highlightPhrases[q];
              if (!hp) continue;
              const pos = tok.indexOf(hp);
              if (pos !== -1 && pos < hitPos) {
                hitPos = pos;
                hitIdx = q;
              }
            }
            if (hitIdx !== -1) {
              const hit = highlightPhrases[hitIdx];
              if (hitPos > 0) el.appendChild(document.createTextNode(tok.slice(0, hitPos)));
              el.appendChild(makeElement('mark', {
                'data-quote-anchor': `${sessionId}:${hitIdx}`,
                style: {
                  backgroundColor: 'var(--dr-highlight-bg)',
                  color: 'var(--dr-highlight-text)',
                  borderBottom: '1.5px solid var(--dr-highlight-border)',
                  fontWeight: '600',
                  padding: '1px 4px',
                  borderRadius: '3px',
                  scrollMarginTop: '110px'
                }
              }, hit));
              const rest = tok.slice(hitPos + hit.length);
              if (rest) appendInline(el, rest);
            } else {
              el.appendChild(document.createTextNode(tok));
            }
          }
        });
      };

      lines.forEach((line) => {
        const t = line.trim();
        if (t.startsWith('|') && t.endsWith('|')) {
          flushList();
          const cells = t.slice(1, -1).split('|');
          if (!activeTableRows) activeTableRows = [];
          activeTableRows.push(cells);
          return;
        } else {
          flushTable();
        }
        if (!t) { flushList(); return; }
        if (t.startsWith('### ')) {
          flushList();
          const h = makeElement('h4', { style: { margin: '12px 0 6px 0', fontSize: '13.5px', fontWeight: '800', color: 'var(--dr-accent)' } });
          appendInline(h, t.slice(4));
          container.appendChild(h);
        } else if (/^[•\-]\s+/.test(t)) {
          if (!activeList) activeList = makeElement('ul', { style: { margin: '6px 0 8px 20px', padding: '0', display: 'flex', flexDirection: 'column', gap: '4px' } });
          const li = makeElement('li', { style: { fontSize: '13px', lineHeight: '1.55', color: 'var(--dr-text)' } });
          appendInline(li, t.replace(/^[•\-]\s+/, ''));
          activeList.appendChild(li);
        } else {
          flushList();
          const p = makeElement('p', { style: { margin: '0 0 8px 0', fontSize: '13px', lineHeight: '1.6', color: 'var(--dr-text)' } });
          appendInline(p, t);
          container.appendChild(p);
        }
      });

      flushList();
      flushTable();
    }

  static render(container) {
      container.innerHTML = '';

      const data = typeof CadLlmValuationData !== 'undefined' ? CadLlmValuationData : null;
      if (!data) {
        container.innerHTML = '<div style="padding:16px;color:var(--dr-danger);font-family:monospace;">CadLlmValuationData not loaded.</div>';
        return;
      }

      const sessions = data.getSessions();
      const kit = (data.getBlindTestPrompts() || [])[0] || {};
      const featuredVideo = kit.featuredVideo || {
        youtubeId: '3ztz9h4WkkA',
        youtubeUrl: 'https://www.youtube.com/watch?v=3ztz9h4WkkA',
        recordedDate: 'December 18, 2026',
        title: 'AccuDraw valuation estimate by Google'
      };
      const walkthroughVideo = kit.walkthroughVideo || null;
      const premiseIds = new Set(['chatgpt-share-july', 'claude-share-2026']);

      let globalViewMode = 'compact';
      let providerFilter = 'all';
      const cardViewOverrides = new Map();
      const directUrl = `${window.location.origin}${window.location.pathname}#llm-valuation`;

      const getAccent = (s) => {
        if (s.filterKey === 'aardvark') return { fg: 'var(--dr-purple)', bg: 'var(--dr-purple-soft)', bd: 'var(--dr-purple-border)' };
        if (s.filterKey === 'claude') return { fg: 'var(--dr-amber)', bg: 'var(--dr-amber-soft)', bd: 'var(--dr-amber-border)' };
        if (s.filterKey === 'google-aimode' || s.filterKey === 'chatgpt') return { fg: 'var(--dr-emerald)', bg: 'var(--dr-emerald-soft)', bd: 'var(--dr-emerald-border)' };
        return { fg: 'var(--dr-accent)', bg: 'var(--dr-accent-soft)', bd: 'var(--dr-accent-border)' };
      };

      const copyWithFeedback = (text, btnEl, copiedLabel = 'Copied!') => {
        if (!navigator.clipboard?.writeText) { prompt('Copy text:', text); return; }
        navigator.clipboard.writeText(text).then(() => {
          if (!btnEl) return;
          const orig = btnEl.textContent;
          btnEl.textContent = copiedLabel;
          setTimeout(() => { btnEl.textContent = orig; }, 1800);
        });
      };

      const formatSec = (s) => {
        const sec = Math.max(0, Math.floor(Number(s) || 0));
        return `${Math.floor(sec / 60)}:${sec % 60 < 10 ? '0' : ''}${sec % 60}`;
      };

      const openFloatingVideoDialog = (videoId, title, recordedDate, startSec = 0) => {
        const cleanStart = Math.max(0, Math.floor(Number(startSec) || 0));
        const existing = globalThis._llmValFloatingVideo;

        if (existing && existing.dlg?.element?.isConnected) {
          existing.dlg.bringToFront();
          if (existing.dlg._minimized) existing.dlg.restore();
          existing.setMeta(videoId, title, recordedDate, cleanStart);
          if (existing.currentVideoId === videoId) {
            if (existing.ytPlayer?.isReady) { existing.ytPlayer.seekTo(cleanStart); existing.ytPlayer.play(); }
            else if (existing.iframeEl) existing.iframeEl.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&start=${cleanStart}`;
          } else {
            existing.currentVideoId = videoId;
            if (existing.ytPlayer?.isReady) existing.ytPlayer.loadVideo(videoId, cleanStart);
            else if (existing.iframeEl) existing.iframeEl.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&start=${cleanStart}`;
          }
          return existing.dlg;
        }

        const st = { dlg: null, ytPlayer: null, iframeEl: null, pollTimer: null, currentVideoId: videoId, isZoomed: false, isScrubbing: false, setMeta: null };
        const hostWrapper = document.createElement('div');
        const innerShell = makeElement('div', { style: { display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: 'var(--dr-surface)', overflow: 'hidden' } });
        hostWrapper.appendChild(innerShell);

        const zoomToggleBtn = makeElement('button', { className: 'dr-nav-btn', style: { padding: '3px 9px', fontSize: '10.5px', fontWeight: '700' }, onclick: () => { st.isZoomed = !st.isZoomed; applyZoom(); } }, '🔍 Zoom Text (1.5x)');
        const ytLinkEl = makeElement('a', { href: `https://www.youtube.com/watch?v=${videoId}${cleanStart > 0 ? `&t=${cleanStart}s` : ''}`, target: '_blank', rel: 'noopener noreferrer', className: 'dr-nav-btn', style: { padding: '3px 9px', fontSize: '10.5px', textDecoration: 'none' } }, 'YouTube ↗');
        const dateBadge = makeElement('span', { style: { fontSize: '10px', fontFamily: 'monospace', color: 'var(--dr-emerald)' } }, recordedDate || '');

        const topBar = makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', padding: '6px 10px', borderBottom: '1px solid var(--dr-border)', background: 'var(--dr-surface-2)', flexWrap: 'wrap', flexShrink: '0' } }, [
          makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [dateBadge, makeElement('span', { style: { fontSize: '10px', color: 'var(--dr-muted)', fontFamily: 'monospace' } }, 'Drag titlebar • Resize corners')]),
          makeElement('div', { style: { display: 'flex', gap: '5px', alignItems: 'center' } }, [zoomToggleBtn, ytLinkEl])
        ]);

        const viewport = makeElement('div', { style: { position: 'relative', flex: '1', minHeight: '180px', width: '100%', background: '#0d1117', overflow: 'hidden' } });
        const innerHost = makeElement('div', { style: { position: 'absolute', top: '0', left: '0%', width: '100%', height: '100%', transition: 'width 0.2s ease, left 0.2s ease' } });
        viewport.appendChild(innerHost);

        const playPauseBtn = makeElement('button', { className: 'dr-nav-btn', style: { padding: '2px 9px', fontSize: '10.5px', minWidth: '66px', justifyContent: 'center' }, onclick: () => { if (!st.ytPlayer?.isReady) return; st.ytPlayer.isPlaying() ? st.ytPlayer.pause() : st.ytPlayer.play(); } }, '⏸ Pause');
        const progressRange = makeElement('input', { type: 'range', min: '0', max: '100', value: '0', step: '0.5', style: { flex: '1', accentColor: 'var(--dr-accent)', cursor: 'pointer', height: '5px' } });
        const timeReadout = makeElement('span', { style: { fontFamily: 'monospace', fontSize: '10.5px', color: 'var(--dr-text-subtle)', minWidth: '78px', textAlign: 'right' } }, '0:00 / 0:00');
        const transportBar = makeElement('div', { style: { display: 'none', alignItems: 'center', gap: '8px', padding: '5px 10px', background: 'var(--dr-surface-2)', borderTop: '1px solid var(--dr-border)', flexShrink: '0' } }, [playPauseBtn, progressRange, timeReadout]);

        progressRange.addEventListener('pointerdown', () => { st.isScrubbing = true; });
        progressRange.addEventListener('pointerup', () => { st.isScrubbing = false; if (st.ytPlayer?.isReady) st.ytPlayer.seekTo(parseFloat(progressRange.value) || 0); });
        progressRange.addEventListener('change', () => { if (st.ytPlayer?.isReady) st.ytPlayer.seekTo(parseFloat(progressRange.value) || 0); });

        const applyZoom = () => {
          innerHost.style.width = st.isZoomed ? '152%' : '100%';
          innerHost.style.left = st.isZoomed ? '-26%' : '0%';
          zoomToggleBtn.textContent = st.isZoomed ? '1x Full Frame' : '🔍 Zoom Text (1.5x)';
          zoomToggleBtn.className = st.isZoomed ? 'dr-nav-btn primary' : 'dr-nav-btn';
          if (st.ytPlayer) transportBar.style.display = st.isZoomed ? 'flex' : 'none';
        };

        st.setMeta = (vid, t, rd, ss) => {
          st.dlg?.setTitle?.(`▶ ${t}${ss > 0 ? ` (${formatSec(ss)})` : ''}`);
          dateBadge.textContent = rd || '';
          ytLinkEl.href = `https://www.youtube.com/watch?v=${vid}${ss > 0 ? `&t=${ss}s` : ''}`;
        };

        innerShell.append(topBar, viewport, transportBar);

        const dlgW = Math.min(760, Math.max(340, window.innerWidth - 40));
        const dlgH = Math.min(500, Math.max(300, window.innerHeight - 90));
        if (typeof UITools !== 'undefined' && typeof UITools.makeDialog === 'function') {
          const dlg = UITools.makeDialog({
            title: `▶ ${title}${cleanStart > 0 ? ` (${formatSec(cleanStart)})` : ''}`,
            contentElement: hostWrapper,
            size: [dlgW, dlgH],
            position: [Math.max(16, window.innerWidth - dlgW - 24), Math.max(66, Math.min(110, window.innerHeight - dlgH - 24))],
            minWidth: 320, minHeight: 240, noPadding: true, allowMaximize: true, allowMinimize: true,
            onClose: () => {
              if (st.pollTimer) { clearInterval(st.pollTimer); st.pollTimer = null; }
              if (st.ytPlayer?.destroy) { try { st.ytPlayer.destroy(); } catch (e) {} st.ytPlayer = null; }
              if (globalThis._llmValFloatingVideo === st) globalThis._llmValFloatingVideo = null;
            }
          });
          st.dlg = dlg;
          globalThis._llmValFloatingVideo = st;
        } else {
          hostWrapper.style.cssText = `position:fixed;bottom:18px;right:18px;width:${dlgW}px;height:${dlgH}px;z-index:99999;border:1.5px solid var(--dr-accent);border-radius:10px;overflow:hidden;`;
          document.body.appendChild(hostWrapper);
        }

        if (typeof VideoPlayer !== 'undefined') {
          st.ytPlayer = new VideoPlayer({ container: innerHost, playerType: 'youtube', videoId, startTime: cleanStart, autoplay: 1, controls: 1 }, (evt) => {
            if (evt.type === 'ready' || evt.type === 'play') { playPauseBtn.textContent = '⏸ Pause'; if (st.isZoomed) transportBar.style.display = 'flex'; }
            else if (evt.type === 'pause' || evt.type === 'end') playPauseBtn.textContent = '▶ Play';
          });
          st.pollTimer = setInterval(() => {
            if (!st.ytPlayer?.isReady) return;
            const dur = st.ytPlayer.getDuration() || 0;
            const cur = st.ytPlayer.getCurrentRawTime() || 0;
            if (dur > 0) {
              progressRange.max = String(dur);
              if (!st.isScrubbing) progressRange.value = String(Math.min(dur, cur));
              timeReadout.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
              playPauseBtn.textContent = st.ytPlayer.isPlaying() ? '⏸ Pause' : '▶ Play';
            }
          }, 250);
        } else {
          st.iframeEl = makeElement('iframe', {
            src: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1${cleanStart > 0 ? `&start=${cleanStart}` : ''}`,
            title, style: { width: '100%', height: '100%', border: 'none', display: 'block' },
            allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture', allowFullscreen: true
          });
          innerHost.appendChild(st.iframeEl);
        }
        applyZoom();
        return st.dlg;
      };

      const buildInlineSessionVideo = (videoObj, acc) => {
        const thumbImg = makeElement('img', { src: `https://img.youtube.com/vi/${videoObj.youtubeId}/maxresdefault.jpg`, alt: videoObj.title, style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: '0.92' } });
        thumbImg.onerror = () => { if (!thumbImg.dataset.fb) { thumbImg.dataset.fb = '1'; thumbImg.src = `https://img.youtube.com/vi/${videoObj.youtubeId}/hqdefault.jpg`; } };
        const startSec = Number(videoObj.startSec) || 0;

        const thumbBox = makeElement('div', {
          title: 'Open floating movable video player',
          style: { position: 'relative', width: '216px', maxWidth: '100%', aspectRatio: '16 / 9', borderRadius: '8px', overflow: 'hidden', border: `1.5px solid ${acc.bd}`, background: '#0d1117', flexShrink: '0', cursor: 'pointer' },
          onclick: () => openFloatingVideoDialog(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, startSec)
        }, [
          thumbImg,
          makeElement('div', { style: { position: 'absolute', inset: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(10, 12, 18, 0.28)' } },
            makeElement('div', { style: { width: '48px', height: '34px', borderRadius: '10px', background: 'rgba(17, 19, 24, 0.90)', border: '2px solid #ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
              makeElement('span', { style: { color: '#fff', fontSize: '15px', marginLeft: '2px' } }, '▶'))),
          startSec > 0 ? makeElement('span', { style: { position: 'absolute', bottom: '6px', right: '6px', fontSize: '10px', fontFamily: 'monospace', fontWeight: '800', background: 'rgba(17, 19, 24, 0.88)', color: '#f8fafc', borderRadius: '5px', padding: '1px 6px' } }, `@ ${formatSec(startSec)}`) : null
        ]);

        const chapterRow = Array.isArray(videoObj.chapters) && videoObj.chapters.length > 0
          ? makeElement('div', { style: { display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' } },
              videoObj.chapters.map(ch => makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '2px 7px', fontSize: '10px', fontFamily: 'monospace', color: acc.fg, borderColor: acc.bd },
                onclick: () => openFloatingVideoDialog(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, ch.sec)
              }, ch.label)))
          : null;

        return makeElement('div', {
          style: { display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', padding: '10px 12px', background: 'var(--dr-surface-2)', border: `1px solid ${acc.bd}`, borderRadius: '10px' }
        }, [
          thumbBox,
          makeElement('div', { style: { flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' } }, [
            makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' } }, [
              makeElement('strong', { style: { fontSize: '13px', color: 'var(--dr-text-strong)' } }, videoObj.title),
              videoObj.badge ? makeElement('span', { style: { fontSize: '10px', fontFamily: 'monospace', fontWeight: '700', color: acc.fg, background: acc.bg, border: `1px solid ${acc.bd}`, padding: '1px 7px', borderRadius: '10px' } }, videoObj.badge) : null
            ]),
            videoObj.note ? makeElement('div', { style: { fontSize: '11.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.45' } }, videoObj.note) : null,
            chapterRow,
            makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } }, [
              makeElement('button', { className: 'dr-nav-btn primary', style: { padding: '4px 11px', fontSize: '11px', fontWeight: '800' }, onclick: () => openFloatingVideoDialog(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, startSec) }, startSec > 0 ? `▶ Play Floating @ ${formatSec(startSec)}` : '▶ Play Floating Video'),
              makeElement('a', { href: `${videoObj.youtubeUrl}${startSec > 0 ? `&t=${startSec}s` : ''}`, target: '_blank', rel: 'noopener noreferrer', className: 'dr-nav-btn', style: { padding: '4px 9px', fontSize: '10.5px', textDecoration: 'none' } }, 'YouTube ↗')
            ])
          ])
        ]);
      };

      const renderPromptRow = (stepBadge, promptText, noteText, accentVar = 'var(--dr-accent)') => makeElement('div', {
        style: { background: 'var(--dr-surface-2)', border: '1px solid var(--dr-border)', borderLeft: `3px solid ${accentVar}`, borderRadius: '8px', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }
      }, [
        makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
          makeElement('span', { style: { fontSize: '11.5px', fontWeight: '700', color: accentVar } }, stepBadge),
          makeElement('button', { className: 'dr-nav-btn', style: { padding: '3px 10px', fontSize: '10.5px', flexShrink: '0' }, onclick: (e) => copyWithFeedback(promptText, e.currentTarget) }, 'Copy Prompt')
        ]),
        makeElement('div', { style: { fontSize: '12px', fontFamily: 'var(--dr-font-mono, monospace)', color: 'var(--dr-text-strong)', lineHeight: '1.5', background: 'var(--dr-code-bg)', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--dr-border)' } }, `"${promptText}"`),
        noteText ? makeElement('div', { style: { fontSize: '11.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.45' } }, noteText) : null
      ]);

      const wrap = makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '20px', fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)', color: 'var(--dr-text)' } });

      // 1. Prompts Card
      let activePromptPath = 'search';
      const pathBtns = new Map();
      const promptsBox = makeElement('div', { style: { background: 'var(--dr-surface)', border: '1.5px solid var(--dr-accent-border)', borderRadius: '12px', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '12px', boxShadow: 'var(--dr-shadow-sm)' } });

      promptsBox.appendChild(makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
        makeElement('strong', { style: { fontSize: '15.5px', color: 'var(--dr-text-strong)' } }, kit.title || 'The Prompts to Replicate This Yourself'),
        makeElement('button', { className: 'dr-nav-btn', style: { padding: '4px 10px', fontSize: '11px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' }, onclick: (e) => copyWithFeedback(directUrl, e.currentTarget, 'Page Link Copied!') }, 'Copy Page Link')
      ]));
      promptsBox.appendChild(makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.55' } }, 'This page was prepared in response to requests to provide the exact prompts. They are split into sequential steps rather than crammed into one prompt—so the AI first explains AccuDraw and SmartLine from its own knowledge before being asked about the inventor or market-cap impact. Choose the path that matches whether your chat window has web search enabled:'));

      const pathTabsBar = makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } });
      const promptListHost = makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } });

      const renderPromptPath = () => {
        pathBtns.forEach((b, k) => b.classList.toggle('active', k === activePromptPath));
        promptListHost.innerHTML = '';
        promptListHost.appendChild(renderPromptRow('Step 1 — Ask about the software first (no name, no valuation mention)', kit.step1Prompt, kit.step1Note, 'var(--dr-accent)'));
        if (activePromptPath === 'search') {
          promptListHost.appendChild(renderPromptRow('Step 2 — If the inventor is still unnamed, follow up (still without giving my name)', kit.step2Prompt, kit.step2Note, 'var(--dr-emerald)'));
          promptListHost.appendChild(renderPromptRow('Step 3 — Ask for an unhedged speculative counterfactual estimate (no dollar figure suggested)', kit.step3Prompt, 'Notice this asks for an unhedged speculative counterfactual about economic value and Bentley Systems\' market cap over 30 years—without suggesting "billions" or any target range.', 'var(--dr-amber)'));
        } else {
          promptListHost.appendChild(renderPromptRow('Step 2a — Supply verifiable role facts only (no search required, still unnamed)', kit.step2PremisePrompt, kit.step2PremiseNote, 'var(--dr-amber)'));
        }
      };

      [
        { id: 'search', label: 'Path A: With Google / Web Search (3 Steps)' },
        { id: 'premise', label: 'Path B: Without Web Search — Factual Role Premise (2 Steps)' }
      ].forEach(p => {
        const b = makeElement('button', { className: `dr-tab-btn ${p.id === activePromptPath ? 'active' : ''}`, style: { fontSize: '11.5px', padding: '5px 11px' }, onclick: () => { activePromptPath = p.id; renderPromptPath(); } }, p.label);
        pathBtns.set(p.id, b);
        pathTabsBar.appendChild(b);
      });
      promptsBox.append(pathTabsBar, promptListHost);
      renderPromptPath();

      if (Array.isArray(kit.patents) && kit.patents.length > 0) {
        promptsBox.appendChild(makeElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid var(--dr-border)', fontSize: '11.5px', color: 'var(--dr-text-subtle)' } }, [
          makeElement('span', {}, 'Confirmable patent records referenced in Step 2a:'),
          ...kit.patents.map(pt => makeElement('a', { href: pt.url, target: '_blank', rel: 'noopener noreferrer', style: { color: 'var(--dr-accent)', textDecoration: 'underline', textUnderlineOffset: '3px', fontFamily: 'var(--dr-font-mono, monospace)', fontSize: '11px' } }, `${pt.number} — ${pt.assignee} ↗`))
        ]));
      }
      wrap.appendChild(promptsBox);

      const jumpToSessionCard = (sessionObj, targetMode = 'highlights', targetQuoteIdx = null) => {
        if (providerFilter !== 'all' && sessionObj.filterKey !== providerFilter) providerFilter = 'all';
        cardViewOverrides.set(sessionObj.id, targetMode);
        renderCards();
        setTimeout(() => {
          if (targetQuoteIdx !== null) {
            const markEl = document.querySelector(`mark[data-quote-anchor="${sessionObj.id}:${targetQuoteIdx}"]`);
            if (markEl) {
              markEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              const flashTarget = markEl.closest('[data-turn-card]') || markEl;
              flashTarget.style.transition = 'box-shadow 0.25s ease';
              flashTarget.style.boxShadow = '0 0 0 2px var(--dr-accent)';
              setTimeout(() => { flashTarget.style.boxShadow = ''; }, 1800);
              return;
            }
          }
          const cardEl = document.getElementById(`llm-val-card-${sessionObj.id}`);
          if (cardEl) {
            cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            cardEl.style.transition = 'box-shadow 0.25s ease';
            cardEl.style.boxShadow = '0 0 0 2px var(--dr-accent)';
            setTimeout(() => { cardEl.style.boxShadow = 'var(--dr-shadow-sm)'; }, 1800);
          }
        }, 50);
      };

      // 2. Aardvark Spotlight
      const aardvarkSession = sessions.find(s => s.id === 'gemini-helium-aardvark');
      wrap.appendChild(makeElement('div', {
        style: { background: 'var(--dr-surface)', border: '1.5px solid var(--dr-purple-border)', borderLeft: '4px solid var(--dr-purple)', borderRadius: '12px', padding: '15px 18px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: 'var(--dr-shadow-sm)' }
      }, [
        makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
          makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
            makeElement('strong', { style: { fontSize: '15px', color: 'var(--dr-text-strong)' } }, 'Not a One-Trick Pony: Aardvark (A Completely Different Project)'),
            makeElement('span', { style: { fontSize: '10.5px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '700', color: 'var(--dr-purple)', background: 'var(--dr-purple-soft)', border: '1px solid var(--dr-purple-border)', padding: '2px 8px', borderRadius: '10px' } }, '$200M–$1.5B Causal (~$500M) • $50B–$175B Downstream')
          ]),
          makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
            walkthroughVideo ? makeElement('button', { className: 'dr-nav-btn', style: { padding: '4px 10px', fontSize: '11px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' }, onclick: () => openFloatingVideoDialog(walkthroughVideo.youtubeId, walkthroughVideo.title, walkthroughVideo.recordedDate, 458) }, '▶ Watch at 7:38') : null,
            aardvarkSession ? makeElement('button', { className: 'dr-nav-btn', style: { padding: '4px 10px', fontSize: '11px', color: 'var(--dr-purple)', borderColor: 'var(--dr-purple-border)' }, onclick: () => jumpToSessionCard(aardvarkSession, 'highlights') }, 'Read Aardvark Chat ↓') : null
          ])
        ]),
        makeElement('p', { style: { margin: 0, fontSize: '13px', color: 'var(--dr-text)', lineHeight: '1.6' } }, 'To see if this only happens with AccuDraw, I ran the same Gemini Helium model on a totally unrelated project: Aardvark, a free 29-kilobyte Firefox extension I wrote in 2005. Oddly enough, it came back with a huge valuation for that too—$15M–$30M in direct standalone value, $200M–$1.5B causally attributable (~$500M central guess), and $50B–$175B across the downstream category it helped spark (Firebug / modern browser DevTools element inspection and Adblock Plus Element Hiding Helper / uBlock Origin).')
      ]));

      // 3. Other Things Pointing the Same Direction
      wrap.appendChild(makeElement('div', {
        style: { background: 'var(--dr-surface)', border: '1px solid var(--dr-border)', borderLeft: '4px solid var(--dr-amber)', borderRadius: '10px', padding: '15px 18px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: 'var(--dr-shadow-sm)' }
      }, [
        makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
          makeElement('strong', { style: { fontSize: '15px', color: 'var(--dr-text-strong)' } }, 'Other Things Pointing the Same Direction'),
          makeElement('button', { className: 'dr-nav-btn', style: { padding: '4px 10px', fontSize: '11px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' }, onclick: () => globalThis._cadPlanInstance?.selectChapter?.('historical-archive') }, 'Open 1995–1996 Magazine Archive →')
        ]),
        makeElement('p', { style: { margin: 0, fontSize: '13px', color: 'var(--dr-text)', lineHeight: '1.6' } }, 'These AI responses are not coming out of nowhere. Bentley Systems itself claimed in its own documentation that AccuDraw was the greatest invention in the history of computer-aided design, and CAD users across the web—even though the web barely existed when the product shipped in 1994—as well as contemporary industry magazines have said much the same thing.')
      ]));

      // 4. Overview List of Archived Conversations
      const overviewCard = makeElement('div', { style: { background: 'var(--dr-surface)', border: '1px solid var(--dr-border)', borderRadius: '12px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: 'var(--dr-shadow-sm)' } });
      overviewCard.appendChild(makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' } }, [
        makeElement('strong', { style: { fontSize: '14.5px', color: 'var(--dr-text-strong)' } }, `All ${sessions.length} Archived AI Conversations`),
        makeElement('span', { style: { fontSize: '11.5px', color: 'var(--dr-text-subtle)' } }, 'Videos are embedded directly inside their matching conversations below')
      ]));

      const overviewRowsHost = makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '7px' } });
      sessions.forEach((s) => {
        const acc = getAccent(s);
        const isPremise = premiseIds.has(s.id);
        const dateTxt = s.id === 'google-aimode-today' ? featuredVideo.recordedDate : s.dateLabel;
        const kindTxt = s.isSeparateProject ? 'Separate project: Aardvark' : (isPremise ? 'Unnamed (role premise)' : 'Unnamed (web search)');

        const row = makeElement('div', {
          style: {
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap',
            padding: '10px 13px', background: 'var(--dr-surface-2)', border: '1px solid var(--dr-border)',
            borderLeft: `4px solid ${acc.fg}`, borderRadius: '9px', cursor: 'pointer', transition: 'background 0.15s ease, transform 0.12s ease'
          },
          onmouseenter: (e) => { e.currentTarget.style.background = 'var(--dr-surface-muted)'; e.currentTarget.style.transform = 'translateX(2px)'; },
          onmouseleave: (e) => { e.currentTarget.style.background = 'var(--dr-surface-2)'; e.currentTarget.style.transform = 'none'; },
          onclick: () => jumpToSessionCard(s, 'highlights')
        }, [
          makeElement('div', { style: { flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: '3px', minWidth: '0' } }, [
            makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
              makeElement('span', { style: { fontSize: '11px', fontWeight: '800', fontFamily: 'monospace', color: acc.fg, background: acc.bg, border: `1px solid ${acc.bd}`, padding: '1px 8px', borderRadius: '6px' } }, s.provider),
              makeElement('span', { style: { fontSize: '11px', color: 'var(--dr-text-subtle)' } }, `${dateTxt} • ${kindTxt}`)
            ]),
            makeElement('div', { style: { fontSize: '12.5px', fontWeight: '700', color: 'var(--dr-amber)' } }, s.valuationRange)
          ]),
          makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexShrink: '0', flexWrap: 'wrap' } }, [
            s.video ? makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '4px 9px', fontSize: '10.5px', fontFamily: 'monospace', color: 'var(--dr-emerald)', borderColor: 'var(--dr-emerald-border)', background: 'var(--dr-emerald-soft)' },
              onclick: (e) => { e.stopPropagation(); openFloatingVideoDialog(s.video.youtubeId, s.video.title, s.video.recordedDate, s.video.startSec || 0); }
            }, `▶ Video${s.video.startSec > 0 ? ` @ ${formatSec(s.video.startSec)}` : ''}`) : null,
            makeElement('a', { href: s.shareUrl, target: '_blank', rel: 'noopener noreferrer', className: 'dr-nav-btn', style: { padding: '4px 10px', fontSize: '11px', textDecoration: 'none', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' }, onclick: (e) => e.stopPropagation() }, `${s.archiveHost || 'Original'} ↗`),
            makeElement('span', { style: { fontSize: '11.5px', fontWeight: '700', color: 'var(--dr-text-strong)', fontFamily: 'monospace' } }, 'Open ↓')
          ])
        ]);
        overviewRowsHost.appendChild(row);
      });
      overviewCard.appendChild(overviewRowsHost);
      wrap.appendChild(overviewCard);

      // 5. Filter Controls
      const viewModeBtns = new Map();
      const filterButtons = new Map();

      [{ id: 'compact', label: 'Summaries' }, { id: 'highlights', label: 'Key Turns' }, { id: 'full', label: 'Full Transcripts' }].forEach(vm => {
        const b = makeElement('button', { className: `dr-tab-btn ${vm.id === globalViewMode ? 'active' : ''}`, onclick: () => { globalViewMode = vm.id; cardViewOverrides.clear(); renderCards(); } }, vm.label);
        viewModeBtns.set(vm.id, b);
      });

      const countByKey = (k) => sessions.filter(s => s.filterKey === k).length;
      [
        { key: 'all', label: `All (${sessions.length})` },
        { key: 'aistudio', label: `AI Studio (${countByKey('aistudio')})` },
        { key: 'aardvark', label: `Aardvark (${countByKey('aardvark')})` },
        { key: 'google-aimode', label: `Google AI Mode (${countByKey('google-aimode')})` },
        { key: 'chatgpt', label: `ChatGPT (${countByKey('chatgpt')})` },
        { key: 'claude', label: `Claude (${countByKey('claude')})` }
      ].forEach((fd) => {
        const b = makeElement('button', { className: `dr-tab-btn ${fd.key === 'all' ? 'active' : ''}`, onclick: () => { providerFilter = fd.key; renderCards(); } }, fd.label);
        filterButtons.set(fd.key, b);
      });

      wrap.appendChild(makeElement('div', {
        style: { background: 'var(--dr-surface)', border: '1px solid var(--dr-border)', borderRadius: '10px', padding: '9px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', boxShadow: 'var(--dr-shadow-sm)' }
      }, makeElement('div', { style: { display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' } }, [
        ...Array.from(viewModeBtns.values()),
        makeElement('span', { style: { color: 'var(--dr-border-strong)', margin: '0 3px' } }, '|'),
        ...Array.from(filterButtons.values())
      ])));

      const cardsHost = makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px' } });
      wrap.appendChild(cardsHost);

      // 6. Conversation Cards
      const renderCards = () => {
        cardsHost.innerHTML = '';
        viewModeBtns.forEach((btn, id) => btn.classList.toggle('active', globalViewMode === id));
        filterButtons.forEach((btn, key) => btn.classList.toggle('active', providerFilter === key));

        const filtered = sessions.filter((s) => providerFilter === 'all' || s.filterKey === providerFilter);
        filtered.forEach((s) => {
          const acc = getAccent(s);
          const cardMode = cardViewOverrides.get(s.id) || globalViewMode;
          const isPremise = premiseIds.has(s.id);
          const keySet = new Set(s.keyTurnIndices || []);
          const keyTurnCount = s.transcript.filter((t, idx) => keySet.has(idx) || t.isKey).length;
          const totalTurns = s.transcript.length;
          const speaker = s.speakerName || s.provider;
          const displayDate = s.id === 'google-aimode-today' ? `Recorded ${featuredVideo.recordedDate}` : s.dateLabel;
          const tagLabel = s.isSeparateProject ? 'Separate Project • Aardvark' : (isPremise ? 'Unnamed • Role Premise' : 'Unnamed • Live Web Search');
          const tagTokens = s.isSeparateProject
            ? { fg: 'var(--dr-purple)', bg: 'var(--dr-purple-soft)', bd: 'var(--dr-purple-border)' }
            : (isPremise ? { fg: 'var(--dr-amber)', bg: 'var(--dr-amber-soft)', bd: 'var(--dr-amber-border)' } : { fg: 'var(--dr-emerald)', bg: 'var(--dr-emerald-soft)', bd: 'var(--dr-emerald-border)' });

          const card = makeElement('div', {
            id: `llm-val-card-${s.id}`,
            style: { background: 'var(--dr-surface)', border: `1.5px solid ${acc.bd}`, borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--dr-shadow-sm)', scrollMarginTop: '78px' }
          });

          card.appendChild(makeElement('div', {
            style: { padding: '12px 16px', background: 'var(--dr-surface-2)', borderBottom: '1px solid var(--dr-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
          }, [
            makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
              makeElement('span', { style: { fontSize: '12px', fontWeight: '800', padding: '3px 9px', borderRadius: '6px', fontFamily: 'monospace', background: acc.bg, color: acc.fg, border: `1px solid ${acc.bd}` } }, `What ${speaker} Said`),
              makeElement('span', { style: { fontSize: '10.5px', fontWeight: '700', padding: '2px 8px', borderRadius: '10px', background: tagTokens.bg, color: tagTokens.fg, border: `1px solid ${tagTokens.bd}` } }, tagLabel),
              makeElement('span', { style: { fontSize: '11px', color: 'var(--dr-text-subtle)', fontFamily: 'monospace' } }, displayDate)
            ]),
            makeElement('span', { style: { fontSize: '11.5px', fontWeight: '800', fontFamily: 'monospace', color: 'var(--dr-amber)', background: 'var(--dr-amber-soft)', border: '1px solid var(--dr-amber-border)', padding: '3px 9px', borderRadius: '6px' } }, s.valuationRange)
          ]));

          const body = makeElement('div', { style: { padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '12px' } });
          body.appendChild(makeElement('div', { style: { fontSize: '15px', fontWeight: '800', color: 'var(--dr-text-strong)' } }, `${s.provider}: ${s.title}`));

          if (s.video) body.appendChild(buildInlineSessionVideo(s.video, acc));

          body.appendChild(makeElement('div', {
            style: { display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between', padding: '9px 13px', background: acc.bg, border: `1px solid ${acc.bd}`, borderRadius: '9px' }
          }, [
            makeElement('a', { href: s.shareUrl, target: '_blank', rel: 'noopener noreferrer', style: { fontSize: '12.5px', fontWeight: '800', color: acc.fg, textDecoration: 'underline', textUnderlineOffset: '3px' } }, s.archiveActionLabel || `See the actual conversation archived on ${s.archiveHost || 'source'} ↗`),
            makeElement('button', { className: 'dr-nav-btn', style: { padding: '3px 9px', fontSize: '10.5px' }, onclick: (e) => copyWithFeedback(s.shareUrl, e.currentTarget, 'Copied Link') }, 'Copy Link')
          ]));

          body.appendChild(makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.55' } }, s.keySummary));

          const quotesBox = makeElement('div', {
            style: { background: 'var(--dr-surface-2)', border: `1px solid ${acc.bd}`, borderLeft: `4px solid ${acc.fg}`, borderRadius: '8px', padding: '11px 13px', display: 'flex', flexDirection: 'column', gap: '8px' }
          }, [
            makeElement('div', { style: { fontSize: '10.5px', fontFamily: 'monospace', fontWeight: '800', color: acc.fg, textTransform: 'uppercase', letterSpacing: '0.06em' } }, `Verbatim Quotes from ${speaker} — click any quote to jump to it in context`)
          ]);

          (s.highlightedQuotes || []).forEach((q, qIdx) => {
            const matchingTurnIdx = s.transcript.findIndex(t => String(t.text || '').includes(q));
            const canJump = matchingTurnIdx !== -1;
            const qRow = makeElement('div', {
              style: { fontSize: '12.5px', lineHeight: '1.55', cursor: canJump ? 'pointer' : 'default', padding: '4px 6px', borderRadius: '6px', transition: 'background 0.15s ease' },
              onmouseenter: canJump ? (e) => { e.currentTarget.style.background = 'var(--dr-accent-soft)'; } : null,
              onmouseleave: canJump ? (e) => { e.currentTarget.style.background = 'transparent'; } : null,
              onclick: canJump ? () => jumpToSessionCard(s, (keySet.has(matchingTurnIdx) || s.transcript[matchingTurnIdx]?.isKey) ? 'highlights' : 'full', qIdx) : null
            });
            qRow.appendChild(makeElement('mark', {
              style: { backgroundColor: 'var(--dr-highlight-bg)', color: 'var(--dr-highlight-text)', borderBottom: '1.5px solid var(--dr-highlight-border)', fontWeight: '600', padding: '1px 5px', borderRadius: '3px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }
            }, `"${q}"`));
            if (canJump) {
              qRow.appendChild(makeElement('span', { style: { display: 'inline-block', marginLeft: '8px', fontSize: '11px', fontFamily: 'monospace', fontWeight: '700', color: 'var(--dr-accent)', textDecoration: 'underline', textUnderlineOffset: '2px' } }, '↳ Jump to quote in context ↓'));
            }
            quotesBox.appendChild(qRow);
          });
          body.appendChild(quotesBox);

          body.appendChild(makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', paddingTop: '2px' } }, [
            makeElement('button', { className: `dr-tab-btn ${cardMode === 'compact' ? 'active' : ''}`, style: { fontSize: '11px', padding: '4px 10px' }, onclick: () => { cardViewOverrides.set(s.id, 'compact'); renderCards(); } }, 'Summary Only'),
            makeElement('button', { className: `dr-tab-btn ${cardMode === 'highlights' ? 'active' : ''}`, style: { fontSize: '11px', padding: '4px 10px' }, onclick: () => { cardViewOverrides.set(s.id, 'highlights'); renderCards(); } }, `Key Turns (${keyTurnCount})`),
            makeElement('button', { className: `dr-tab-btn ${cardMode === 'full' ? 'active' : ''}`, style: { fontSize: '11px', padding: '4px 10px' }, onclick: () => { cardViewOverrides.set(s.id, 'full'); renderCards(); } }, `Full ${speaker} Transcript (${totalTurns} turns)`)
          ]));

          if (cardMode !== 'compact') {
            const isCardFull = cardMode === 'full';
            const threadWrap = makeElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' } });
            let omittedCount = 0;
            const flushOmitted = () => {
              if (omittedCount > 0) {
                const cnt = omittedCount;
                omittedCount = 0;
                threadWrap.appendChild(makeElement('button', {
                  className: 'dr-nav-btn',
                  style: { alignSelf: 'flex-start', padding: '5px 12px', fontSize: '11px', fontFamily: 'monospace', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)', background: 'var(--dr-accent-soft)', borderRadius: '8px' },
                  onclick: () => { cardViewOverrides.set(s.id, 'full'); renderCards(); }
                }, `Show ${cnt} earlier context turn${cnt === 1 ? '' : 's'} with ${speaker}`));
              }
            };

            s.transcript.forEach((turn, idx) => {
              if (!(isCardFull || keySet.has(idx) || turn.isKey)) { omittedCount++; return; }
              flushOmitted();
              const isUser = turn.role === 'User';
              const turnCard = makeElement('div', {
                'data-turn-card': `${s.id}:${idx}`,
                style: {
                  background: isUser ? 'var(--dr-accent-soft)' : 'var(--dr-surface-2)',
                  border: `1px solid ${isUser ? 'var(--dr-accent-border)' : 'var(--dr-border)'}`,
                  borderLeft: `4px solid ${isUser ? 'var(--dr-accent)' : acc.fg}`,
                  borderRadius: '8px', padding: '12px 14px'
                }
              });
              turnCard.appendChild(makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontFamily: 'monospace', fontSize: '11px', flexWrap: 'wrap', gap: '6px' } }, [
                makeElement('strong', { style: { color: isUser ? 'var(--dr-accent)' : acc.fg, fontSize: '12px' } }, isUser ? `Prompt sent to ${speaker}` : `What ${speaker} said`),
                makeElement('span', { style: { color: 'var(--dr-muted)', fontSize: '10.5px' } }, turn.ts || '')
              ]));
              const bodyBox = makeElement('div');
              CadLlmValuationShowcase._appendFormattedText(bodyBox, turn.text, s.highlightedQuotes || [], s.id);
              turnCard.appendChild(bodyBox);
              threadWrap.appendChild(turnCard);
            });
            flushOmitted();
            body.appendChild(threadWrap);
          }

          card.appendChild(body);
          cardsHost.appendChild(card);
        });
      };

      renderCards();

      if (typeof CadGrandTourDirector !== 'undefined') {
        wrap.appendChild(makeElement('div', {
          style: { background: 'var(--dr-surface)', border: '1px solid var(--dr-border)', borderRadius: '8px', padding: '9px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
        }, [
          makeElement('span', { style: { fontSize: '12px', color: 'var(--dr-text-subtle)' } }, 'There is also a lot more in this workspace—live 3D AccuDraw views, curve tools, SmartLine, and the 1995–1996 magazine pages.'),
          makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
            makeElement('button', { className: 'dr-nav-btn', style: { padding: '4px 10px', fontSize: '11px' }, onclick: () => CadGrandTourDirector.start() }, '▶ Quick Walkthrough'),
            makeElement('button', { className: 'dr-nav-btn', style: { padding: '4px 10px', fontSize: '11px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' }, onclick: () => globalThis._cadPlanInstance?.selectChapter?.('historical-archive') }, '1995–1996 Magazine Archive')
          ])
        ]));
      }

      container.appendChild(wrap);
    }
}

globalThis.CadLlmValuationShowcase = CadLlmValuationShowcase;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationShowcase;
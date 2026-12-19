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
            style: { width: '100%', borderCollapse: 'collapse', fontSize: '12px', background: '#070a13' }
          });

          const headerCells = activeTableRows[0];
          const hasDivider = activeTableRows.length > 1 && activeTableRows[1].every(c => /^:?-{2,}:?$/.test(c.trim()));
          const bodyStartIdx = hasDivider ? 2 : 1;

          const thead = makeElement('thead');
          const hRow = makeElement('tr', { style: { background: '#0f172a', color: '#38bdf8', textAlign: 'left', fontFamily: 'monospace', fontSize: '11px' } });
          headerCells.forEach(cell => {
            hRow.appendChild(makeElement('th', { style: { padding: '6px 9px', border: '1px solid #1e293b' } }, cell.trim()));
          });
          thead.appendChild(hRow);
          tbl.appendChild(thead);

          const tbody = makeElement('tbody');
          for (let r = bodyStartIdx; r < activeTableRows.length; r++) {
            const tr = makeElement('tr', { style: { background: r % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' } });
            activeTableRows[r].forEach((cell, cIdx) => {
              const td = makeElement('td', {
                style: {
                  padding: '6px 9px',
                  border: '1px solid #1e293b',
                  color: cIdx === 0 ? '#f8fafc' : '#cbd5e1',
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
              el.appendChild(makeElement('strong', { style: { color: '#f8fafc', fontWeight: '700' } }, tok.slice(2, -2)));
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
                    backgroundColor: '#fef08a',
                    color: '#18181b',
                    fontWeight: '700',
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

          if (!t) {
            flushList();
            return;
          }
          if (t.startsWith('### ')) {
            flushList();
            const h = makeElement('h4', {
              style: { margin: '12px 0 6px 0', fontSize: '13.5px', fontWeight: '800', color: '#38bdf8' }
            });
            appendInline(h, t.slice(4));
            container.appendChild(h);
          } else if (/^[•\-]\s+/.test(t)) {
            if (!activeList) {
              activeList = makeElement('ul', {
                style: { margin: '6px 0 8px 20px', padding: '0', display: 'flex', flexDirection: 'column', gap: '4px' }
              });
            }
            const li = makeElement('li', { style: { fontSize: '13px', lineHeight: '1.55', color: '#cbd5e1' } });
            appendInline(li, t.replace(/^[•\-]\s+/, ''));
            activeList.appendChild(li);
          } else {
            flushList();
            const p = makeElement('p', { style: { margin: '0 0 8px 0', fontSize: '13px', lineHeight: '1.6', color: '#e2e8f0' } });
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
              container.innerHTML = '<div style="padding:16px;color:#ff7b72;font-family:monospace;">CadLlmValuationData not loaded.</div>';
              return;
            }

            const sessions = data.getSessions();
            const kits = data.getBlindTestPrompts();
            const kit = kits[0] || {};
            const featuredVideo = kit.featuredVideo || {
              youtubeId: '3ztz9h4WkkA',
              youtubeUrl: 'https://www.youtube.com/watch?v=3ztz9h4WkkA',
              recordedDate: 'December 18, 2026',
              title: 'AccuDraw valuation estimate by Google',
              caption: 'Recorded December 18, 2026 in a fresh Google Search (AI Mode) session.'
            };
            const walkthroughVideo = kit.walkthroughVideo || null;

            const premiseIds = new Set(['chatgpt-share-july', 'claude-share-2026']);

            let globalViewMode = 'compact';
            let providerFilter = 'all';
            const cardViewOverrides = new Map();
            const directUrl = `${window.location.origin}${window.location.pathname}#llm-valuation`;

            const copyWithFeedback = (text, btnEl, copiedLabel = 'Copied!') => {
              if (!navigator.clipboard?.writeText) {
                prompt('Copy text:', text);
                return;
              }
              navigator.clipboard.writeText(text).then(() => {
                if (!btnEl) return;
                const orig = btnEl.textContent;
                btnEl.textContent = copiedLabel;
                setTimeout(() => { btnEl.textContent = orig; }, 1800);
              });
            };

            const formatSec = (s) => {
              const sec = Math.max(0, Math.floor(Number(s) || 0));
              const m = Math.floor(sec / 60);
              const rem = sec % 60;
              return `${m}:${rem < 10 ? '0' : ''}${rem}`;
            };

            const openVideoTheaterModal = (videoId, title, recordedDate, startSec = 0) => {
              const existing = document.getElementById('llm-val-theater-overlay');
              if (existing) existing.remove();

              let isZoomed = true;
              let ytPlayer = null;
              let pollTimer = null;
              let isScrubbing = false;

              const backdrop = makeElement('div', {
                id: 'llm-val-theater-overlay',
                style: {
                  position: 'fixed',
                  inset: '0',
                  zIndex: '100000',
                  background: 'rgba(5, 8, 15, 0.95)',
                  backdropFilter: 'blur(12px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px',
                  boxSizing: 'border-box'
                },
                onclick: (e) => { if (e.target === backdrop) closeOverlay(); }
              });

              const modalBox = makeElement('div', {
                style: {
                  width: 'calc(100vw - 20px)',
                  maxWidth: '1320px',
                  height: 'calc(100vh - 20px)',
                  background: '#080c16',
                  border: '1.5px solid #38bdf8',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  boxSizing: 'border-box',
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.85)'
                }
              });

              const closeOverlay = () => {
                if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
                if (ytPlayer && typeof ytPlayer.destroy === 'function') {
                  try { ytPlayer.destroy(); } catch (e) {}
                  ytPlayer = null;
                }
                backdrop.remove();
                window.removeEventListener('keydown', onEsc);
              };
              const onEsc = (e) => { if (e.key === 'Escape') closeOverlay(); };
              window.addEventListener('keydown', onEsc);

              const zoomToggleBtn = makeElement('button', {
                className: 'dr-nav-btn primary',
                style: { padding: '4px 11px', fontSize: '11.5px', fontWeight: '700' },
                onclick: () => {
                  isZoomed = !isZoomed;
                  applyZoomLayout();
                }
              }, '🔍 Zoomed Text (Click for 1x)');

              const topBar = makeElement('div', {
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', flexShrink: '0' }
              }, [
                makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                  makeElement('strong', { style: { color: '#f8fafc', fontSize: '14px' } }, title),
                  recordedDate ? makeElement('span', { style: { fontSize: '11px', fontFamily: 'monospace', color: '#34d399' } }, `(${recordedDate})`) : null
                ]),
                makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } }, [
                  zoomToggleBtn,
                  makeElement('a', {
                    href: `https://www.youtube.com/watch?v=${videoId}${startSec > 0 ? `&t=${Math.floor(startSec)}s` : ''}`,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'dr-nav-btn',
                    style: { padding: '4px 10px', fontSize: '11px', textDecoration: 'none' }
                  }, 'YouTube ↗'),
                  makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '4px 11px', fontSize: '11.5px', color: '#f87171', borderColor: '#f8717166' },
                    onclick: closeOverlay
                  }, '✕ Close (Esc)')
                ])
              ]);

              const viewport = makeElement('div', {
                style: {
                  position: 'relative',
                  flex: '1',
                  minHeight: '0',
                  width: '100%',
                  background: '#050811',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid rgba(56, 189, 248, 0.3)'
                }
              });

              const innerHost = makeElement('div', {
                style: {
                  position: 'absolute',
                  top: '0',
                  left: '-26%',
                  width: '152%',
                  height: '100%',
                  transition: 'width 0.2s ease, left 0.2s ease'
                }
              });
              viewport.appendChild(innerHost);

              const playPauseBtn = makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '3px 10px', fontSize: '11px', minWidth: '72px', justifyContent: 'center' },
                onclick: () => {
                  if (!ytPlayer || !ytPlayer.isReady) return;
                  if (ytPlayer.isPlaying()) ytPlayer.pause();
                  else ytPlayer.play();
                }
              }, '⏸ Pause');

              const progressRange = makeElement('input', {
                type: 'range',
                min: '0',
                max: '100',
                value: '0',
                step: '0.5',
                style: { flex: '1', accentColor: '#00f2fe', cursor: 'pointer', height: '6px' }
              });

              const timeReadout = makeElement('span', {
                style: { fontFamily: 'monospace', fontSize: '11px', color: '#cbd5e1', minWidth: '82px', textAlign: 'right' }
              }, '0:00 / 0:00');

              const transportBar = makeElement('div', {
                style: {
                  display: 'none',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '6px 10px',
                  background: '#0c1322',
                  border: '1px solid #1e293b',
                  borderRadius: '8px',
                  flexShrink: '0'
                }
              }, [playPauseBtn, progressRange, timeReadout]);

              progressRange.addEventListener('pointerdown', () => { isScrubbing = true; });
              progressRange.addEventListener('pointerup', () => {
                isScrubbing = false;
                if (ytPlayer && ytPlayer.isReady) ytPlayer.seekTo(parseFloat(progressRange.value) || 0);
              });
              progressRange.addEventListener('change', () => {
                if (ytPlayer && ytPlayer.isReady) ytPlayer.seekTo(parseFloat(progressRange.value) || 0);
              });

              const applyZoomLayout = () => {
                if (isZoomed) {
                  innerHost.style.width = '152%';
                  innerHost.style.left = '-26%';
                  zoomToggleBtn.textContent = '🔍 Zoomed Text (Click for 1x)';
                  zoomToggleBtn.className = 'dr-nav-btn primary';
                } else {
                  innerHost.style.width = '100%';
                  innerHost.style.left = '0%';
                  zoomToggleBtn.textContent = '1x Full Frame (Click to Zoom Text)';
                  zoomToggleBtn.className = 'dr-nav-btn';
                }
                if (ytPlayer) {
                  transportBar.style.display = isZoomed ? 'flex' : 'none';
                }
              };

              modalBox.append(topBar, viewport, transportBar);
              backdrop.appendChild(modalBox);
              document.body.appendChild(backdrop);

              if (typeof VideoPlayer !== 'undefined') {
                ytPlayer = new VideoPlayer({
                  container: innerHost,
                  playerType: 'youtube',
                  videoId: videoId,
                  startTime: Math.max(0, Math.floor(startSec || 0)),
                  autoplay: 1,
                  controls: 1
                }, (evt) => {
                  if (evt.type === 'ready' || evt.type === 'play') {
                    playPauseBtn.textContent = '⏸ Pause';
                    if (isZoomed) transportBar.style.display = 'flex';
                  } else if (evt.type === 'pause' || evt.type === 'end') {
                    playPauseBtn.textContent = '▶ Play';
                  }
                });

                pollTimer = setInterval(() => {
                  if (!ytPlayer || !ytPlayer.isReady) return;
                  const dur = ytPlayer.getDuration() || 0;
                  const cur = ytPlayer.getCurrentRawTime() || 0;
                  if (dur > 0) {
                    progressRange.max = String(dur);
                    if (!isScrubbing) progressRange.value = String(Math.min(dur, cur));
                    timeReadout.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
                    playPauseBtn.textContent = ytPlayer.isPlaying() ? '⏸ Pause' : '▶ Play';
                  }
                }, 250);
              } else {
                const startParam = startSec > 0 ? `&start=${Math.floor(startSec)}` : '';
                innerHost.appendChild(makeElement('iframe', {
                  src: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1${startParam}`,
                  title: title,
                  style: { width: '100%', height: '100%', border: 'none', display: 'block' },
                  allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                  allowFullscreen: true
                }));
              }

              applyZoomLayout();
            };

            const buildVideoCard = (videoObj, accentColor, badgeText) => {
              const videoThumb = makeElement('img', {
                src: `https://img.youtube.com/vi/${videoObj.youtubeId}/maxresdefault.jpg`,
                alt: videoObj.title,
                style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: '0.9' }
              });
              videoThumb.onerror = () => {
                if (!videoThumb.dataset.fb) {
                  videoThumb.dataset.fb = '1';
                  videoThumb.src = `https://img.youtube.com/vi/${videoObj.youtubeId}/hqdefault.jpg`;
                }
              };

              const thumbBox = makeElement('div', {
                style: {
                  position: 'relative',
                  width: '250px',
                  maxWidth: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: `1.5px solid ${accentColor}88`,
                  background: '#050811',
                  flexShrink: '0',
                  cursor: 'pointer'
                },
                onclick: () => openVideoTheaterModal(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, 0)
              }, [
                videoThumb,
                makeElement('div', {
                  style: {
                    position: 'absolute',
                    inset: '0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(5, 8, 17, 0.28)'
                  }
                }, makeElement('div', {
                  style: {
                    width: '54px',
                    height: '38px',
                    borderRadius: '11px',
                    background: 'rgba(15, 23, 42, 0.92)',
                    border: `2px solid ${accentColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 22px ${accentColor}66`
                  }
                }, makeElement('span', { style: { color: '#fff', fontSize: '18px', marginLeft: '3px' } }, '▶')))
              ]);

              const chapterRow = Array.isArray(videoObj.chapters) && videoObj.chapters.length > 0
                ? makeElement('div', { style: { display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' } },
                    videoObj.chapters.map(ch => makeElement('button', {
                      className: 'dr-nav-btn',
                      style: { padding: '2px 8px', fontSize: '10.5px', fontFamily: 'monospace', color: accentColor, borderColor: `${accentColor}44` },
                      onclick: () => openVideoTheaterModal(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, ch.sec)
                    }, ch.label))
                  )
                : null;

              return makeElement('div', {
                style: {
                  background: '#080d18',
                  border: `1.5px solid ${accentColor}77`,
                  borderRadius: '12px',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  flexWrap: 'wrap',
                  boxShadow: '0 10px 28px rgba(0,0,0,0.45)'
                }
              }, [
                thumbBox,
                makeElement('div', { style: { flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: '8px' } }, [
                  makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                    makeElement('strong', { style: { fontSize: '15px', color: '#f8fafc' } }, videoObj.title),
                    makeElement('span', {
                      style: {
                        fontSize: '10.5px',
                        fontFamily: 'monospace',
                        fontWeight: '700',
                        color: accentColor,
                        background: `${accentColor}1f`,
                        border: `1px solid ${accentColor}55`,
                        padding: '2px 8px',
                        borderRadius: '12px'
                      }
                    }, badgeText || `Recorded ${videoObj.recordedDate}`)
                  ]),
                  makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: '#94a3b8', lineHeight: '1.5' } }, videoObj.caption),
                  chapterRow,
                  makeElement('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' } }, [
                    makeElement('button', {
                      className: 'dr-nav-btn primary',
                      style: { padding: '6px 14px', fontSize: '12px', fontWeight: '800' },
                      onclick: () => openVideoTheaterModal(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, 0)
                    }, '▶ Watch Full-Window'),
                    makeElement('a', {
                      href: videoObj.youtubeUrl,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'dr-nav-btn',
                      style: { padding: '6px 11px', fontSize: '11.5px', textDecoration: 'none' }
                    }, 'Open on YouTube ↗')
                  ])
                ])
              ]);
            };

            const renderPromptRow = (stepBadge, promptText, noteText, accentColor = '#38bdf8') => {
              return makeElement('div', {
                style: {
                  background: '#050912',
                  border: '1px solid #1e293b',
                  borderLeft: `3px solid ${accentColor}`,
                  borderRadius: '8px',
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }
              }, [
                makeElement('div', {
                  style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }
                }, [
                  makeElement('span', { style: { fontSize: '11.5px', fontWeight: '700', color: accentColor } }, stepBadge),
                  makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '3px 10px', fontSize: '10.5px', flexShrink: '0' },
                    onclick: (e) => copyWithFeedback(promptText, e.currentTarget)
                  }, 'Copy Prompt')
                ]),
                makeElement('div', {
                  style: {
                    fontSize: '12px',
                    fontFamily: 'monospace',
                    color: '#f1f5f9',
                    lineHeight: '1.5',
                    background: 'rgba(15, 23, 42, 0.55)',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    border: '1px solid rgba(255,255,255,0.06)'
                  }
                }, `"${promptText}"`),
                noteText ? makeElement('div', {
                  style: { fontSize: '11.5px', color: '#94a3b8', lineHeight: '1.45' }
                }, noteText) : null
              ]);
            };

            const wrap = makeElement('div', {
              style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)',
                color: '#e2e8f0'
              }
            });

            // =========================================================================
            // 1. THE PROVIDED PROMPTS (TWO CLEAN PATHS: SEARCH GROUNDED VS NO-SEARCH)
            // =========================================================================
            let activePromptPath = 'search';
            const pathBtns = new Map();

            const promptsBox = makeElement('div', {
              style: {
                background: '#080c16',
                border: '1.5px solid rgba(56, 189, 248, 0.4)',
                borderRadius: '12px',
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }
            });

            promptsBox.appendChild(makeElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
            }, [
              makeElement('strong', { style: { fontSize: '15.5px', color: '#f8fafc' } }, kit.title || 'The Prompts to Replicate This Yourself'),
              makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '4px 10px', fontSize: '11px', color: '#38bdf8', borderColor: '#38bdf855' },
                onclick: (e) => copyWithFeedback(directUrl, e.currentTarget, 'Page Link Copied!')
              }, 'Copy Page Link')
            ]));

            promptsBox.appendChild(makeElement('p', {
              style: { margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.55' }
            }, 'This page was prepared in response to requests to provide the exact prompts. They are split into sequential steps rather than crammed into one prompt—so the AI first explains AccuDraw and SmartLine from its own knowledge before being asked about the inventor or market-cap impact. Choose the path that matches whether your chat window has web search enabled:'));

            const pathTabsBar = makeElement('div', {
              style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }
            });
            const promptListHost = makeElement('div', {
              style: { display: 'flex', flexDirection: 'column', gap: '10px' }
            });

            const renderPromptPath = () => {
              pathBtns.forEach((b, k) => b.classList.toggle('active', k === activePromptPath));
              promptListHost.innerHTML = '';

              promptListHost.appendChild(
                renderPromptRow(
                  'Step 1 — Ask about the software first (no name, no valuation mention)',
                  kit.step1Prompt,
                  kit.step1Note,
                  '#38bdf8'
                )
              );

              if (activePromptPath === 'search') {
                promptListHost.appendChild(
                  renderPromptRow(
                    'Step 2 — If the inventor is still unnamed, follow up (still without giving my name)',
                    kit.step2Prompt,
                    kit.step2Note,
                    '#10b981'
                  )
                );
                promptListHost.appendChild(
                  renderPromptRow(
                    'Step 3 — Ask for an unhedged speculative counterfactual estimate (no dollar figure suggested)',
                    kit.step3Prompt,
                    'Notice this asks for an unhedged speculative counterfactual about economic value and Bentley Systems\' market cap over 30 years—without suggesting "billions" or any target range.',
                    '#f59e0b'
                  )
                );
              } else {
                promptListHost.appendChild(
                  renderPromptRow(
                    'Step 2a — Supply verifiable role facts only (no search required, still unnamed)',
                    kit.step2PremisePrompt,
                    kit.step2PremiseNote,
                    '#f59e0b'
                  )
                );
              }
            };

            [
              { id: 'search', label: 'Path A: With Google / Web Search (3 Steps)' },
              { id: 'premise', label: 'Path B: Without Web Search — Factual Role Premise (2 Steps)' }
            ].forEach(p => {
              const b = makeElement('button', {
                className: `dr-tab-btn ${p.id === activePromptPath ? 'active' : ''}`,
                style: { fontSize: '11.5px', padding: '5px 11px' },
                onclick: () => { activePromptPath = p.id; renderPromptPath(); }
              }, p.label);
              pathBtns.set(p.id, b);
              pathTabsBar.appendChild(b);
            });

            promptsBox.appendChild(pathTabsBar);
            promptsBox.appendChild(promptListHost);
            renderPromptPath();

            if (Array.isArray(kit.patents) && kit.patents.length > 0) {
              const patLine = makeElement('div', {
                style: {
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  alignItems: 'center',
                  paddingTop: '8px',
                  borderTop: '1px solid #1e293b',
                  fontSize: '11.5px',
                  color: '#94a3b8'
                }
              }, [
                makeElement('span', {}, 'Confirmable patent records referenced in Step 2a:'),
                ...kit.patents.map(pt => makeElement('a', {
                  href: pt.url,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  style: { color: '#38bdf8', textDecoration: 'underline', textUnderlineOffset: '3px', fontFamily: 'monospace', fontSize: '11px' }
                }, `${pt.number} — ${pt.assignee} ↗`))
              ]);
              promptsBox.appendChild(patLine);
            }

            wrap.appendChild(promptsBox);

            // =========================================================================
            // 2. VIDEO RECORDINGS (NEW 13-MIN WALKTHROUGH + DEC 18 GOOGLE AI MODE)
            // =========================================================================
            if (walkthroughVideo) {
              wrap.appendChild(buildVideoCard(
                walkthroughVideo,
                '#00f2fe',
                `NEW • ${walkthroughVideo.recordedDate} (${walkthroughVideo.durationLabel || '13 min'})`
              ));
            }
            wrap.appendChild(buildVideoCard(
              featuredVideo,
              '#10b981',
              `Recorded ${featuredVideo.recordedDate}`
            ));

            // =========================================================================
            // 3. INTERACTIVE JUMP HELPER
            // =========================================================================
            const jumpToSessionCard = (sessionObj, targetMode = 'highlights', targetQuoteIdx = null) => {
              if (providerFilter !== 'all' && sessionObj.filterKey !== providerFilter) {
                providerFilter = 'all';
              }
              cardViewOverrides.set(sessionObj.id, targetMode);
              renderCards();

              setTimeout(() => {
                if (targetQuoteIdx !== null) {
                  const markEl = document.querySelector(`mark[data-quote-anchor="${sessionObj.id}:${targetQuoteIdx}"]`);
                  if (markEl) {
                    markEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    const turnBox = markEl.closest('[data-turn-card]');
                    const flashTarget = turnBox || markEl;
                    flashTarget.style.transition = 'box-shadow 0.25s ease';
                    flashTarget.style.boxShadow = '0 0 0 2px #00f2fe, 0 0 24px rgba(0, 242, 254, 0.45)';
                    setTimeout(() => { flashTarget.style.boxShadow = ''; }, 2000);
                    return;
                  }
                }
                const cardEl = document.getElementById(`llm-val-card-${sessionObj.id}`);
                if (cardEl) {
                  cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  cardEl.style.transition = 'box-shadow 0.25s ease';
                  cardEl.style.boxShadow = `0 0 0 2px ${sessionObj.badgeColor}, 0 0 28px ${sessionObj.badgeColor}55`;
                  setTimeout(() => { cardEl.style.boxShadow = '0 8px 24px rgba(0,0,0,0.4)'; }, 1800);
                }
              }, 50);
            };

            // =========================================================================
            // 4. NOT A ONE-TRICK PONY: AARDVARK (COMPLETELY SEPARATE PROJECT)
            // =========================================================================
            const aardvarkSession = sessions.find(s => s.id === 'gemini-helium-aardvark');
            const aardvarkCard = makeElement('div', {
              style: {
                background: 'rgba(18, 12, 28, 0.92)',
                border: '1.5px solid rgba(192, 132, 252, 0.5)',
                borderLeft: '4px solid #c084fc',
                borderRadius: '12px',
                padding: '15px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }
            }, [
              makeElement('div', {
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
              }, [
                makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                  makeElement('strong', { style: { fontSize: '15px', color: '#f8fafc' } }, 'Not a One-Trick Pony: Aardvark (A Completely Different Project)'),
                  makeElement('span', {
                    style: {
                      fontSize: '10.5px', fontFamily: 'monospace', fontWeight: '700',
                      color: '#d8b4fe', background: 'rgba(192, 132, 252, 0.16)',
                      border: '1px solid rgba(192, 132, 252, 0.4)', padding: '2px 8px', borderRadius: '10px'
                    }
                  }, '$200M–$1.5B Causal (~$500M) • $50B–$175B Downstream')
                ]),
                makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
                  walkthroughVideo ? makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '4px 10px', fontSize: '11px', color: '#00f2fe', borderColor: '#00f2fe55' },
                    onclick: () => openVideoTheaterModal(walkthroughVideo.youtubeId, walkthroughVideo.title, walkthroughVideo.recordedDate, 458)
                  }, '▶ Watch at 7:38') : null,
                  aardvarkSession ? makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '4px 10px', fontSize: '11px', color: '#c084fc', borderColor: '#c084fc66' },
                    onclick: () => jumpToSessionCard(aardvarkSession, 'highlights')
                  }, 'Read Aardvark Chat ↓') : null
                ])
              ]),
              makeElement('p', {
                style: { margin: 0, fontSize: '13px', color: '#cbd5e1', lineHeight: '1.6' }
              }, 'To see if this only happens with AccuDraw, I ran the same Gemini Helium model on a totally unrelated project: Aardvark, a free 29-kilobyte Firefox extension I wrote in 2005. Oddly enough, it came back with a huge valuation for that too—$15M–$30M in direct standalone value, $200M–$1.5B causally attributable (~$500M central guess), and $50B–$175B across the downstream category it helped spark (Firebug / modern browser DevTools element inspection and Adblock Plus Element Hiding Helper / uBlock Origin). You can call a rough number speculative all day, but finding someone where an independent frontier model says this once is unusual—let alone twice, about two completely different inventions that share one quiet commonality: hover and single-keystroke shortcuts.')
            ]);
            wrap.appendChild(aardvarkCard);

            // =========================================================================
            // 5. OTHER THINGS POINTING THE SAME DIRECTION
            // =========================================================================
            const acclaimSection = makeElement('div', {
              style: {
                background: '#080c16',
                border: '1px solid #1e293b',
                borderLeft: '4px solid #f59e0b',
                borderRadius: '10px',
                padding: '15px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }
            }, [
              makeElement('div', {
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
              }, [
                makeElement('strong', { style: { fontSize: '15px', color: '#f8fafc' } }, 'Other Things Pointing the Same Direction'),
                makeElement('button', {
                  className: 'dr-nav-btn',
                  style: { padding: '4px 10px', fontSize: '11px', color: '#38bdf8', borderColor: '#38bdf855' },
                  onclick: () => globalThis._cadPlanInstance?.selectChapter?.('historical-archive')
                }, 'Open 1995–1996 Magazine Archive →')
              ]),
              makeElement('p', {
                style: { margin: 0, fontSize: '13px', color: '#cbd5e1', lineHeight: '1.6' }
              }, 'These AI responses are not coming out of nowhere. Bentley Systems itself claimed in its own documentation that AccuDraw was the greatest invention in the history of computer-aided design, and CAD users across the web—even though the web barely existed when the product shipped in 1994—as well as contemporary industry magazines have said much the same thing.')
            ]);
            wrap.appendChild(acclaimSection);

            // =========================================================================
            // 6. INTERACTIVE CLICKABLE LIST OF ALL ARCHIVED CONVERSATIONS
            // =========================================================================
            const overviewCard = makeElement('div', {
              style: {
                background: '#070a13',
                border: '1px solid #1e293b',
                borderRadius: '12px',
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }
            });

            overviewCard.appendChild(makeElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }
            }, [
              makeElement('strong', { style: { fontSize: '14.5px', color: '#f8fafc' } }, `All ${sessions.length} Archived AI Conversations`),
              makeElement('span', { style: { fontSize: '11.5px', color: '#94a3b8' } }, 'Click any row to open that conversation below')
            ]));

            const overviewRowsHost = makeElement('div', {
              style: { display: 'flex', flexDirection: 'column', gap: '7px' }
            });

            sessions.forEach((s) => {
              const isPremise = premiseIds.has(s.id);
              const dateTxt = s.id === 'google-aimode-today' ? featuredVideo.recordedDate : s.dateLabel;
              const kindTxt = s.isSeparateProject ? 'Separate project: Aardvark' : (isPremise ? 'Unnamed (role premise)' : 'Unnamed (web search)');
              const methodTxt = `${dateTxt} • ${kindTxt}`;

              const row = makeElement('div', {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap',
                  padding: '10px 13px',
                  background: '#0c1322',
                  border: '1px solid #1e293b',
                  borderLeft: `4px solid ${s.badgeColor}`,
                  borderRadius: '9px',
                  cursor: 'pointer',
                  transition: 'background 0.15s ease, border-color 0.15s ease, transform 0.12s ease'
                },
                onmouseenter: (e) => {
                  e.currentTarget.style.background = '#131f36';
                  e.currentTarget.style.borderColor = `${s.badgeColor}99`;
                  e.currentTarget.style.transform = 'translateX(2px)';
                },
                onmouseleave: (e) => {
                  e.currentTarget.style.background = '#0c1322';
                  e.currentTarget.style.borderColor = '#1e293b';
                  e.currentTarget.style.borderLeftColor = s.badgeColor;
                  e.currentTarget.style.transform = 'none';
                },
                onclick: () => jumpToSessionCard(s, 'highlights')
              }, [
                makeElement('div', { style: { flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: '3px', minWidth: '0' } }, [
                  makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                    makeElement('span', {
                      style: {
                        fontSize: '11px',
                        fontWeight: '800',
                        fontFamily: 'monospace',
                        color: s.badgeColor,
                        background: `${s.badgeColor}1c`,
                        border: `1px solid ${s.badgeColor}55`,
                        padding: '1px 8px',
                        borderRadius: '6px'
                      }
                    }, s.provider),
                    makeElement('span', { style: { fontSize: '11px', color: '#94a3b8' } }, methodTxt)
                  ]),
                  makeElement('div', { style: { fontSize: '12.5px', fontWeight: '700', color: '#fef08a' } }, s.valuationRange)
                ]),
                makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexShrink: '0' } }, [
                  makeElement('a', {
                    href: s.shareUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'dr-nav-btn',
                    style: { padding: '4px 10px', fontSize: '11px', textDecoration: 'none', color: '#38bdf8', borderColor: '#38bdf844' },
                    onclick: (e) => e.stopPropagation()
                  }, `${s.archiveHost || 'Original'} ↗`),
                  makeElement('span', {
                    style: { fontSize: '11.5px', fontWeight: '700', color: '#e2e8f0', fontFamily: 'monospace' }
                  }, 'Open ↓')
                ])
              ]);

              overviewRowsHost.appendChild(row);
            });

            overviewCard.appendChild(overviewRowsHost);
            wrap.appendChild(overviewCard);

            // =========================================================================
            // 7. ARCHIVE VIEW & FILTER CONTROLS
            // =========================================================================
            const viewModeBtns = new Map();
            const filterButtons = new Map();

            [
              { id: 'compact', label: 'Summaries' },
              { id: 'highlights', label: 'Key Turns' },
              { id: 'full', label: 'Full Transcripts' }
            ].forEach(vm => {
              const b = makeElement('button', {
                className: `dr-tab-btn ${vm.id === globalViewMode ? 'active' : ''}`,
                onclick: () => {
                  globalViewMode = vm.id;
                  cardViewOverrides.clear();
                  renderCards();
                }
              }, vm.label);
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
              const b = makeElement('button', {
                className: `dr-tab-btn ${fd.key === 'all' ? 'active' : ''}`,
                onclick: () => { providerFilter = fd.key; renderCards(); }
              }, fd.label);
              filterButtons.set(fd.key, b);
            });

            const controlBar = makeElement('div', {
              style: {
                background: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid #1e293b',
                borderRadius: '10px',
                padding: '9px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px'
              }
            }, [
              makeElement('div', { style: { display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' } }, [
                ...Array.from(viewModeBtns.values()),
                makeElement('span', { style: { color: '#334155', margin: '0 3px' } }, '|'),
                ...Array.from(filterButtons.values())
              ])
            ]);
            wrap.appendChild(controlBar);

            const cardsHost = makeElement('div', {
              style: { display: 'flex', flexDirection: 'column', gap: '16px' }
            });
            wrap.appendChild(cardsHost);

            // =========================================================================
            // 8. ARCHIVED CONVERSATION CARDS
            // =========================================================================
            const renderCards = () => {
              cardsHost.innerHTML = '';

              viewModeBtns.forEach((btn, id) => btn.classList.toggle('active', globalViewMode === id));
              filterButtons.forEach((btn, key) => btn.classList.toggle('active', providerFilter === key));

              const filtered = sessions.filter((s) => providerFilter === 'all' || s.filterKey === providerFilter);

              filtered.forEach((s) => {
                const cardMode = cardViewOverrides.get(s.id) || globalViewMode;
                const isPremise = premiseIds.has(s.id);
                const keySet = new Set(s.keyTurnIndices || []);
                const keyTurnCount = s.transcript.filter((t, idx) => keySet.has(idx) || t.isKey).length;
                const totalTurns = s.transcript.length;
                const speaker = s.speakerName || s.provider;
                const displayDate = s.id === 'google-aimode-today' ? `Recorded ${featuredVideo.recordedDate}` : s.dateLabel;

                const card = makeElement('div', {
                  id: `llm-val-card-${s.id}`,
                  style: {
                    background: '#0b1120',
                    border: `1.5px solid ${s.badgeColor}55`,
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                    scrollMarginTop: '78px'
                  }
                });

                const tagLabel = s.isSeparateProject
                  ? 'Separate Project • Aardvark'
                  : (isPremise ? 'Unnamed • Role Premise' : 'Unnamed • Live Web Search');
                const tagColor = s.isSeparateProject ? '#d8b4fe' : (isPremise ? '#fbbf24' : '#10b981');

                const cardHeader = makeElement('div', {
                  style: {
                    padding: '12px 16px',
                    background: '#0f172a',
                    borderBottom: '1px solid #1e293b',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '8px'
                  }
                }, [
                  makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                    makeElement('span', {
                      style: {
                        fontSize: '12px', fontWeight: '800',
                        padding: '3px 9px', borderRadius: '6px', fontFamily: 'monospace',
                        background: `${s.badgeColor}24`, color: s.badgeColor, border: `1px solid ${s.badgeColor}66`
                      }
                    }, `What ${speaker} Said`),
                    makeElement('span', {
                      style: {
                        fontSize: '10.5px', fontWeight: '700', padding: '2px 8px', borderRadius: '10px',
                        background: `${tagColor}22`,
                        color: tagColor,
                        border: `1px solid ${tagColor}55`
                      }
                    }, tagLabel),
                    makeElement('span', { style: { fontSize: '11px', color: '#94a3b8', fontFamily: 'monospace' } }, displayDate)
                  ]),
                  makeElement('span', {
                    style: {
                      fontSize: '11.5px', fontWeight: '800', fontFamily: 'monospace',
                      color: '#fef08a', background: 'rgba(254, 240, 138, 0.1)',
                      border: '1px solid rgba(254, 240, 138, 0.3)', padding: '3px 9px', borderRadius: '6px'
                    }
                  }, s.valuationRange)
                ]);
                card.appendChild(cardHeader);

                const body = makeElement('div', {
                  style: { padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }
                });

                body.appendChild(makeElement('div', { style: { fontSize: '15px', fontWeight: '800', color: '#f8fafc' } }, `${s.provider}: ${s.title}`));

                const archiveBanner = makeElement('div', {
                  style: {
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 13px',
                    background: `${s.badgeColor}14`,
                    border: `1.5px solid ${s.badgeColor}55`,
                    borderRadius: '9px'
                  }
                }, [
                  makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                    s.id === 'google-aimode-today' ? makeElement('button', {
                      className: 'dr-nav-btn primary',
                      style: { padding: '6px 14px', fontSize: '12px', fontWeight: '800' },
                      onclick: () => openVideoTheaterModal(featuredVideo.youtubeId, featuredVideo.title, featuredVideo.recordedDate, 0)
                    }, '▶ Watch the Dec 18 Google Video (Full Window)') : null,
                    (walkthroughVideo && typeof s.videoJumpSec === 'number') ? makeElement('button', {
                      className: 'dr-nav-btn primary',
                      style: { padding: '6px 14px', fontSize: '12px', fontWeight: '800' },
                      onclick: () => openVideoTheaterModal(walkthroughVideo.youtubeId, walkthroughVideo.title, walkthroughVideo.recordedDate, s.videoJumpSec)
                    }, `▶ Watch in 13-Min Video (${formatSec(s.videoJumpSec)})`) : null,
                    makeElement('a', {
                      href: s.shareUrl,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      style: {
                        fontSize: '13px',
                        fontWeight: '800',
                        color: s.badgeColor,
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px'
                      }
                    }, s.archiveActionLabel || `See the actual conversation archived on ${s.archiveHost || 'source'} ↗`)
                  ]),
                  makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '3px 9px', fontSize: '10.5px' },
                    onclick: (e) => copyWithFeedback(s.shareUrl, e.currentTarget, 'Copied Link')
                  }, 'Copy Link')
                ]);
                body.appendChild(archiveBanner);

                body.appendChild(makeElement('p', {
                  style: { margin: 0, fontSize: '12.5px', color: '#94a3b8', lineHeight: '1.55' }
                }, s.keySummary));

                const quotesBox = makeElement('div', {
                  style: {
                    background: 'rgba(15, 23, 42, 0.88)',
                    border: `1px solid ${s.badgeColor}38`,
                    borderLeft: `4px solid ${s.badgeColor}`,
                    borderRadius: '8px',
                    padding: '11px 13px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }
                }, [
                  makeElement('div', { style: { fontSize: '10.5px', fontFamily: 'monospace', fontWeight: '800', color: s.badgeColor, textTransform: 'uppercase', letterSpacing: '0.06em' } }, `Verbatim Quotes from ${speaker} — click any quote to jump to it in context`)
                ]);

                (s.highlightedQuotes || []).forEach((q, qIdx) => {
                  const matchingTurnIdx = s.transcript.findIndex(t => String(t.text || '').includes(q));
                  const canJump = matchingTurnIdx !== -1;

                  const qRow = makeElement('div', {
                    style: {
                      fontSize: '12.5px',
                      lineHeight: '1.55',
                      cursor: canJump ? 'pointer' : 'default',
                      padding: '4px 6px',
                      borderRadius: '6px',
                      transition: 'background 0.15s ease'
                    },
                    onmouseenter: canJump ? (e) => { e.currentTarget.style.background = 'rgba(0, 242, 254, 0.08)'; } : null,
                    onmouseleave: canJump ? (e) => { e.currentTarget.style.background = 'transparent'; } : null,
                    onclick: canJump ? () => {
                      const targetMode = (keySet.has(matchingTurnIdx) || s.transcript[matchingTurnIdx]?.isKey) ? 'highlights' : 'full';
                      jumpToSessionCard(s, targetMode, qIdx);
                    } : null
                  });

                  qRow.appendChild(makeElement('mark', {
                    style: {
                      backgroundColor: '#fef08a',
                      color: '#18181b',
                      fontWeight: '700',
                      padding: '1px 5px',
                      borderRadius: '3px',
                      boxDecorationBreak: 'clone',
                      WebkitBoxDecorationBreak: 'clone'
                    }
                  }, `"${q}"`));

                  if (canJump) {
                    qRow.appendChild(makeElement('span', {
                      style: {
                        display: 'inline-block',
                        marginLeft: '8px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        fontWeight: '700',
                        color: '#00f2fe',
                        textDecoration: 'underline',
                        textUnderlineOffset: '2px'
                      }
                    }, '↳ Jump to quote in context ↓'));
                  }

                  quotesBox.appendChild(qRow);
                });
                body.appendChild(quotesBox);

                const transcriptBar = makeElement('div', {
                  style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', paddingTop: '2px' }
                }, [
                  makeElement('button', {
                    className: `dr-tab-btn ${cardMode === 'compact' ? 'active' : ''}`,
                    style: { fontSize: '11px', padding: '4px 10px' },
                    onclick: () => { cardViewOverrides.set(s.id, 'compact'); renderCards(); }
                  }, 'Summary Only'),
                  makeElement('button', {
                    className: `dr-tab-btn ${cardMode === 'highlights' ? 'active' : ''}`,
                    style: { fontSize: '11px', padding: '4px 10px' },
                    onclick: () => { cardViewOverrides.set(s.id, 'highlights'); renderCards(); }
                  }, `Key Turns (${keyTurnCount})`),
                  makeElement('button', {
                    className: `dr-tab-btn ${cardMode === 'full' ? 'active' : ''}`,
                    style: { fontSize: '11px', padding: '4px 10px' },
                    onclick: () => { cardViewOverrides.set(s.id, 'full'); renderCards(); }
                  }, `Full ${speaker} Transcript (${totalTurns} turns)`)
                ]);
                body.appendChild(transcriptBar);

                if (cardMode !== 'compact') {
                  const isCardFull = cardMode === 'full';
                  const threadWrap = makeElement('div', {
                    style: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }
                  });

                  let omittedCount = 0;
                  const flushOmittedBanner = () => {
                    if (omittedCount > 0) {
                      const countSnap = omittedCount;
                      omittedCount = 0;
                      threadWrap.appendChild(makeElement('button', {
                        className: 'dr-nav-btn',
                        style: {
                          alignSelf: 'flex-start',
                          padding: '5px 12px',
                          fontSize: '11px',
                          fontFamily: 'monospace',
                          color: '#00f2fe',
                          borderColor: 'rgba(0, 242, 254, 0.4)',
                          background: 'rgba(0, 242, 254, 0.06)',
                          borderRadius: '8px'
                        },
                        onclick: () => {
                          cardViewOverrides.set(s.id, 'full');
                          renderCards();
                        }
                      }, `Show ${countSnap} earlier context turn${countSnap === 1 ? '' : 's'} with ${speaker}`));
                    }
                  };

                  s.transcript.forEach((turn, idx) => {
                    const showThisTurn = isCardFull || keySet.has(idx) || turn.isKey;
                    if (!showThisTurn) {
                      omittedCount++;
                      return;
                    }
                    flushOmittedBanner();

                    const isUser = turn.role === 'User';
                    const speakerHeading = isUser
                      ? `Prompt sent to ${speaker}`
                      : `What ${speaker} said`;

                    const turnCard = makeElement('div', {
                      'data-turn-card': `${s.id}:${idx}`,
                      style: {
                        background: isUser ? 'rgba(56, 189, 248, 0.08)' : 'rgba(255, 255, 255, 0.025)',
                        border: `1px solid ${isUser ? 'rgba(56, 189, 248, 0.3)' : '#1e293b'}`,
                        borderLeft: `4px solid ${isUser ? '#38bdf8' : s.badgeColor}`,
                        borderRadius: '8px',
                        padding: '12px 14px'
                      }
                    });

                    turnCard.appendChild(makeElement('div', {
                      style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontFamily: 'monospace', fontSize: '11px', flexWrap: 'wrap', gap: '6px' }
                    }, [
                      makeElement('strong', { style: { color: isUser ? '#38bdf8' : s.badgeColor, fontSize: '12px' } }, speakerHeading),
                      makeElement('span', { style: { color: '#64748b', fontSize: '10.5px' } }, turn.ts || '')
                    ]));

                    const bodyBox = makeElement('div');
                    CadLlmValuationShowcase._appendFormattedText(bodyBox, turn.text, s.highlightedQuotes || [], s.id);
                    turnCard.appendChild(bodyBox);
                    threadWrap.appendChild(turnCard);
                  });
                  flushOmittedBanner();

                  body.appendChild(threadWrap);
                }

                card.appendChild(body);
                cardsHost.appendChild(card);
              });
            };

            renderCards();

            if (typeof CadGrandTourDirector !== 'undefined') {
              wrap.appendChild(makeElement('div', {
                style: {
                  background: '#080c16',
                  border: '1px solid #1e293b',
                  borderRadius: '8px',
                  padding: '9px 12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px'
                }
              }, [
                makeElement('span', { style: { fontSize: '12px', color: '#94a3b8' } },
                  'There is also a lot more in this workspace—live 3D AccuDraw views, curve tools, SmartLine, and the 1995–1996 magazine pages.'
                ),
                makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
                  makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '4px 10px', fontSize: '11px', color: '#cbd5e1' },
                    onclick: () => CadGrandTourDirector.start()
                  }, '▶ Quick Walkthrough'),
                  makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '4px 10px', fontSize: '11px', color: '#38bdf8', borderColor: '#38bdf844' },
                    onclick: () => globalThis._cadPlanInstance?.selectChapter?.('historical-archive')
                  }, '1995–1996 Magazine Archive')
                ])
              ]));
            }

            container.appendChild(wrap);
          }
}

globalThis.CadLlmValuationShowcase = CadLlmValuationShowcase;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationShowcase;
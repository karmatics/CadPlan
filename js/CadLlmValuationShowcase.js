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
              title: 'AccuDraw valuation estimate by Google'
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

            // Non-modal floating, movable, resizable video player dialog (NO dark backdrop!)
            const openFloatingVideoDialog = (videoId, title, recordedDate, startSec = 0) => {
              const cleanStart = Math.max(0, Math.floor(Number(startSec) || 0));
              const existing = globalThis._llmValFloatingVideo;

              // Reuse existing floating dialog so jumping chapters is instant with zero overlapping players
              if (existing && existing.dlg?.element?.isConnected) {
                existing.dlg.bringToFront();
                if (existing.dlg._minimized) existing.dlg.restore();
                existing.setMeta(videoId, title, recordedDate, cleanStart);
                if (existing.currentVideoId === videoId) {
                  if (existing.ytPlayer?.isReady) {
                    existing.ytPlayer.seekTo(cleanStart);
                    existing.ytPlayer.play();
                  } else if (existing.iframeEl) {
                    existing.iframeEl.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&start=${cleanStart}`;
                  }
                } else {
                  existing.currentVideoId = videoId;
                  if (existing.ytPlayer?.isReady) {
                    existing.ytPlayer.loadVideo(videoId, cleanStart);
                  } else if (existing.iframeEl) {
                    existing.iframeEl.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&start=${cleanStart}`;
                  }
                }
                return existing.dlg;
              }

              const stateObj = {
                dlg: null,
                ytPlayer: null,
                iframeEl: null,
                pollTimer: null,
                currentVideoId: videoId,
                isZoomed: false,
                isScrubbing: false,
                setMeta: null
              };

              const hostWrapper = document.createElement('div');
              const innerShell = makeElement('div', {
                style: {
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  height: '100%',
                  background: '#080c16',
                  boxSizing: 'border-box',
                  overflow: 'hidden'
                }
              });
              hostWrapper.appendChild(innerShell);

              const zoomToggleBtn = makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '3px 9px', fontSize: '10.5px', fontWeight: '700' },
                onclick: () => {
                  stateObj.isZoomed = !stateObj.isZoomed;
                  applyZoomLayout();
                }
              }, '🔍 Zoom Text (1.5x)');

              const ytLinkEl = makeElement('a', {
                href: `https://www.youtube.com/watch?v=${videoId}${cleanStart > 0 ? `&t=${cleanStart}s` : ''}`,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'dr-nav-btn',
                style: { padding: '3px 9px', fontSize: '10.5px', textDecoration: 'none' }
              }, 'YouTube ↗');

              const dateBadge = makeElement('span', {
                style: { fontSize: '10px', fontFamily: 'monospace', color: '#34d399' }
              }, recordedDate ? recordedDate : '');

              const dragHint = makeElement('span', {
                style: { fontSize: '10px', color: '#64748b', fontFamily: 'monospace' }
              }, 'Drag titlebar to move • Resize corners');

              const topBar = makeElement('div', {
                style: {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderBottom: '1px solid #1e293b',
                  background: '#0c1322',
                  flexWrap: 'wrap',
                  flexShrink: '0'
                }
              }, [
                makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                  dateBadge,
                  dragHint
                ]),
                makeElement('div', { style: { display: 'flex', gap: '5px', alignItems: 'center', flexWrap: 'wrap' } }, [
                  zoomToggleBtn,
                  ytLinkEl
                ])
              ]);

              const viewport = makeElement('div', {
                style: {
                  position: 'relative',
                  flex: '1',
                  minHeight: '180px',
                  width: '100%',
                  background: '#050811',
                  overflow: 'hidden'
                }
              });

              const innerHost = makeElement('div', {
                style: {
                  position: 'absolute',
                  top: '0',
                  left: '0%',
                  width: '100%',
                  height: '100%',
                  transition: 'width 0.2s ease, left 0.2s ease'
                }
              });
              viewport.appendChild(innerHost);

              const playPauseBtn = makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '2px 9px', fontSize: '10.5px', minWidth: '66px', justifyContent: 'center' },
                onclick: () => {
                  if (!stateObj.ytPlayer?.isReady) return;
                  if (stateObj.ytPlayer.isPlaying()) stateObj.ytPlayer.pause();
                  else stateObj.ytPlayer.play();
                }
              }, '⏸ Pause');

              const progressRange = makeElement('input', {
                type: 'range',
                min: '0',
                max: '100',
                value: '0',
                step: '0.5',
                style: { flex: '1', accentColor: '#00f2fe', cursor: 'pointer', height: '5px' }
              });

              const timeReadout = makeElement('span', {
                style: { fontFamily: 'monospace', fontSize: '10.5px', color: '#cbd5e1', minWidth: '78px', textAlign: 'right' }
              }, '0:00 / 0:00');

              const transportBar = makeElement('div', {
                style: {
                  display: 'none',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 10px',
                  background: '#0c1322',
                  borderTop: '1px solid #1e293b',
                  flexShrink: '0'
                }
              }, [playPauseBtn, progressRange, timeReadout]);

              progressRange.addEventListener('pointerdown', () => { stateObj.isScrubbing = true; });
              progressRange.addEventListener('pointerup', () => {
                stateObj.isScrubbing = false;
                if (stateObj.ytPlayer?.isReady) stateObj.ytPlayer.seekTo(parseFloat(progressRange.value) || 0);
              });
              progressRange.addEventListener('change', () => {
                if (stateObj.ytPlayer?.isReady) stateObj.ytPlayer.seekTo(parseFloat(progressRange.value) || 0);
              });

              const applyZoomLayout = () => {
                if (stateObj.isZoomed) {
                  innerHost.style.width = '152%';
                  innerHost.style.left = '-26%';
                  zoomToggleBtn.textContent = '1x Full Frame';
                  zoomToggleBtn.className = 'dr-nav-btn primary';
                } else {
                  innerHost.style.width = '100%';
                  innerHost.style.left = '0%';
                  zoomToggleBtn.textContent = '🔍 Zoom Text (1.5x)';
                  zoomToggleBtn.className = 'dr-nav-btn';
                }
                if (stateObj.ytPlayer) {
                  transportBar.style.display = stateObj.isZoomed ? 'flex' : 'none';
                }
              };

              stateObj.setMeta = (vid, t, rd, ss) => {
                const titleText = `▶ ${t}${ss > 0 ? ` (${formatSec(ss)})` : ''}`;
                stateObj.dlg?.setTitle?.(titleText);
                dateBadge.textContent = rd || '';
                ytLinkEl.href = `https://www.youtube.com/watch?v=${vid}${ss > 0 ? `&t=${ss}s` : ''}`;
              };

              innerShell.append(topBar, viewport, transportBar);

              const dlgW = Math.min(760, Math.max(340, window.innerWidth - 40));
              const dlgH = Math.min(500, Math.max(300, window.innerHeight - 90));
              const initLeft = Math.max(16, window.innerWidth - dlgW - 24);
              const initTop = Math.max(66, Math.min(110, window.innerHeight - dlgH - 24));

              if (typeof UITools !== 'undefined' && typeof UITools.makeDialog === 'function') {
                const dlg = UITools.makeDialog({
                  title: `▶ ${title}${cleanStart > 0 ? ` (${formatSec(cleanStart)})` : ''}`,
                  contentElement: hostWrapper,
                  size: [dlgW, dlgH],
                  position: [initLeft, initTop],
                  minWidth: 320,
                  minHeight: 240,
                  noPadding: true,
                  allowMaximize: true,
                  allowMinimize: true,
                  onClose: () => {
                    if (stateObj.pollTimer) { clearInterval(stateObj.pollTimer); stateObj.pollTimer = null; }
                    if (stateObj.ytPlayer?.destroy) {
                      try { stateObj.ytPlayer.destroy(); } catch (e) {}
                      stateObj.ytPlayer = null;
                    }
                    if (globalThis._llmValFloatingVideo === stateObj) {
                      globalThis._llmValFloatingVideo = null;
                    }
                  }
                });
                // Give a crisp accent border so the floating window clearly separates from the page behind it
                if (dlg?.element) {
                  dlg.element.style.border = '1.5px solid #00f2fe';
                  dlg.element.style.boxShadow = '0 16px 46px rgba(0, 0, 0, 0.72), 0 0 22px rgba(0, 242, 254, 0.25)';
                }
                stateObj.dlg = dlg;
                globalThis._llmValFloatingVideo = stateObj;
              } else {
                // Graceful fallback if UITools is absent
                hostWrapper.style.cssText = `position:fixed;bottom:18px;right:18px;width:${dlgW}px;height:${dlgH}px;z-index:99999;border:1.5px solid #00f2fe;border-radius:10px;overflow:hidden;box-shadow:0 16px 46px rgba(0,0,0,0.75);`;
                document.body.appendChild(hostWrapper);
              }

              if (typeof VideoPlayer !== 'undefined') {
                stateObj.ytPlayer = new VideoPlayer({
                  container: innerHost,
                  playerType: 'youtube',
                  videoId: videoId,
                  startTime: cleanStart,
                  autoplay: 1,
                  controls: 1
                }, (evt) => {
                  if (evt.type === 'ready' || evt.type === 'play') {
                    playPauseBtn.textContent = '⏸ Pause';
                    if (stateObj.isZoomed) transportBar.style.display = 'flex';
                  } else if (evt.type === 'pause' || evt.type === 'end') {
                    playPauseBtn.textContent = '▶ Play';
                  }
                });

                stateObj.pollTimer = setInterval(() => {
                  if (!stateObj.ytPlayer?.isReady) return;
                  const dur = stateObj.ytPlayer.getDuration() || 0;
                  const cur = stateObj.ytPlayer.getCurrentRawTime() || 0;
                  if (dur > 0) {
                    progressRange.max = String(dur);
                    if (!stateObj.isScrubbing) progressRange.value = String(Math.min(dur, cur));
                    timeReadout.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
                    playPauseBtn.textContent = stateObj.ytPlayer.isPlaying() ? '⏸ Pause' : '▶ Play';
                  }
                }, 250);
              } else {
                const startParam = cleanStart > 0 ? `&start=${cleanStart}` : '';
                stateObj.iframeEl = makeElement('iframe', {
                  src: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1${startParam}`,
                  title: title,
                  style: { width: '100%', height: '100%', border: 'none', display: 'block' },
                  allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                  allowFullscreen: true
                });
                innerHost.appendChild(stateObj.iframeEl);
              }

              applyZoomLayout();
              return stateObj.dlg;
            };

            // Compact playable video thumbnail strip embedded RIGHT INSIDE any conversation card with s.video
            const buildInlineSessionVideo = (videoObj, accentColor) => {
              const thumbImg = makeElement('img', {
                src: `https://img.youtube.com/vi/${videoObj.youtubeId}/maxresdefault.jpg`,
                alt: videoObj.title,
                style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: '0.92' }
              });
              thumbImg.onerror = () => {
                if (!thumbImg.dataset.fb) {
                  thumbImg.dataset.fb = '1';
                  thumbImg.src = `https://img.youtube.com/vi/${videoObj.youtubeId}/hqdefault.jpg`;
                }
              };

              const startSec = Number(videoObj.startSec) || 0;
              const thumbBox = makeElement('div', {
                title: 'Open floating movable video player (keeps page interactive)',
                style: {
                  position: 'relative',
                  width: '216px',
                  maxWidth: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: `1.5px solid ${accentColor}88`,
                  background: '#050811',
                  flexShrink: '0',
                  cursor: 'pointer'
                },
                onclick: () => openFloatingVideoDialog(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, startSec)
              }, [
                thumbImg,
                makeElement('div', {
                  style: {
                    position: 'absolute',
                    inset: '0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(5, 8, 17, 0.25)'
                  }
                }, makeElement('div', {
                  style: {
                    width: '48px',
                    height: '34px',
                    borderRadius: '10px',
                    background: 'rgba(15, 23, 42, 0.92)',
                    border: `2px solid ${accentColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 0 18px ${accentColor}66`
                  }
                }, makeElement('span', { style: { color: '#fff', fontSize: '15px', marginLeft: '2px' } }, '▶'))),
                startSec > 0 ? makeElement('span', {
                  style: {
                    position: 'absolute',
                    bottom: '6px',
                    right: '6px',
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    fontWeight: '800',
                    background: 'rgba(5, 8, 17, 0.88)',
                    color: accentColor,
                    border: `1px solid ${accentColor}66`,
                    borderRadius: '5px',
                    padding: '1px 6px'
                  }
                }, `@ ${formatSec(startSec)}`) : null
              ]);

              const chapterRow = Array.isArray(videoObj.chapters) && videoObj.chapters.length > 0
                ? makeElement('div', { style: { display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' } },
                    videoObj.chapters.map(ch => makeElement('button', {
                      className: 'dr-nav-btn',
                      style: { padding: '2px 7px', fontSize: '10px', fontFamily: 'monospace', color: accentColor, borderColor: `${accentColor}44` },
                      onclick: () => openFloatingVideoDialog(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, ch.sec)
                    }, ch.label))
                  )
                : null;

              return makeElement('div', {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                  padding: '10px 12px',
                  background: '#070b14',
                  border: `1px solid ${accentColor}55`,
                  borderRadius: '10px'
                }
              }, [
                thumbBox,
                makeElement('div', { style: { flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' } }, [
                  makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' } }, [
                    makeElement('strong', { style: { fontSize: '13px', color: '#f8fafc' } }, videoObj.title),
                    videoObj.badge ? makeElement('span', {
                      style: {
                        fontSize: '10px',
                        fontFamily: 'monospace',
                        fontWeight: '700',
                        color: accentColor,
                        background: `${accentColor}1c`,
                        border: `1px solid ${accentColor}55`,
                        padding: '1px 7px',
                        borderRadius: '10px'
                      }
                    }, videoObj.badge) : null
                  ]),
                  videoObj.note ? makeElement('div', { style: { fontSize: '11.5px', color: '#94a3b8', lineHeight: '1.45' } }, videoObj.note) : null,
                  chapterRow,
                  makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } }, [
                    makeElement('button', {
                      className: 'dr-nav-btn primary',
                      style: { padding: '4px 11px', fontSize: '11px', fontWeight: '800' },
                      onclick: () => openFloatingVideoDialog(videoObj.youtubeId, videoObj.title, videoObj.recordedDate, startSec)
                    }, startSec > 0 ? `▶ Play Floating @ ${formatSec(startSec)}` : '▶ Play Floating Video'),
                    makeElement('a', {
                      href: `${videoObj.youtubeUrl}${startSec > 0 ? `&t=${startSec}s` : ''}`,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'dr-nav-btn',
                      style: { padding: '4px 9px', fontSize: '10.5px', textDecoration: 'none' }
                    }, 'YouTube ↗')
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
            // 2. INTERACTIVE JUMP HELPER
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
            // 3. NOT A ONE-TRICK PONY: AARDVARK (COMPLETELY SEPARATE PROJECT)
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
                    onclick: () => openFloatingVideoDialog(walkthroughVideo.youtubeId, walkthroughVideo.title, walkthroughVideo.recordedDate, 458)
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
            // 4. OTHER THINGS POINTING THE SAME DIRECTION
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
            // 5. INTERACTIVE CLICKABLE LIST OF ALL ARCHIVED CONVERSATIONS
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
              makeElement('span', { style: { fontSize: '11.5px', color: '#94a3b8' } }, 'Videos are embedded directly inside their matching conversations below')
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
                makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexShrink: '0', flexWrap: 'wrap' } }, [
                  s.video ? makeElement('button', {
                    className: 'dr-nav-btn',
                    style: { padding: '4px 9px', fontSize: '10.5px', fontFamily: 'monospace', color: '#34d399', borderColor: 'rgba(52, 211, 153, 0.45)', background: 'rgba(16, 185, 129, 0.1)' },
                    onclick: (e) => {
                      e.stopPropagation();
                      openFloatingVideoDialog(s.video.youtubeId, s.video.title, s.video.recordedDate, s.video.startSec || 0);
                    }
                  }, `▶ Video${s.video.startSec > 0 ? ` @ ${formatSec(s.video.startSec)}` : ''}`) : null,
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
            // 6. ARCHIVE VIEW & FILTER CONTROLS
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
            // 7. ARCHIVED CONVERSATION CARDS (WITH EMBEDDED PLAYABLE VIDEO THUMBNAILS)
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

                // Video lives RIGHT INSIDE the matching conversation card!
                if (s.video) {
                  body.appendChild(buildInlineSessionVideo(s.video, s.badgeColor));
                }

                const archiveBanner = makeElement('div', {
                  style: {
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '9px 13px',
                    background: `${s.badgeColor}14`,
                    border: `1.5px solid ${s.badgeColor}55`,
                    borderRadius: '9px'
                  }
                }, [
                  makeElement('a', {
                    href: s.shareUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    style: {
                      fontSize: '12.5px',
                      fontWeight: '800',
                      color: s.badgeColor,
                      textDecoration: 'underline',
                      textUnderlineOffset: '3px'
                    }
                  }, s.archiveActionLabel || `See the actual conversation archived on ${s.archiveHost || 'source'} ↗`),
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
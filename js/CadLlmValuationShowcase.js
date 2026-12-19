class CadLlmValuationShowcase {

  static _appendFormattedText(container, rawText, highlightPhrases = []) {
      const lines = String(rawText || '').split('\n');
      let activeList = null;
      let activeTableRows = null;
      let inCodeBlock = false;
      let codeLines = [];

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
            const hit = highlightPhrases.find((hp) => hp && tok.includes(hp));
            if (hit) {
              const idx = tok.indexOf(hit);
              if (idx > 0) el.appendChild(document.createTextNode(tok.slice(0, idx)));
              el.appendChild(makeElement('mark', {
                style: {
                  backgroundColor: '#fef08a',
                  color: '#18181b',
                  fontWeight: '700',
                  padding: '1px 4px',
                  borderRadius: '3px'
                }
              }, hit));
              const rest = tok.slice(idx + hit.length);
              if (rest) appendInline(el, rest);
            } else {
              el.appendChild(document.createTextNode(tok));
            }
          }
        });
      };

      lines.forEach((line) => {
        const t = line.trim();

        if (t.startsWith('[[CODE:') || t === '[[/CODE]]') {
          flushList();
          flushTable();
          if (t.startsWith('[[CODE:')) {
            inCodeBlock = true;
            codeLines = [];
          } else {
            inCodeBlock = false;
            const pre = makeElement('pre', {
              style: {
                background: '#050811',
                border: '1px solid #1e293b',
                borderRadius: '6px',
                padding: '10px 12px',
                margin: '8px 0 10px 0',
                fontFamily: 'monospace',
                fontSize: '11.5px',
                color: '#7ee787',
                overflowX: 'auto',
                lineHeight: '1.45'
              }
            }, codeLines.join('\n'));
            container.appendChild(pre);
            codeLines = [];
          }
          return;
        }

        if (inCodeBlock) {
          codeLines.push(line);
          return;
        }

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

        const buildZoomableYouTubePlayer = (videoId, title, options = {}) => {
          const startZoom = options.defaultZoom || 'crop';
          let zoomMode = startZoom;
          let isPlaying = Boolean(options.autoplay);

          const playerWrap = makeElement('div', {
            style: { display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }
          });

          const zoomPresets = {
            normal: { aspect: '16 / 9', innerW: '100%', innerLeft: '0%', label: '1x Full Frame' },
            crop:   { aspect: '4 / 3',  innerW: '136%', innerLeft: '-18%', label: 'Crop Side Bars (1.35x)' },
            max:    { aspect: '6 / 5',  innerW: '154%', innerLeft: '-27%', label: 'Max Text Zoom (1.55x)' }
          };

          const viewport = makeElement('div', {
            style: {
              position: 'relative',
              width: '100%',
              aspectRatio: zoomPresets[zoomMode].aspect,
              maxHeight: options.maxHeight || '76vh',
              backgroundColor: '#050811',
              borderRadius: '8px',
              overflow: 'hidden',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              cursor: isPlaying ? 'default' : 'pointer'
            }
          });

          const innerBox = makeElement('div', {
            style: {
              position: 'absolute',
              top: '0',
              left: zoomPresets[zoomMode].innerLeft,
              width: zoomPresets[zoomMode].innerW,
              height: '100%',
              transition: 'width 0.2s ease, left 0.2s ease'
            }
          });
          viewport.appendChild(innerBox);

          const zoomBtns = new Map();
          const applyZoom = (modeKey) => {
            zoomMode = modeKey;
            const p = zoomPresets[modeKey] || zoomPresets.normal;
            viewport.style.aspectRatio = p.aspect;
            innerBox.style.width = p.innerW;
            innerBox.style.left = p.innerLeft;
            zoomBtns.forEach((b, k) => b.classList.toggle('active', k === modeKey));
          };

          const mountIframe = () => {
            isPlaying = true;
            viewport.style.cursor = 'default';
            innerBox.innerHTML = '';
            innerBox.appendChild(makeElement('iframe', {
              src: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`,
              title: title,
              style: { width: '100%', height: '100%', border: 'none', display: 'block' },
              allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
              allowFullscreen: true
            }));
          };

          const mountThumb = () => {
            innerBox.innerHTML = '';
            const thumb = makeElement('img', {
              src: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
              alt: title,
              style: { width: '100%', height: '100%', objectFit: 'cover', opacity: '0.9', display: 'block' }
            });
            thumb.onerror = () => {
              if (!thumb.dataset.fb) {
                thumb.dataset.fb = '1';
                thumb.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
              }
            };

            const overlay = makeElement('div', {
              style: {
                position: 'absolute',
                inset: '0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                background: 'linear-gradient(180deg, rgba(5,8,17,0.12) 0%, rgba(5,8,17,0.52) 100%)'
              }
            }, [
              makeElement('div', {
                style: {
                  width: '72px',
                  height: '50px',
                  borderRadius: '14px',
                  background: 'rgba(15, 23, 42, 0.92)',
                  border: '2px solid #00f2fe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 28px rgba(0, 242, 254, 0.5)'
                }
              }, makeElement('span', { style: { color: '#fff', fontSize: '22px', marginLeft: '4px' } }, '▶')),
              makeElement('span', {
                style: {
                  fontFamily: 'var(--dr-font-sans, system-ui)',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  color: '#f8fafc',
                  background: 'rgba(5, 8, 17, 0.82)',
                  padding: '4px 12px',
                  borderRadius: '14px',
                  border: '1px solid rgba(0, 242, 254, 0.35)'
                }
              }, `Play Video: ${title}`)
            ]);

            innerBox.append(thumb, overlay);
            viewport.onclick = () => {
              if (!isPlaying) mountIframe();
            };
          };

          const openTheaterOverlay = () => {
            const existing = document.getElementById('llm-val-theater-overlay');
            if (existing) existing.remove();

            const backdrop = makeElement('div', {
              id: 'llm-val-theater-overlay',
              style: {
                position: 'fixed',
                inset: '0',
                zIndex: '100000',
                background: 'rgba(5, 8, 15, 0.94)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '14px'
              },
              onclick: (e) => { if (e.target === backdrop) closeOverlay(); }
            });

            const modalBox = makeElement('div', {
              style: {
                width: 'min(1040px, 96vw)',
                maxHeight: '94vh',
                background: '#080c16',
                border: '1.5px solid #38bdf8',
                borderRadius: '12px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                overflow: 'hidden'
              }
            });

            const closeOverlay = () => {
              backdrop.remove();
              window.removeEventListener('keydown', onEsc);
            };
            const onEsc = (e) => { if (e.key === 'Escape') closeOverlay(); };
            window.addEventListener('keydown', onEsc);

            modalBox.appendChild(makeElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }
            }, [
              makeElement('strong', { style: { color: '#f8fafc', fontSize: '13.5px' } }, `${title} (${featuredVideo.recordedDate})`),
              makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '4px 10px', fontSize: '11px', color: '#f87171', borderColor: '#f8717166' },
                onclick: closeOverlay
              }, 'Close (Esc)')
            ]));

            modalBox.appendChild(buildZoomableYouTubePlayer(videoId, title, {
              defaultZoom: zoomMode,
              autoplay: true,
              inTheater: true,
              maxHeight: '80vh'
            }));

            backdrop.appendChild(modalBox);
            document.body.appendChild(backdrop);
          };

          const toolbar = makeElement('div', {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '6px'
            }
          }, [
            makeElement('div', { style: { display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' } }, [
              makeElement('span', { style: { fontSize: '11px', color: '#94a3b8', marginRight: '2px' } }, 'View:'),
              ...Object.entries(zoomPresets).map(([key, cfg]) => {
                const b = makeElement('button', {
                  className: `dr-tab-btn ${key === zoomMode ? 'active' : ''}`,
                  style: { fontSize: '11px', padding: '3px 9px' },
                  onclick: (e) => { e.stopPropagation(); applyZoom(key); }
                }, cfg.label);
                zoomBtns.set(key, b);
                return b;
              })
            ]),
            makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } }, [
              !options.inTheater ? makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '3px 10px', fontSize: '11px', color: '#00f2fe', borderColor: '#00f2fe55' },
                onclick: (e) => { e.stopPropagation(); openTheaterOverlay(); }
              }, '⛶ Bigger Window') : null,
              makeElement('a', {
                href: `https://www.youtube.com/watch?v=${videoId}`,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'dr-nav-btn',
                style: { padding: '3px 9px', fontSize: '11px', textDecoration: 'none' }
              }, 'YouTube ↗')
            ])
          ]);

          if (isPlaying) mountIframe();
          else mountThumb();

          playerWrap.append(toolbar, viewport);
          return playerWrap;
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
        let activePromptPath = 'search'; // 'search' | 'premise'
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
                'Step 2 — Force a web lookup for the inventor (still unnamed)',
                kit.step2Prompt,
                kit.step2Note,
                '#10b981'
              )
            );
            promptListHost.appendChild(
              renderPromptRow(
                'Step 3 — Ask for an open market-cap estimate (no dollar figure suggested)',
                kit.step3Prompt,
                'Notice this asks specifically about economic value and Bentley Systems\' market cap over 30 years—without suggesting "billions" or any target range.',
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
        // 2. FEATURED LIVE GOOGLE RECORDING (FULL WIDTH, READABLE, DATED)
        // =========================================================================
        const videoCard = makeElement('div', {
          style: {
            background: '#080d18',
            border: '1.5px solid rgba(16, 185, 129, 0.45)',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            boxShadow: '0 14px 36px rgba(0,0,0,0.5)'
          }
        }, [
          makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
            makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
              makeElement('strong', { style: { fontSize: '15.5px', color: '#f8fafc' } }, featuredVideo.title),
              makeElement('span', {
                style: {
                  fontSize: '11px',
                  fontFamily: 'monospace',
                  fontWeight: '700',
                  color: '#34d399',
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  padding: '2px 8px',
                  borderRadius: '12px'
                }
              }, `Recorded ${featuredVideo.recordedDate}`)
            ])
          ]),
          makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: '#94a3b8', lineHeight: '1.5' } }, featuredVideo.caption),
          buildZoomableYouTubePlayer(featuredVideo.youtubeId, featuredVideo.title, { defaultZoom: 'crop', maxHeight: '72vh' })
        ]);
        wrap.appendChild(videoCard);

        // =========================================================================
        // 3. COMPACT WORKSPACE WALKTHROUGH STRIP
        // =========================================================================
        if (typeof CadGrandTourDirector !== 'undefined') {
          wrap.appendChild(makeElement('div', {
            style: {
              background: '#080c16',
              border: '1px solid #1e293b',
              borderRadius: '8px',
              padding: '8px 12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px'
            }
          }, [
            makeElement('span', { style: { fontSize: '12px', color: '#94a3b8' } },
              'There is also a lot more in the rest of this workspace—3D AccuDraw views, curve tools, SmartLine, and the 1995–1996 magazine pages.'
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

        // =========================================================================
        // 4. OTHER THINGS POINTING THE SAME DIRECTION
        // =========================================================================
        const acclaimQuotes = kit.acclaimQuotes || [];
        const acclaimGallery = kit.acclaimGallery || [];

        const acclaimSection = makeElement('div', {
          style: {
            background: '#080c16',
            border: '1px solid #1e293b',
            borderLeft: '4px solid #f59e0b',
            borderRadius: '10px',
            padding: '16px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }
        });

        acclaimSection.appendChild(makeElement('div', {
          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
        }, [
          makeElement('strong', { style: { fontSize: '15px', color: '#f8fafc' } }, 'Other Things Pointing the Same Direction'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '4px 10px', fontSize: '11px', color: '#38bdf8', borderColor: '#38bdf855' },
            onclick: () => globalThis._cadPlanInstance?.selectChapter?.('historical-archive')
          }, 'Open 1995–1996 Magazine Archive →')
        ]));

        acclaimSection.appendChild(makeElement('p', {
          style: { margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.55' }
        }, 'The AI responses aren\'t coming out of nowhere. For thirty years, CAD users, competing AutoCAD drafters, trade magazines, and Bentley Systems itself have talked about AccuDraw as one of the biggest leaps in CAD history.'));

        if (acclaimQuotes.length > 0) {
          const qGrid = makeElement('div', {
            style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '10px' }
          }, acclaimQuotes.map(item => makeElement('div', {
            style: {
              background: '#0c1322',
              border: '1px solid #1e293b',
              borderRadius: '8px',
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px'
            }
          }, [
            makeElement('div', { style: { fontSize: '10.5px', fontFamily: 'monospace', fontWeight: '700', color: '#fbbf24' } }, item.tag),
            makeElement('div', { style: { fontSize: '12.5px', color: '#e2e8f0', lineHeight: '1.48', fontStyle: 'italic' } }, `"${item.quote}"`)
          ])));
          acclaimSection.appendChild(qGrid);
        }

        if (acclaimGallery.length > 0) {
          const galleryGrid = makeElement('div', {
            style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginTop: '4px' }
          });
          acclaimGallery.forEach(imgItem => {
            const src = imgItem.src || `images/${imgItem.file}`;
            const thumbCard = makeElement('div', {
              style: {
                background: '#050811',
                border: '1px solid #334155',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'zoom-in',
                display: 'flex',
                flexDirection: 'column'
              },
              onclick: () => {
                if (globalThis._activeDocumentReader?.showLightbox) {
                  globalThis._activeDocumentReader.showLightbox(src, `${imgItem.title || ''}${imgItem.caption ? ' — ' + imgItem.caption : ''}`);
                } else {
                  window.open(src, '_blank');
                }
              }
            }, [
              makeElement('img', { src, alt: imgItem.title || imgItem.file, loading: 'lazy', style: { width: '100%', height: '165px', objectFit: 'cover', display: 'block' } }),
              makeElement('div', { style: { padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: '2px' } }, [
                imgItem.sourceTag ? makeElement('span', { style: { fontSize: '9.5px', fontFamily: 'monospace', color: '#38bdf8', fontWeight: '700' } }, imgItem.sourceTag) : null,
                imgItem.title ? makeElement('strong', { style: { fontSize: '12px', color: '#f8fafc' } }, imgItem.title) : null,
                imgItem.caption ? makeElement('span', { style: { fontSize: '11px', color: '#94a3b8' } }, imgItem.caption) : null
              ])
            ]);
            galleryGrid.appendChild(thumbCard);
          });
          acclaimSection.appendChild(galleryGrid);
        }

        wrap.appendChild(acclaimSection);

        // =========================================================================
        // 5. AT-A-GLANCE TABLE OF ALL 7 ARCHIVED CONVERSATIONS
        // =========================================================================
        const matrixCard = makeElement('div', {
          style: {
            background: '#070a13',
            border: '1px solid #1e293b',
            borderRadius: '10px',
            padding: '14px 16px',
            overflowX: 'auto'
          }
        });
        matrixCard.appendChild(makeElement('div', {
          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }
        }, [
          makeElement('strong', { style: { fontSize: '13.5px', color: '#f8fafc' } }, `All ${sessions.length} Archived AI Conversations`),
          makeElement('span', { style: { fontSize: '11.5px', color: '#94a3b8' } }, 'Click "Read" to jump to any conversation below, or "Original" to open the shared link')
        ]));

        const table = makeElement('table', {
          style: { width: '100%', borderCollapse: 'collapse', fontSize: '12px', fontFamily: 'var(--dr-font-sans, system-ui)' }
        });
        const thead = makeElement('thead');
        thead.innerHTML = `
          <tr style="background:#0f172a;color:#38bdf8;text-align:left;font-family:monospace;font-size:10.5px;">
            <th style="padding:7px 9px;border:1px solid #1e293b;">Platform</th>
            <th style="padding:7px 9px;border:1px solid #1e293b;">When / Method</th>
            <th style="padding:7px 9px;border:1px solid #1e293b;">Estimate</th>
            <th style="padding:7px 9px;border:1px solid #1e293b;">Links</th>
          </tr>
        `;
        table.appendChild(thead);

        const tbody = makeElement('tbody');
        sessions.forEach((s) => {
          const isPremise = premiseIds.has(s.id);
          const dateTxt = s.id === 'google-aimode-today' ? featuredVideo.recordedDate : s.dateLabel;
          const howTested = isPremise ? `${dateTxt} • Unnamed (premise)` : `${dateTxt} • Unnamed (search)`;
          const tr = makeElement('tr', { style: { background: 'rgba(255,255,255,0.015)' } }, [
            makeElement('td', { style: { padding: '7px 9px', border: '1px solid #1e293b', fontWeight: '700', color: s.badgeColor, whiteSpace: 'nowrap' } }, s.provider),
            makeElement('td', { style: { padding: '7px 9px', border: '1px solid #1e293b', color: '#cbd5e1', fontSize: '11px', whiteSpace: 'nowrap' } }, howTested),
            makeElement('td', { style: { padding: '7px 9px', border: '1px solid #1e293b', fontWeight: '700', color: '#fef08a' } }, s.valuationRange),
            makeElement('td', { style: { padding: '7px 9px', border: '1px solid #1e293b', whiteSpace: 'nowrap' } }, [
              makeElement('a', {
                href: s.shareUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                style: { color: '#38bdf8', fontFamily: 'monospace', fontSize: '11px', fontWeight: 'bold', textDecoration: 'none', marginRight: '8px' }
              }, 'Original ↗'),
              makeElement('button', {
                className: 'dr-nav-btn',
                style: { padding: '2px 7px', fontSize: '10px' },
                onclick: () => {
                  if (providerFilter !== 'all' && s.filterKey !== providerFilter) providerFilter = 'all';
                  cardViewOverrides.set(s.id, 'highlights');
                  renderCards();
                  setTimeout(() => {
                    const cardEl = document.getElementById(`llm-val-card-${s.id}`);
                    if (cardEl) cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 40);
                }
              }, 'Read ↓')
            ])
          ]);
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        matrixCard.appendChild(table);
        wrap.appendChild(matrixCard);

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

        [
          { key: 'all', label: `All (${sessions.length})` },
          { key: 'google-aimode', label: 'Google AI Mode (1)' },
          { key: 'chatgpt', label: 'ChatGPT (1)' },
          { key: 'claude', label: 'Claude (1)' },
          { key: 'aistudio', label: 'AI Studio (4)' }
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
          style: { display: 'flex', flexDirection: 'column', gap: '14px' }
        });
        wrap.appendChild(cardsHost);

        // =========================================================================
        // 7. ALL 7 ARCHIVED CONVERSATION CARDS (ZERO TRIMMING)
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

            const sessionYoutubeId = s.youtubeId || (s.id === 'google-aimode-today' ? featuredVideo.youtubeId : null);
            const sessionYoutubeUrl = s.youtubeUrl || (s.id === 'google-aimode-today' ? featuredVideo.youtubeUrl : null);
            const displayDate = s.id === 'google-aimode-today' ? `Recorded ${featuredVideo.recordedDate}` : s.dateLabel;

            const card = makeElement('div', {
              id: `llm-val-card-${s.id}`,
              style: {
                background: '#0b1120',
                border: `1.5px solid ${s.badgeColor}44`,
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)'
              }
            });

            const cardHeader = makeElement('div', {
              style: {
                padding: '10px 14px',
                background: '#0f172a',
                borderBottom: '1px solid #1e293b',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px'
              }
            }, [
              makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' } }, [
                makeElement('span', {
                  style: {
                    fontSize: '10px', fontWeight: '800', textTransform: 'uppercase',
                    padding: '2px 7px', borderRadius: '5px', fontFamily: 'monospace',
                    background: `${s.badgeColor}22`, color: s.badgeColor, border: `1px solid ${s.badgeColor}55`
                  }
                }, s.provider),
                makeElement('span', {
                  style: {
                    fontSize: '10px', fontWeight: '700', padding: '2px 7px', borderRadius: '10px',
                    background: isPremise ? 'rgba(245, 158, 11, 0.14)' : 'rgba(16, 185, 129, 0.14)',
                    color: isPremise ? '#fbbf24' : '#10b981',
                    border: `1px solid ${isPremise ? 'rgba(245, 158, 11, 0.35)' : 'rgba(16, 185, 129, 0.35)'}`
                  }
                }, isPremise ? 'Unnamed • Premise-Based' : 'Unnamed • Live Search'),
                makeElement('span', { style: { fontSize: '11px', color: '#94a3b8', fontFamily: 'monospace' } }, displayDate)
              ]),
              makeElement('div', { style: { display: 'flex', gap: '5px', alignItems: 'center', flexWrap: 'wrap' } }, [
                sessionYoutubeUrl ? makeElement('a', {
                  href: sessionYoutubeUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'dr-nav-btn',
                  style: { padding: '3px 9px', fontSize: '10.5px', color: '#34d399', borderColor: '#10b98155', textDecoration: 'none' }
                }, 'Video ↗') : null,
                makeElement('a', {
                  href: s.shareUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'dr-nav-btn primary',
                  style: { padding: '3px 9px', fontSize: '10.5px', textDecoration: 'none' }
                }, 'Original ↗'),
                makeElement('button', {
                  className: 'dr-nav-btn',
                  style: { padding: '3px 8px', fontSize: '10px' },
                  onclick: (e) => copyWithFeedback(s.shareUrl, e.currentTarget, 'Copied')
                }, 'Copy URL')
              ])
            ]);
            card.appendChild(cardHeader);

            const body = makeElement('div', {
              style: { padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '10px' }
            });

            body.appendChild(makeElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }
            }, [
              makeElement('div', { style: { fontSize: '14.5px', fontWeight: '800', color: '#f8fafc' } }, s.title),
              makeElement('span', {
                style: {
                  fontSize: '11.5px', fontWeight: '800', fontFamily: 'monospace',
                  color: '#fef08a', background: 'rgba(254, 240, 138, 0.1)',
                  border: '1px solid rgba(254, 240, 138, 0.3)', padding: '2px 8px', borderRadius: '6px'
                }
              }, s.valuationRange)
            ]));

            body.appendChild(makeElement('p', {
              style: { margin: 0, fontSize: '12.5px', color: '#94a3b8', lineHeight: '1.5' }
            }, s.keySummary));

            if (sessionYoutubeId && cardMode !== 'compact') {
              body.appendChild(buildZoomableYouTubePlayer(sessionYoutubeId, featuredVideo.title, { defaultZoom: 'crop', maxHeight: '65vh' }));
            }

            const quotesBox = makeElement('div', {
              style: {
                background: 'rgba(15, 23, 42, 0.88)',
                border: `1px solid ${s.badgeColor}38`,
                borderLeft: `4px solid ${s.badgeColor}`,
                borderRadius: '8px',
                padding: '10px 12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }
            }, [
              makeElement('div', { style: { fontSize: '10px', fontFamily: 'monospace', fontWeight: '800', color: s.badgeColor, textTransform: 'uppercase', letterSpacing: '0.06em' } }, 'Verbatim Quotes')
            ]);

            (s.highlightedQuotes || []).forEach((q) => {
              const qLine = makeElement('div', { style: { fontSize: '12.5px', lineHeight: '1.5' } });
              qLine.appendChild(makeElement('mark', {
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
              quotesBox.appendChild(qLine);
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
              }, `Full Thread (${totalTurns} turns)`)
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
                  }, `Expand ${countSnap} earlier context turn${countSnap === 1 ? '' : 's'} in this conversation`));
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
                const turnCard = makeElement('div', {
                  style: {
                    background: isUser ? 'rgba(56, 189, 248, 0.08)' : 'rgba(255, 255, 255, 0.025)',
                    border: `1px solid ${isUser ? 'rgba(56, 189, 248, 0.3)' : '#1e293b'}`,
                    borderLeft: `3.5px solid ${isUser ? '#38bdf8' : s.badgeColor}`,
                    borderRadius: '8px',
                    padding: '12px 14px'
                  }
                });

                turnCard.appendChild(makeElement('div', {
                  style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontFamily: 'monospace', fontSize: '10.5px', flexWrap: 'wrap', gap: '6px' }
                }, [
                  makeElement('strong', { style: { color: isUser ? '#38bdf8' : s.badgeColor } }, turn.role),
                  makeElement('span', { style: { color: '#64748b' } }, turn.ts || '')
                ]));

                const bodyBox = makeElement('div');
                CadLlmValuationShowcase._appendFormattedText(bodyBox, turn.text, s.highlightedQuotes || []);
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
        container.appendChild(wrap);
      }
}

globalThis.CadLlmValuationShowcase = CadLlmValuationShowcase;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationShowcase;
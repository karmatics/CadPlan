class CadMagazineProofingTool {
  /**
   * Visual Proofing & 4-Corner Perspective Exhibit Cropper for Magazine Replica Pages.
   * Modes:
   *  - replica:  Proportionally scaled HTML/CSS/SVG magazine page (lightweight default)
   *  - photo:    Lazy-loaded original magazine photograph (with lightbox zoom)
   *  - split:    Matched-scale Side-by-Side Original Photo vs. HTML Replica
   *  - onion:    Zero-margin Original Photo overlaid on HTML Replica (opacity, blink, X/Y/scale nudge)
   *  - cropper:  4-corner homography perspective dewarp + lean JPEG/PNG exhibit slicer
   */
  static render(container, options = {}) {
    container.innerHTML = '';

    const article = options.article || {};
    const pageUrl = options.pageUrl || '';
    const resolveUrl = typeof options.resolveUrl === 'function'
      ? options.resolveUrl
      : (rel) => `/accudraw/${String(rel || '').replace(/^\/+/, '')}`;

    const photoList = [article.photoFile, ...(article.altPhotoFiles || [])].filter(Boolean);
    const exhibits = Array.isArray(article.exhibits) ? article.exhibits : [];

    const state = {
      mode: options.initialMode || 'replica',
      activePhotoFile: photoList[0] || null,
      isExpanded: false,
      onionOpacity: 0.45,
      onionBlinkHidden: false,
      onionScale: 1.0,
      onionOffsetX: 0,
      onionOffsetY: 0,
      selectedExhibitIdx: 0,
      cropMaxWidth: 900,
      cropQuality: 0.88,
      exhibitStatus: new Map(),
      corners: [
        { x: 0.12, y: 0.15 },
        { x: 0.55, y: 0.15 },
        { x: 0.55, y: 0.52 },
        { x: 0.12, y: 0.52 }
      ]
    };

    const stageCleanups = [];
    const flushStageCleanups = () => {
      while (stageCleanups.length > 0) {
        const fn = stageCleanups.pop();
        try { fn(); } catch (e) {}
      }
    };

    const wrap = makeElement('div', {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: '100%'
      }
    });

    const applyExpandedLayout = () => {
      if (state.isExpanded) {
        Object.assign(wrap.style, {
          position: 'fixed',
          inset: '12px',
          zIndex: '100020',
          background: 'var(--dr-surface, #ffffff)',
          border: '1.5px solid var(--dr-accent, #0e7490)',
          borderRadius: '12px',
          padding: '12px 14px',
          overflowY: 'auto',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.55)',
          width: 'auto',
          boxSizing: 'border-box'
        });
        expandBtn.textContent = '✕ Exit Wide (Esc)';
        expandBtn.className = 'dr-nav-btn primary';
      } else {
        Object.assign(wrap.style, {
          position: '',
          inset: '',
          zIndex: '',
          background: '',
          border: '',
          borderRadius: '',
          padding: '',
          overflowY: '',
          boxShadow: '',
          width: '100%'
        });
        expandBtn.textContent = '⛶ Expand Wide';
        expandBtn.className = 'dr-nav-btn';
      }
    };

    const onEscKey = (e) => {
      if (e.key === 'Escape' && state.isExpanded) {
        state.isExpanded = false;
        applyExpandedLayout();
      }
    };
    window.addEventListener('keydown', onEscKey);

    const probeExhibits = () => {
      exhibits.forEach((ex) => {
        state.exhibitStatus.set(ex.src, 'checking');
        const img = new Image();
        img.onload = () => {
          state.exhibitStatus.set(ex.src, 'ok');
          renderExhibitBadges();
        };
        img.onerror = () => {
          state.exhibitStatus.set(ex.src, 'missing');
          renderExhibitBadges();
        };
        img.src = resolveUrl(ex.src);
      });
    };

    const modeBtns = new Map();
    const modes = [
      { id: 'replica', label: '📄 HTML Replica' },
      { id: 'photo', label: '📷 Original Photo' },
      { id: 'split', label: '◫ Side-by-Side' },
      { id: 'onion', label: '👁️ Onion-Skin Overlay' },
      { id: 'cropper', label: '✂️ Crop Exhibits' }
    ];

    const exhibitBadgeStrip = makeElement('div', {
      style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }
    });

    const renderExhibitBadges = () => {
      exhibitBadgeStrip.innerHTML = '';
      if (exhibits.length === 0) return;

      exhibits.forEach((ex, idx) => {
        const st = state.exhibitStatus.get(ex.src) || 'checking';
        const isMissing = st === 'missing';
        const isOk = st === 'ok';
        const badge = makeElement('button', {
          className: 'dr-nav-btn',
          title: isMissing
            ? `Missing on disk (${ex.src}) — click to crop from magazine photo`
            : `Present on disk (${ex.src}) — click to inspect or re-crop`,
          style: {
            padding: '2px 8px',
            fontSize: '10.5px',
            fontFamily: 'monospace',
            color: isMissing ? 'var(--dr-danger)' : (isOk ? 'var(--dr-emerald)' : 'var(--dr-text-subtle)'),
            borderColor: isMissing ? 'var(--dr-danger)' : (isOk ? 'var(--dr-emerald-border)' : 'var(--dr-border)'),
            background: isMissing ? 'rgba(239,68,68,0.08)' : (isOk ? 'rgba(16,185,129,0.08)' : 'transparent')
          },
          onclick: () => {
            state.selectedExhibitIdx = idx;
            state.mode = 'cropper';
            renderStage();
          }
        }, `${isMissing ? '⚠ Missing:' : (isOk ? '✓' : '…')} ${ex.label}`);
        exhibitBadgeStrip.appendChild(badge);
      });
    };

    const expandBtn = makeElement('button', {
      className: 'dr-nav-btn',
      style: { padding: '4px 10px', fontSize: '11px', fontWeight: '700' },
      title: 'Expand viewer to full viewport width (great for Side-by-Side & Onion-Skin)',
      onclick: () => {
        state.isExpanded = !state.isExpanded;
        applyExpandedLayout();
      }
    }, '⛶ Expand Wide');

    const photoPicker = photoList.length > 1
      ? makeElement('select', {
          title: 'Choose source magazine photograph',
          style: {
            background: 'var(--dr-surface)',
            color: 'var(--dr-text)',
            border: '1px solid var(--dr-border)',
            borderRadius: '6px',
            padding: '3px 7px',
            fontSize: '11px',
            fontFamily: 'monospace'
          },
          onchange: (e) => {
            state.activePhotoFile = e.target.value;
            renderStage();
          }
        }, photoList.map((f) => makeElement('option', { value: f, selected: f === state.activePhotoFile }, f)))
      : null;

    const toolbar = makeElement('div', {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
        padding: '8px 10px',
        background: 'var(--dr-surface-2)',
        border: '1px solid var(--dr-border)',
        borderRadius: '8px'
      }
    }, [
      makeElement('div', { style: { display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' } },
        modes.map((m) => {
          const b = makeElement('button', {
            className: `dr-tab-btn ${m.id === state.mode ? 'active' : ''}`,
            style: { fontSize: '11px', padding: '4px 9px' },
            disabled: m.id !== 'replica' && !state.activePhotoFile,
            onclick: () => {
              state.mode = m.id;
              renderStage();
            }
          }, m.label);
          modeBtns.set(m.id, b);
          return b;
        })
      ),
      makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } }, [
        expandBtn,
        photoPicker,
        exhibitBadgeStrip
      ].filter(Boolean))
    ]);
    wrap.appendChild(toolbar);

    const stageHost = makeElement('div', {
      style: { width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }
    });
    wrap.appendChild(stageHost);

    /**
     * Renders the magazine HTML page at its true full print width (816px–920px),
     * strips outer desk padding inside the iframe, and proportionally scales it
     * to fit the slot width with zero squished columns and zero inner scrollbars.
     */
    const makeScaledReplicaHost = () => {
      let naturalW = 816;
      let naturalH = 1056;

      const slot = makeElement('div', {
        style: {
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          background: '#f5f2ed'
        }
      });

      const iframe = makeElement('iframe', {
        src: pageUrl,
        title: article.title || 'Magazine Page Replica',
        scrolling: 'no',
        style: {
          position: 'absolute',
          top: '0',
          left: '0',
          width: `${naturalW}px`,
          height: `${naturalH}px`,
          border: 'none',
          display: 'block',
          background: '#f5f2ed',
          transformOrigin: 'top left'
        }
      });
      slot.appendChild(iframe);

      const syncScale = () => {
        const availW = slot.clientWidth || slot.getBoundingClientRect().width;
        if (!availW || availW < 40) return;
        const scale = availW / naturalW;
        iframe.style.width = `${naturalW}px`;
        iframe.style.height = `${naturalH}px`;
        iframe.style.transform = `scale(${scale})`;
        slot.style.height = `${Math.round(naturalH * scale)}px`;
      };

      const measureIframe = () => {
        try {
          const doc = iframe.contentDocument;
          if (!doc || !doc.body) return;

          if (!doc.getElementById('luno-frameless-print-style')) {
            const st = doc.createElement('style');
            st.id = 'luno-frameless-print-style';
            st.textContent = `
              html, body {
                margin: 0 !important;
                padding: 0 !important;
                background: #f5f2ed !important;
                overflow: hidden !important;
              }
              .page {
                margin: 0 !important;
                box-shadow: none !important;
                max-width: none !important;
              }
            `;
            doc.head.appendChild(st);
          }

          const pageEl = doc.querySelector('.page') || doc.body;
          const computedW = pageEl ? Math.round(pageEl.getBoundingClientRect().width || pageEl.offsetWidth) : 816;
          if (computedW >= 700 && computedW <= 1020) {
            naturalW = computedW;
            iframe.style.width = `${naturalW}px`;
          }

          const measuredH = Math.max(
            pageEl ? Math.ceil(pageEl.scrollHeight || pageEl.getBoundingClientRect().height) : 0,
            doc.body.scrollHeight || 0
          );
          if (measuredH >= 500 && measuredH <= 2600) {
            naturalH = measuredH;
          }
          syncScale();
        } catch (e) {
          syncScale();
        }
      };

      iframe.addEventListener('load', () => {
        measureIframe();
        setTimeout(measureIframe, 350);
        setTimeout(measureIframe, 1100);
      });

      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => syncScale());
        ro.observe(slot);
        stageCleanups.push(() => ro.disconnect());
      } else {
        window.addEventListener('resize', syncScale);
        stageCleanups.push(() => window.removeEventListener('resize', syncScale));
      }

      requestAnimationFrame(syncScale);
      return { slot, iframe, syncScale };
    };

    const getActivePhotoUrl = () => (state.activePhotoFile ? resolveUrl(state.activePhotoFile) : '');

    const renderStage = () => {
      flushStageCleanups();
      modeBtns.forEach((btn, id) => btn.classList.toggle('active', id === state.mode));
      stageHost.innerHTML = '';

      const photoUrl = getActivePhotoUrl();

      if (state.mode === 'replica') {
        const { slot } = makeScaledReplicaHost();
        const frameWrap = makeElement('div', {
          style: {
            width: '100%',
            borderRadius: '8px',
            overflow: 'hidden',
            background: '#f5f2ed',
            border: '1px solid var(--dr-border-strong)',
            boxShadow: 'var(--dr-shadow-sm)'
          }
        }, slot);
        stageHost.appendChild(frameWrap);
        return;
      }

      if (state.mode === 'photo') {
        const photoBox = makeElement('div', {
          style: {
            background: '#111622',
            borderRadius: '8px',
            border: '1px solid var(--dr-border-strong)',
            padding: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px'
          }
        }, [
          makeElement('div', {
            style: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', fontFamily: 'monospace', color: '#94a3b8' }
          }, [
            makeElement('span', {}, `Original Magazine Photo: ${state.activePhotoFile}`),
            makeElement('a', {
              href: photoUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              style: { color: '#38bdf8', textDecoration: 'none' }
            }, 'Open Full-Res Photo ↗')
          ]),
          makeElement('img', {
            src: photoUrl,
            alt: `Original photo of ${article.title}`,
            style: {
              maxWidth: '100%',
              maxHeight: '1100px',
              borderRadius: '6px',
              boxShadow: '0 8px 28px rgba(0,0,0,0.45)',
              cursor: 'zoom-in',
              display: 'block'
            },
            onclick: () => {
              if (globalThis._activeDocumentReader?.showLightbox) {
                globalThis._activeDocumentReader.showLightbox(photoUrl, `${article.title} (${state.activePhotoFile})`);
              } else {
                window.open(photoUrl, '_blank');
              }
            }
          })
        ]);
        stageHost.appendChild(photoBox);
        return;
      }

      if (state.mode === 'split') {
        const { slot } = makeScaledReplicaHost();
        const grid = makeElement('div', {
          style: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            alignItems: 'start',
            width: '100%'
          }
        }, [
          makeElement('div', {
            style: {
              background: '#111622',
              borderRadius: '8px',
              border: '1px solid var(--dr-border-strong)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }
          }, [
            makeElement('div', {
              style: { padding: '6px 10px', background: '#0b101b', borderBottom: '1px solid #1e293b', fontSize: '11px', fontFamily: 'monospace', color: '#94a3b8', fontWeight: '700', display: 'flex', justifyContent: 'space-between' }
            }, [
              makeElement('span', {}, `📷 Original (${state.activePhotoFile})`),
              makeElement('span', { style: { color: '#64748b' } }, 'Click to zoom')
            ]),
            makeElement('img', {
              src: photoUrl,
              alt: article.title,
              style: { width: '100%', height: 'auto', display: 'block', cursor: 'zoom-in' },
              onclick: () => globalThis._activeDocumentReader?.showLightbox?.(photoUrl, article.title)
            })
          ]),
          makeElement('div', {
            style: {
              background: '#f5f2ed',
              borderRadius: '8px',
              border: '1px solid var(--dr-border-strong)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }
          }, [
            makeElement('div', {
              style: { padding: '6px 10px', background: 'var(--dr-surface-2)', borderBottom: '1px solid var(--dr-border)', fontSize: '11px', fontFamily: 'monospace', color: 'var(--dr-text-strong)', fontWeight: '700', display: 'flex', justifyContent: 'space-between' }
            }, [
              makeElement('span', {}, `📄 HTML Replica (${article.id}.html)`),
              makeElement('span', { style: { color: 'var(--dr-accent)' } }, 'Matched Print Scale')
            ]),
            slot
          ])
        ]);
        stageHost.appendChild(grid);
        return;
      }

      if (state.mode === 'onion') {
        const { slot } = makeScaledReplicaHost();
        const overlayImg = makeElement('img', {
          src: photoUrl,
          alt: 'Onion-skin photo overlay',
          style: {
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: 'auto',
            opacity: String(state.onionBlinkHidden ? 0 : state.onionOpacity),
            transformOrigin: 'top center',
            transform: `translate(${state.onionOffsetX}px, ${state.onionOffsetY}px) scale(${state.onionScale})`,
            pointerEvents: 'none',
            transition: 'opacity 0.1s ease'
          }
        });

        const syncOnion = () => {
          overlayImg.style.opacity = String(state.onionBlinkHidden ? 0 : state.onionOpacity);
          overlayImg.style.transform = `translate(${state.onionOffsetX}px, ${state.onionOffsetY}px) scale(${state.onionScale})`;
        };

        const opLabel = makeElement('span', { style: { fontFamily: 'monospace', fontSize: '11px', minWidth: '34px' } }, `${Math.round(state.onionOpacity * 100)}%`);
        const blinkBtn = makeElement('button', {
          className: 'dr-nav-btn',
          style: { padding: '3px 9px', fontSize: '11px' },
          onpointerdown: () => { state.onionBlinkHidden = true; syncOnion(); },
          onpointerup: () => { state.onionBlinkHidden = false; syncOnion(); },
          onpointerleave: () => { state.onionBlinkHidden = false; syncOnion(); }
        }, '👁️ Hold to Hide Photo');

        const controls = makeElement('div', {
          style: {
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            alignItems: 'center',
            padding: '8px 10px',
            background: 'var(--dr-surface-2)',
            border: '1px solid var(--dr-border)',
            borderRadius: '8px',
            fontSize: '11px',
            fontFamily: 'monospace'
          }
        }, [
          makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '6px' } }, [
            'Opacity:',
            makeElement('input', {
              type: 'range', min: '0', max: '1', step: '0.02', value: String(state.onionOpacity),
              style: { width: '110px' },
              oninput: (e) => {
                state.onionOpacity = parseFloat(e.target.value);
                opLabel.textContent = `${Math.round(state.onionOpacity * 100)}%`;
                syncOnion();
              }
            }),
            opLabel
          ]),
          makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '4px' } }, [
            'Scale:',
            makeElement('input', {
              type: 'range', min: '0.75', max: '1.25', step: '0.005', value: String(state.onionScale),
              style: { width: '80px' },
              oninput: (e) => { state.onionScale = parseFloat(e.target.value); syncOnion(); }
            })
          ]),
          makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '4px' } }, [
            'X:',
            makeElement('input', {
              type: 'range', min: '-120', max: '120', step: '1', value: String(state.onionOffsetX),
              style: { width: '70px' },
              oninput: (e) => { state.onionOffsetX = parseInt(e.target.value, 10); syncOnion(); }
            })
          ]),
          makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '4px' } }, [
            'Y:',
            makeElement('input', {
              type: 'range', min: '-120', max: '120', step: '1', value: String(state.onionOffsetY),
              style: { width: '70px' },
              oninput: (e) => { state.onionOffsetY = parseInt(e.target.value, 10); syncOnion(); }
            })
          ]),
          blinkBtn,
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '3px 8px', fontSize: '10.5px' },
            onclick: () => {
              state.onionScale = 1.0;
              state.onionOffsetX = 0;
              state.onionOffsetY = 0;
              renderStage();
            }
          }, 'Reset Align')
        ]);

        slot.appendChild(overlayImg);
        const overlayStage = makeElement('div', {
          style: {
            position: 'relative',
            width: '100%',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid var(--dr-border-strong)',
            background: '#f5f2ed'
          }
        }, slot);

        stageHost.append(controls, overlayStage);
        return;
      }

      if (state.mode === 'cropper') {
        renderCropperUI(stageHost, photoUrl);
      }
    };

    const renderCropperUI = (host, photoUrl) => {
      const activeEx = exhibits[state.selectedExhibitIdx] || {
        label: 'Custom Crop',
        src: 'images/custom_crop.jpg'
      };
      const fileName = String(activeEx.src || 'crop.jpg').split('/').pop();
      const isPng = fileName.toLowerCase().endsWith('.png');

      const exSelect = makeElement('select', {
        style: {
          background: 'var(--dr-surface)',
          color: 'var(--dr-text)',
          border: '1px solid var(--dr-border)',
          borderRadius: '6px',
          padding: '4px 8px',
          fontSize: '11.5px',
          fontFamily: 'monospace'
        },
        onchange: (e) => {
          state.selectedExhibitIdx = parseInt(e.target.value, 10) || 0;
          renderStage();
        }
      }, exhibits.map((ex, i) => {
        const st = state.exhibitStatus.get(ex.src);
        const tag = st === 'missing' ? '[MISSING] ' : (st === 'ok' ? '[OK] ' : '');
        return makeElement('option', { value: String(i), selected: i === state.selectedExhibitIdx }, `${tag}${ex.label} → ${ex.src}`);
      }));

      const infoBar = makeElement('div', {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 10px',
          background: 'var(--dr-surface-2)',
          border: '1px solid var(--dr-border)',
          borderRadius: '8px',
          fontSize: '11px',
          fontFamily: 'monospace'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
          makeElement('strong', { style: { color: 'var(--dr-accent)' } }, 'Target Exhibit:'),
          exhibits.length > 0 ? exSelect : makeElement('span', {}, activeEx.src)
        ]),
        makeElement('span', { style: { color: 'var(--dr-text-subtle)' } }, 'Drag the 4 cyan corners onto the exhibit corners to perspective-flatten & crop.')
      ]);
      host.appendChild(infoBar);

      const grid = makeElement('div', {
        style: {
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 1.35fr) minmax(240px, 0.85fr)',
          gap: '12px',
          alignItems: 'start'
        }
      });

      const srcCanvas = makeElement('canvas', {
        style: {
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '6px',
          cursor: 'crosshair',
          touchAction: 'none'
        }
      });

      const leftBox = makeElement('div', {
        style: {
          background: '#0f141e',
          border: '1px solid var(--dr-border-strong)',
          borderRadius: '8px',
          padding: '8px'
        }
      }, srcCanvas);

      const outCanvas = makeElement('canvas', {
        style: {
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '6px',
          border: '1px solid var(--dr-border)',
          background: '#111'
        }
      });
      const sizeReadout = makeElement('div', {
        style: { fontSize: '11px', fontFamily: 'monospace', color: 'var(--dr-text-subtle)' }
      }, 'Loading magazine photo...');

      const downloadBtn = makeElement('button', {
        className: 'dr-nav-btn primary',
        style: { padding: '5px 12px', fontSize: '11.5px', fontWeight: '700' },
        onclick: () => {
          const mime = isPng ? 'image/png' : 'image/jpeg';
          const dataUrl = outCanvas.toDataURL(mime, state.cropQuality);
          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = fileName;
          a.click();
        }
      }, `💾 Download ${fileName}`);

      const copySpecBtn = makeElement('button', {
        className: 'dr-nav-btn',
        style: { padding: '5px 10px', fontSize: '11px' },
        onclick: () => {
          const spec = {
            sourcePhoto: state.activePhotoFile,
            targetPath: `accudraw/${activeEx.src}`,
            cornersNormalized: state.corners.map((c) => ({ x: +c.x.toFixed(4), y: +c.y.toFixed(4) })),
            outputSize: { width: outCanvas.width, height: outCanvas.height }
          };
          navigator.clipboard?.writeText(JSON.stringify(spec, null, 2));
          copySpecBtn.textContent = '✓ Copied Crop Spec';
          setTimeout(() => { copySpecBtn.textContent = '📋 Copy Crop Coords'; }, 1600);
        }
      }, '📋 Copy Crop Coords');

      const rightBox = makeElement('div', {
        style: {
          background: 'var(--dr-surface-2)',
          border: '1px solid var(--dr-border)',
          borderRadius: '8px',
          padding: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }
      }, [
        makeElement('strong', { style: { fontSize: '12px', fontFamily: 'monospace', color: 'var(--dr-text-strong)' } }, 'Dewarped Preview'),
        outCanvas,
        sizeReadout,
        makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [downloadBtn, copySpecBtn])
      ]);

      grid.append(leftBox, rightBox);
      host.appendChild(grid);

      const sourceImg = new Image();
      sourceImg.crossOrigin = 'anonymous';
      let draggingIdx = -1;

      const drawSourceOverlay = () => {
        if (!sourceImg.naturalWidth) return;
        const maxDispW = 900;
        const scale = Math.min(1, maxDispW / sourceImg.naturalWidth);
        const w = Math.round(sourceImg.naturalWidth * scale);
        const h = Math.round(sourceImg.naturalHeight * scale);
        if (srcCanvas.width !== w || srcCanvas.height !== h) {
          srcCanvas.width = w;
          srcCanvas.height = h;
        }
        const ctx = srcCanvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(sourceImg, 0, 0, w, h);

        const pts = state.corners.map((c) => ({ x: c.x * w, y: c.y * h }));
        ctx.save();
        ctx.fillStyle = 'rgba(0, 242, 254, 0.12)';
        ctx.strokeStyle = '#00f2fe';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        pts.forEach((p, i) => {
          ctx.fillStyle = i === draggingIdx ? '#f59e0b' : '#00f2fe';
          ctx.strokeStyle = '#050811';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#050811';
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(i + 1), p.x, p.y);
        });
        ctx.restore();
      };

      const renderDewarped = () => {
        if (!sourceImg.naturalWidth) return;
        const sw = sourceImg.naturalWidth;
        const sh = sourceImg.naturalHeight;
        const pts = state.corners.map((c) => ({ x: c.x * sw, y: c.y * sh }));
        const topW = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const botW = Math.hypot(pts[2].x - pts[3].x, pts[2].y - pts[3].y);
        const leftH = Math.hypot(pts[3].x - pts[0].x, pts[3].y - pts[0].y);
        const rightH = Math.hypot(pts[2].x - pts[1].x, pts[2].y - pts[1].y);

        let outW = Math.max(40, Math.round(Math.max(topW, botW)));
        let outH = Math.max(40, Math.round(Math.max(leftH, rightH)));
        if (outW > state.cropMaxWidth) {
          const s = state.cropMaxWidth / outW;
          outW = Math.round(outW * s);
          outH = Math.max(40, Math.round(outH * s));
        }

        if (!sourceImg._pixelCache) {
          const tmp = document.createElement('canvas');
          tmp.width = sw;
          tmp.height = sh;
          const tctx = tmp.getContext('2d');
          tctx.drawImage(sourceImg, 0, 0);
          sourceImg._pixelCache = tctx.getImageData(0, 0, sw, sh);
        }
        const srcData = sourceImg._pixelCache.data;

        const H = CadMagazineProofingTool._computeUnitSquareHomography(pts);
        if (!H) return;

        outCanvas.width = outW;
        outCanvas.height = outH;
        const octx = outCanvas.getContext('2d');
        const outImg = octx.createImageData(outW, outH);
        const dst = outImg.data;

        for (let y = 0; y < outH; y++) {
          const v = (y + 0.5) / outH;
          for (let x = 0; x < outW; x++) {
            const u = (x + 0.5) / outW;
            const denom = H[6] * u + H[7] * v + 1;
            const sx = (H[0] * u + H[1] * v + H[2]) / denom;
            const sy = (H[3] * u + H[4] * v + H[5]) / denom;

            const ix = Math.floor(sx);
            const iy = Math.floor(sy);
            const di = (y * outW + x) * 4;

            if (ix >= 0 && iy >= 0 && ix < sw - 1 && iy < sh - 1) {
              const fx = sx - ix;
              const fy = sy - iy;
              const w00 = (1 - fx) * (1 - fy);
              const w10 = fx * (1 - fy);
              const w01 = (1 - fx) * fy;
              const w11 = fx * fy;
              const i00 = (iy * sw + ix) * 4;
              const i10 = i00 + 4;
              const i01 = i00 + sw * 4;
              const i11 = i01 + 4;
              dst[di]     = srcData[i00] * w00 + srcData[i10] * w10 + srcData[i01] * w01 + srcData[i11] * w11;
              dst[di + 1] = srcData[i00 + 1] * w00 + srcData[i10 + 1] * w10 + srcData[i01 + 1] * w01 + srcData[i11 + 1] * w11;
              dst[di + 2] = srcData[i00 + 2] * w00 + srcData[i10 + 2] * w10 + srcData[i01 + 2] * w01 + srcData[i11 + 2] * w11;
              dst[di + 3] = 255;
            } else {
              dst[di] = dst[di + 1] = dst[di + 2] = 245;
              dst[di + 3] = 255;
            }
          }
        }
        octx.putImageData(outImg, 0, 0);

        const mime = isPng ? 'image/png' : 'image/jpeg';
        const approxKb = Math.round((outCanvas.toDataURL(mime, state.cropQuality).length * 0.75) / 1024);
        sizeReadout.textContent = `Output: ${outW} × ${outH}px (~${approxKb} KB ${isPng ? 'PNG' : 'JPEG'})`;
      };

      const getNormPos = (e) => {
        const rect = srcCanvas.getBoundingClientRect();
        return {
          x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
          y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
        };
      };

      srcCanvas.addEventListener('pointerdown', (e) => {
        const p = getNormPos(e);
        let best = -1;
        let bestDist = 0.06;
        state.corners.forEach((c, idx) => {
          const d = Math.hypot(c.x - p.x, c.y - p.y);
          if (d < bestDist) { bestDist = d; best = idx; }
        });
        if (best !== -1) {
          draggingIdx = best;
          srcCanvas.setPointerCapture(e.pointerId);
          drawSourceOverlay();
        }
      });

      srcCanvas.addEventListener('pointermove', (e) => {
        if (draggingIdx === -1) return;
        state.corners[draggingIdx] = getNormPos(e);
        drawSourceOverlay();
      });

      const finishDrag = () => {
        if (draggingIdx === -1) return;
        draggingIdx = -1;
        drawSourceOverlay();
        renderDewarped();
      };
      srcCanvas.addEventListener('pointerup', finishDrag);
      srcCanvas.addEventListener('pointercancel', finishDrag);

      sourceImg.onload = () => {
        drawSourceOverlay();
        renderDewarped();
      };
      sourceImg.onerror = () => {
        sizeReadout.textContent = `Could not load ${photoUrl}`;
      };
      sourceImg.src = photoUrl;
    };

    const cleanupObserver = new MutationObserver(() => {
      if (!document.body.contains(wrap)) {
        flushStageCleanups();
        window.removeEventListener('keydown', onEscKey);
        cleanupObserver.disconnect();
      }
    });
    cleanupObserver.observe(container.parentNode || document.body, { childList: true });

    probeExhibits();
    renderExhibitBadges();
    renderStage();
    container.appendChild(wrap);
  }

  /**
   * Solves 8-DOF planar homography mapping unit square (0,0),(1,0),(1,1),(0,1) -> pts[0..3].
   */
  static _computeUnitSquareHomography(pts) {
    if (!pts || pts.length !== 4) return null;
    const src = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const A = [];
    const b = [];

    for (let i = 0; i < 4; i++) {
      const u = src[i][0];
      const v = src[i][1];
      const x = pts[i].x;
      const y = pts[i].y;
      A.push([u, v, 1, 0, 0, 0, -u * x, -v * x]);
      b.push(x);
      A.push([0, 0, 0, u, v, 1, -u * y, -v * y]);
      b.push(y);
    }

    const n = 8;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
      let pivot = col;
      for (let r = col + 1; r < n; r++) {
        if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
      }
      if (Math.abs(M[pivot][col]) < 1e-10) return null;
      [M[col], M[pivot]] = [M[pivot], M[col]];
      const div = M[col][col];
      for (let c = col; c <= n; c++) M[col][c] /= div;
      for (let r = 0; r < n; r++) {
        if (r === col) continue;
        const factor = M[r][col];
        for (let c = col; c <= n; c++) M[r][c] -= factor * M[col][c];
      }
    }
    return M.map((row) => row[n]);
  }
}

globalThis.CadMagazineProofingTool = CadMagazineProofingTool;
if (typeof module !== 'undefined' && module.exports) module.exports = CadMagazineProofingTool;
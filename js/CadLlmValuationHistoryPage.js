class CadLlmValuationHistoryViewer {
  static _pendingKey = null;
  static _loadPromises = new Map();

  static getSnapshots() {
    return [
      {
        key: 'a31d909b',
        file: 'skeptics-2026-12-18-0735.js',
        shortLabel: 'Dec 18, 7:35 AM (Original)',
        displayDate: 'December 18, 2026 at 7:35 AM PST',
        commit: 'a31d909b2a260bded87882d3c03710bda61c4360',
        shortCommit: 'a31d909b',
        summary: 'First published version of "For the Skeptics": third-person intro, Live 3D Tour banner, full-width Dec 18 Google video, and all 7 original AI conversations (including the 5,000x–10,000x payroll benchmark).'
      },
      {
        key: '428a5dd7',
        file: 'skeptics-2026-12-18-1747.js',
        shortLabel: 'Dec 18, 5:47 PM',
        displayDate: 'December 18, 2026 at 5:47 PM PST',
        commit: '428a5dd7cd819e54d2f1f94ce127b87a58f70b49',
        shortCommit: '428a5dd7',
        summary: 'First-person rewrite with the sequential Step 1–3 / Path A & Path B prompts placed at the top, full-width Google recording, and all 7 archived AI conversations.'
      },
      {
        key: 'c40e35cd',
        file: 'skeptics-2026-12-18-2326.js',
        shortLabel: 'Dec 18, 11:26 PM',
        displayDate: 'December 18, 2026 at 11:26 PM PST',
        commit: 'c40e35cdd1a0a2f99a9b52943ebffb480c250e65',
        shortCommit: 'c40e35cd',
        summary: 'Late-night layout cleanup: trimmed to 6 archived conversations (3,000x–4,000x), compact expandable video card, and clickable conversation overview list.'
      }
    ];
  }

  static resolveSnapshotUrl(fileName) {
    const clean = String(fileName || '').replace(/^\/+/, '');
    if (typeof window !== 'undefined' && window.location) {
      const host = window.location.hostname || '';
      if (host.endsWith('.github.io')) {
        const user = host.split('.')[0] || 'karmatics';
        return `https://${user}.github.io/CadPlan/snapshots/${clean}`;
      }
      if (window.location.protocol === 'about:') {
        try {
          const pHost = window.parent?.location?.hostname || '';
          if (pHost.endsWith('.github.io')) {
            return `https://${pHost.split('.')[0] || 'karmatics'}.github.io/CadPlan/snapshots/${clean}`;
          }
          if (window.parent?.location?.origin && window.parent.location.origin !== 'null') {
            return `${window.parent.location.origin}/CadPlan/snapshots/${clean}`;
          }
        } catch (e) {}
        return `https://karmatics.github.io/CadPlan/snapshots/${clean}`;
      }
    }
    return `/CadPlan/snapshots/${clean}`;
  }

  static async loadSnapshotBundle(snapMeta) {
    if (globalThis.__CadLlmValuationSnapshots?.[snapMeta.key]) {
      return globalThis.__CadLlmValuationSnapshots[snapMeta.key];
    }
    if (this._loadPromises.has(snapMeta.key)) {
      return await this._loadPromises.get(snapMeta.key);
    }

    const url = this.resolveSnapshotUrl(snapMeta.file);
    const p = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      s.onload = () => {
        const loaded = globalThis.__CadLlmValuationSnapshots?.[snapMeta.key];
        if (loaded) resolve(loaded);
        else reject(new Error(`Snapshot ${snapMeta.key} loaded but did not register.`));
      };
      s.onerror = () => {
        this._loadPromises.delete(snapMeta.key);
        reject(new Error(`Failed to load snapshot script: ${url}`));
      };
      document.head.appendChild(s);
    });
    this._loadPromises.set(snapMeta.key, p);
    return await p;
  }

  static openSnapshot(snapshotKey = 'a31d909b') {
      const isDefault = snapshotKey === 'a31d909b';
      const targetHash = isDefault ? '#llm-valuation-dec18' : `#llm-valuation-dec18/${snapshotKey}`;

      const alreadyOnArchive =
        globalThis._cadPlanInstance?.activePageId === 'llm-valuation-dec18' ||
        globalThis._activeDocumentReader?.currentPageId === 'llm-valuation-dec18';

      if (alreadyOnArchive && typeof this._activeSwitchFn === 'function') {
        try {
          if (window.location.protocol !== 'about:' && window.history?.replaceState) {
            window.history.replaceState(null, '', targetHash);
          } else {
            window.location.hash = targetHash;
          }
        } catch (e) {}
        this._activeSwitchFn(snapshotKey);
        return;
      }

      this._pendingKey = snapshotKey;
      if (globalThis._cadPlanInstance?.selectChapter) {
        globalThis._cadPlanInstance.selectChapter('llm-valuation-dec18', null);
      } else if (globalThis._activeDocumentReader?.switchPage) {
        globalThis._activeDocumentReader.switchPage('llm-valuation-dec18', true);
      }

      try {
        if (window.location.protocol !== 'about:' && window.history?.replaceState) {
          window.history.replaceState(null, '', targetHash);
        } else {
          window.location.hash = targetHash;
        }
      } catch (e) {}
    }
  static _detectInitialKey() {
    const snaps = this.getSnapshots();
    if (this._pendingKey && snaps.some(s => s.key === this._pendingKey)) {
      const k = this._pendingKey;
      this._pendingKey = null;
      return k;
    }
    const rawHash = (window.location.hash || '').replace(/^#\/?/, '');
    const parts = rawHash.split('/').filter(Boolean);
    if (parts[0] === 'llm-valuation-dec18' && parts[1]) {
      const found = snaps.find(s => s.key === parts[1] || s.commit.startsWith(parts[1]));
      if (found) return found.key;
    }
    return snaps[0].key;
  }

  static _formatParagraphs(container, paragraphs) {
    const reader = globalThis._activeDocumentReader;
    (paragraphs || []).forEach((para) => {
      const pWrap = makeElement('div', { className: 'dr-block-p-wrap' });
      if (reader && typeof reader._renderFormattedBlockText === 'function') {
        pWrap.appendChild(reader._renderFormattedBlockText(para, true));
      } else {
        pWrap.appendChild(makeElement('p', { className: 'dr-block-p' }, para));
      }
      container.appendChild(pWrap);
    });
  }

  static render(container) {
      container.innerHTML = '';

      const snaps = this.getSnapshots();
      let activeKey = this._detectInitialKey();
      let renderToken = 0;

      const wrap = makeElement('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)',
          color: '#e2e8f0'
        }
      });

      const bannerBox = makeElement('div', {
        style: {
          background: 'rgba(28, 20, 8, 0.94)',
          border: '1.5px solid rgba(245, 158, 11, 0.65)',
          borderLeft: '5px solid #f59e0b',
          borderRadius: '12px',
          padding: '15px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
          boxShadow: '0 10px 28px rgba(0,0,0,0.45)'
        }
      });

      const bannerDateEl = makeElement('strong', { style: { fontSize: '15.5px', color: '#fef3c7' } }, '');
      const bannerCommitBadge = makeElement('span', {
        style: {
          fontSize: '11px',
          fontFamily: 'monospace',
          fontWeight: '700',
          color: '#fbbf24',
          background: 'rgba(245, 158, 11, 0.16)',
          border: '1px solid rgba(245, 158, 11, 0.45)',
          padding: '2px 8px',
          borderRadius: '8px'
        }
      }, '');
      const bannerSummaryEl = makeElement('p', {
        style: { margin: 0, fontSize: '12.5px', color: '#fde68a', lineHeight: '1.55', opacity: '0.92' }
      }, '');

      const copyLinkBtn = makeElement('button', {
        className: 'dr-nav-btn',
        style: { padding: '4px 10px', fontSize: '11px', color: '#fbbf24', borderColor: 'rgba(245, 158, 11, 0.5)' },
        onclick: () => {
          const hash = activeKey === 'a31d909b' ? '#llm-valuation-dec18' : `#llm-valuation-dec18/${activeKey}`;
          const url = `${window.location.origin}${window.location.pathname}${hash}`;
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(url).then(() => {
              const orig = copyLinkBtn.textContent;
              copyLinkBtn.textContent = '✓ Snapshot Link Copied!';
              setTimeout(() => { copyLinkBtn.textContent = orig; }, 1800);
            });
          } else {
            prompt('Direct URL to this dated snapshot:', url);
          }
        }
      }, '🔗 Copy Direct Link');

      const backToCurrentBtn = makeElement('button', {
        className: 'dr-nav-btn primary',
        style: { padding: '4px 11px', fontSize: '11px', fontWeight: '800' },
        onclick: () => {
          if (globalThis._cadPlanInstance?.selectChapter) {
            globalThis._cadPlanInstance.selectChapter('llm-valuation', null);
          } else if (globalThis._activeDocumentReader?.switchPage) {
            globalThis._activeDocumentReader.switchPage('llm-valuation', true);
          }
        }
      }, '← View Current Version');

      bannerBox.appendChild(makeElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
          makeElement('span', { style: { fontSize: '16px' } }, '🕰️'),
          bannerDateEl,
          bannerCommitBadge
        ]),
        makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
          copyLinkBtn,
          backToCurrentBtn
        ])
      ]));

      bannerBox.appendChild(makeElement('div', {
        style: { fontSize: '12px', color: '#cbd5e1', lineHeight: '1.5' }
      }, 'Restored verbatim from the repository\'s Git history with zero rewrites so anyone can inspect how "For the Skeptics" appeared on December 18, 2026 before later cleanups and additions.'));

      bannerBox.appendChild(bannerSummaryEl);

      const pillBtns = new Map();
      const switchToKey = (nextKey, updateHash = false) => {
        if (!snaps.some(s => s.key === nextKey)) return;
        if (activeKey === nextKey && snapshotFrame.childElementCount > 0 && !snapshotFrame.dataset.loading) return;
        activeKey = nextKey;
        if (updateHash) {
          const targetHash = nextKey === 'a31d909b' ? '#llm-valuation-dec18' : `#llm-valuation-dec18/${nextKey}`;
          try {
            if (window.location.protocol !== 'about:' && window.history?.replaceState) {
              window.history.replaceState(null, '', targetHash);
            } else {
              window.location.hash = targetHash;
            }
          } catch (e) {}
        }
        renderActiveSnapshot();
      };

      const switcherBar = makeElement('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          flexWrap: 'wrap',
          paddingTop: '8px',
          borderTop: '1px solid rgba(245, 158, 11, 0.22)'
        }
      }, [
        makeElement('span', { style: { fontSize: '11px', fontFamily: 'monospace', color: '#fbbf24', fontWeight: '700', marginRight: '4px' } }, 'Dec 18 Snapshots:'),
        ...snaps.map(s => {
          const b = makeElement('button', {
            className: `dr-tab-btn ${s.key === activeKey ? 'active' : ''}`,
            style: { fontSize: '11px', padding: '4px 10px' },
            onclick: () => switchToKey(s.key, true)
          }, `${s.shortLabel} (${s.shortCommit})`);
          pillBtns.set(s.key, b);
          return b;
        })
      ]);
      bannerBox.appendChild(switcherBar);
      wrap.appendChild(bannerBox);

      const snapshotFrame = makeElement('div', {
        style: {
          background: '#090d16',
          border: '1.5px solid #1e293b',
          borderRadius: '12px',
          padding: '22px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px'
        }
      });
      wrap.appendChild(snapshotFrame);

      const renderActiveSnapshot = async () => {
        const myToken = ++renderToken;
        const snapMeta = snaps.find(s => s.key === activeKey) || snaps[0];

        pillBtns.forEach((btn, k) => btn.classList.toggle('active', k === snapMeta.key));
        bannerDateEl.textContent = `As this page appeared on ${snapMeta.displayDate}`;
        bannerCommitBadge.textContent = `Git commit ${snapMeta.shortCommit}`;
        bannerSummaryEl.textContent = snapMeta.summary;

        snapshotFrame.dataset.loading = '1';
        snapshotFrame.innerHTML = `<div style="padding:28px;text-align:center;color:#94a3b8;font-family:monospace;">Loading verbatim Git snapshot ${snapMeta.shortCommit} (${snapMeta.displayDate})...</div>`;

        try {
          const bundle = await this.loadSnapshotBundle(snapMeta);
          if (myToken !== renderToken || !wrap.isConnected) return;

          delete snapshotFrame.dataset.loading;
          snapshotFrame.innerHTML = '';

          const meta = bundle.Content?.getMeta ? bundle.Content.getMeta() : { kicker: 'Side Record', title: 'For the Skeptics', subtitle: '' };
          const manifest = bundle.Content?.manifest ? bundle.Content.manifest() : [];

          const origHeader = makeElement('div', {
            style: { borderBottom: '1px solid #1e293b', paddingBottom: '16px', marginBottom: '4px' }
          }, [
            meta.kicker ? makeElement('div', { className: 'dr-kicker', style: { marginBottom: '6px' } }, `${meta.kicker} • Restored Snapshot (${snapMeta.shortLabel})`) : null,
            makeElement('h2', { style: { margin: '0 0 8px 0', fontSize: '1.85rem', fontWeight: '800', color: '#f8fafc', fontFamily: 'var(--dr-font-sans)' } }, meta.title || 'For the Skeptics'),
            meta.subtitle ? makeElement('p', { className: 'dr-subtitle', style: { margin: 0, fontSize: '1.05rem' } }, meta.subtitle) : null
          ]);
          snapshotFrame.appendChild(origHeader);

          manifest.forEach((sec) => {
            if (sec.section === 'back_to_story') return;
            const secEl = makeElement('div', {
              style: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '6px' }
            });
            if (sec.partLabel) {
              secEl.appendChild(makeElement('div', { className: 'dr-section-part', style: { marginBottom: '0' } }, sec.partLabel));
            }
            if (sec.title) {
              secEl.appendChild(makeElement('h3', { style: { margin: '0 0 6px 0', fontSize: '1.3rem', fontWeight: '800', color: '#f8fafc', fontFamily: 'var(--dr-font-sans)' } }, sec.title));
            }
            (sec.blocks || []).forEach((b) => {
              if (b.type === 'component') {
                const mount = makeElement('div', { style: { width: '100%' } });
                secEl.appendChild(mount);
                if (bundle.Showcase && typeof bundle.Showcase.render === 'function') {
                  bundle.Showcase.render(mount);
                }
              } else if (bundle.Content && typeof bundle.Content[b.id] === 'function') {
                const raw = bundle.Content[b.id]();
                const arr = Array.isArray(raw) ? raw : [raw];
                const proseBox = makeElement('div', { style: { fontFamily: 'var(--dr-font-body)' } });
                this._formatParagraphs(proseBox, arr);
                secEl.appendChild(proseBox);
              }
            });
            snapshotFrame.appendChild(secEl);
          });
        } catch (err) {
          if (myToken !== renderToken) return;
          delete snapshotFrame.dataset.loading;
          snapshotFrame.innerHTML = `<div style="padding:20px;color:#ff7b72;font-family:monospace;">Could not load historical snapshot (${snapMeta.shortCommit}): ${err.message}</div>`;
        }
      };

      this._activeSwitchFn = (k) => switchToKey(k, false);
      const onHash = () => {
        if (!wrap.isConnected) return;
        const rawHash = (window.location.hash || '').replace(/^#\/?/, '');
        const parts = rawHash.split('/').filter(Boolean);
        if (parts[0] === 'llm-valuation-dec18') {
          const target = parts[1] ? snaps.find(s => s.key === parts[1] || s.commit.startsWith(parts[1])) : snaps[0];
          if (target && target.key !== activeKey) switchToKey(target.key, false);
        }
      };
      window.addEventListener('hashchange', onHash);

      const obs = new MutationObserver(() => {
        if (!document.body.contains(wrap)) {
          window.removeEventListener('hashchange', onHash);
          if (this._activeSwitchFn) this._activeSwitchFn = null;
          obs.disconnect();
        }
      });
      obs.observe(container.parentNode || document.body, { childList: true, subtree: true });

      container.appendChild(wrap);
      renderActiveSnapshot();
    }
}

class CadLlmValuationHistoryBanner {

  static render(container) {
      container.innerHTML = '';

      const snaps = CadLlmValuationHistoryViewer.getSnapshots();
      const origUrl = `${window.location.origin}${window.location.pathname}#llm-valuation-dec18`;

      const copyBtn = makeElement('button', {
        className: 'dr-nav-btn',
        style: { padding: '3px 9px', fontSize: '10.5px', color: '#94a3b8', borderColor: '#334155' },
        onclick: () => {
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(origUrl).then(() => {
              const orig = copyBtn.textContent;
              copyBtn.textContent = '✓ Link Copied!';
              setTimeout(() => { copyBtn.textContent = orig; }, 1600);
            });
          } else {
            prompt('Direct URL to December 18 archive:', origUrl);
          }
        }
      }, '🔗 Copy Dec 18 Link');

      const strip = makeElement('div', {
        style: {
          background: 'rgba(245, 158, 11, 0.08)',
          border: '1px solid rgba(245, 158, 11, 0.42)',
          borderLeft: '4px solid #f59e0b',
          borderRadius: '10px',
          padding: '11px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)'
        }
      }, [
        makeElement('div', {
          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
        }, [
          makeElement('div', { style: { fontSize: '12.5px', color: '#fde68a', lineHeight: '1.45' } }, [
            makeElement('strong', { style: { color: '#fbbf24' } }, '🕰️ Page History (December 18, 2026 Original Preserved): '),
            'This page was cleaned up and expanded after it was first shared on December 18, 2026. Every original December 18 Git snapshot is preserved verbatim below so you can inspect the exact earlier version:'
          ])
        ]),
        makeElement('div', {
          style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }
        }, [
          ...snaps.map((s, idx) => makeElement('button', {
            className: idx === 0 ? 'dr-nav-btn primary' : 'dr-nav-btn',
            style: idx === 0
              ? { padding: '4px 11px', fontSize: '11px', fontWeight: '800', background: 'linear-gradient(135deg, #d97706 0%, #fbbf24 100%)', color: '#070a13' }
              : { padding: '4px 9px', fontSize: '10.5px', color: '#fde68a', borderColor: 'rgba(245, 158, 11, 0.4)' },
            onclick: () => CadLlmValuationHistoryViewer.openSnapshot(s.key)
          }, idx === 0 ? `View As It Appeared ${s.shortLabel} →` : s.shortLabel)),
          copyBtn
        ])
      ]);

      container.appendChild(strip);
    }
}

class CadLlmValuationHistoryContent {
  static getMeta() {
    return {
      kicker: 'Historical Page Snapshot • Restored Directly From Git',
      title: 'Archive: "For the Skeptics" as It Appeared on December 18, 2026',
      subtitle: 'Exact, unaltered snapshots of the original December 18, 2026 page preserved for full transparency alongside the updated current page.'
    };
  }

  static manifest() {
    return [
      {
        section: 'dec18_snapshot_viewer',
        partLabel: 'Verbatim Git Archive',
        title: 'Original December 18, 2026 Snapshots',
        blocks: [
          { id: 'comp_llm_valuation_history_viewer', type: 'component', component: 'CadLlmValuationHistoryViewer' }
        ]
      }
    ];
  }
}

globalThis.CadLlmValuationHistoryViewer = CadLlmValuationHistoryViewer;
globalThis.CadLlmValuationHistoryBanner = CadLlmValuationHistoryBanner;
globalThis.CadLlmValuationHistoryContent = CadLlmValuationHistoryContent;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CadLlmValuationHistoryViewer,
    CadLlmValuationHistoryBanner,
    CadLlmValuationHistoryContent
  };
}
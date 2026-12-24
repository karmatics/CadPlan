class CadPlan {

  constructor() {
      this.reader = null;
      this.sidePanel = null;
      this.rootElement = null;
      this.activePageId = 'meta';
      this._safeAreaHandler = null;
      this._unsubNotes = null;
      this._pages = [];
    }

  async run(env) {
                    if (this.rootElement) {
                      this.destroy();
                    }

                    if (!env || !env.container) {
                      throw new Error('[CadPlan] run() requires an environment object with a valid container.');
                    }

                    if (typeof DomBasics !== 'undefined' && typeof DomBasics.run === 'function') {
                      DomBasics.run();
                    }

                    this.env = env;
                    this.rootElement = env.container;
                    globalThis._cadPlanInstance = this;

                    document.documentElement.style.overflowY = 'auto';
                    document.body.style.overflowY = 'auto';

                    this.rootElement.style.overflowX = 'hidden';
                    this.rootElement.style.overflowY = 'visible';
                    this.rootElement.style.height = 'auto';
                    this.rootElement.style.minHeight = '100vh';
                    this.rootElement.style.boxSizing = 'border-box';
                    this.rootElement.style.marginLeft = '0px';
                    this.rootElement.style.width = '100%';

                    if (typeof KeyCommandHandler !== 'undefined' && typeof KeyCommandHandler.setPaused === 'function') {
                      KeyCommandHandler.setPaused(true);
                    }

                    const pages = [
                      { id: 'meta', title: '0. Living Dossier & Methodology', docClass: () => globalThis.CadPlanMetaContent },
                      { id: 'origins', title: '1. My Story & The Playbook', docClass: () => globalThis.CadOriginsContent },
                      { id: 'philosophy', title: '2. The Squircle Compass', docClass: () => globalThis.AccuDrawPhilosophyContent },
                      { id: 'accucad', title: '3. Inside accuCad (Snapping & Kinematics)', docClass: () => globalThis.AccuCadAuditContent },
                      { id: 'shortcuts', title: '4. Key Command Engine (Single Stroke & Ranges)', docClass: () => globalThis.KeyCommandEngineContent },
                      { id: 'curvedrawer', title: '5. The Curve Drawer (On-Curve & Kinetic String)', docClass: () => globalThis.CadCurveDrawerContent },
                      { id: 'touchp2p', title: '6. Wireless TouchController (Two-Handed CAD)', docClass: () => globalThis.CadTouchP2PContent },
                      { id: 'demos', title: '7. Production Studio (AccuDraw & 3D Parallax)', docClass: () => globalThis.CadInteractiveDemoContent },
                      { id: 'ecosystem', title: '8. Luno Loop & Self-Replication', docClass: () => globalThis.CadLunoEcosystemContent },
                      { id: 'architecture', title: '9. Headless Kernel & Open Architecture', docClass: () => globalThis.CadArchitectureDecisionsContent },
                      { id: 'cadcraft', title: '10. ArtCraft CADCraft & CompassDraw', docClass: () => globalThis.CadCraftIntegrationContent },
                      { id: 'itwin', title: '11. iTwin Parity & SmartLine Spec', docClass: () => globalThis.CadITwinParityContent },
                      { id: 'interview', title: '12. Vision & Roadmap', docClass: () => globalThis.CadVisionInterviewContent },
                      { id: 'lego', title: '13. Modular Lego Architecture & File Map', docClass: () => globalThis.CadLegoArchitectureContent },
                      { id: 'unified-lego', title: '14. Unified 3D Lego & Multi-App Plan', docClass: () => globalThis.CadUnifiedLegoPlanContent },
                      { id: 'manipulator', title: '15. AccuDrawManipulator & Smart Rigging', docClass: () => globalThis.CadAccuDrawManipulatorContent },
                      { id: 'non-market-20b', title: 'Side Record: $20B Non-Market Value (Gemini Neon)', docClass: () => globalThis.CadNonMarket20BContent, isSidePage: true },
                      { id: 'historical-archive', title: 'Side Record: 1995–1996 Magazine Articles & CAD Lore', docClass: () => globalThis.CadAccuDrawArchiveContent, isSidePage: true },
                      { id: 'llm-valuation', title: 'Side Record: For the Skeptics (AI Valuation & Test)', docClass: () => globalThis.CadLlmValuationContent, isSidePage: true },
                      { id: 'llm-valuation-dec18', title: 'Side Record: Skeptics Archive (Dec 18, 2026)', docClass: () => globalThis.CadLlmValuationHistoryContent, isSidePage: true }
                    ];
                    this._pages = pages;

                    this.reader = new DocumentReader({
                      container: env.container,
                      brandTitle: 'Next-Gen CAD Architecture',
                      brandIcon: '📐',
                      dossierId: 'CadPlan',
                      defaultTheme: 'light',
                      pages: pages,
                      itemNotes: globalThis.CadPlanItemNotes || null,
                      itemNotesClass: globalThis.CadPlanItemNotes || null,
                      editorClass: globalThis.CadPlanDocumentEditor || null
                    });

                    this.activePageId = this.reader.currentPageId || 'meta';

                    const origSwitchPage = this.reader.switchPage.bind(this.reader);
                    this.reader.switchPage = (pageId, updateUrl = true) => {
                      origSwitchPage(pageId, updateUrl);
                      this._syncSidebarActiveState(pageId);
                    };

                    await this.reader.init();

                    if (typeof CadPlanAardvark !== 'undefined') {
                      this.aardvark = new CadPlanAardvark({
                        container: this.rootElement,
                        dossierId: 'CadPlan',
                        itemNotes: globalThis.CadPlanItemNotes || null,
                        documentReader: this.reader
                      });
                      this.aardvark.init();
                      this.reader.aardvark = this.aardvark;
                    }

                    if (typeof SidePanel !== 'undefined') {
                      this.sidePanel = new SidePanel('left', 320, null);
                      this.reader.options.sidePanel = this.sidePanel;
                      this._buildSidePanelNavigation(pages);
                      this._syncSidebarActiveState(this.reader.currentPageId);
                      if (window.innerWidth >= 860) {
                        this.sidePanel.open();
                      }
                    }

                    if (typeof CadPlanItemNotes !== 'undefined' && typeof CadPlanItemNotes.subscribe === 'function') {
                      this._unsubNotes = CadPlanItemNotes.subscribe(() => {
                        if (this.sidePanel && this._pages) {
                          this._buildSidePanelNavigation(this._pages);
                          this._syncSidebarActiveState(this.activePageId);
                        }
                      });
                    }

                    this._setupHeaderToggleButton();
                    return this;
                  }

  _buildSidePanelNavigation(pages) {
        if (!this.sidePanel) return;

        globalThis._cadPlanInstance = this;

        this.sidePanel.header.innerHTML = '';
        const headerTitle = document.createElement('div');
        headerTitle.style.cssText = 'font-family: var(--cp-font-mono, monospace); font-size: 11px; font-weight: 800; color: var(--cp-cyan); display: flex; align-items: center; gap: 8px; flex: 1;';
        headerTitle.innerHTML = '<span>📐</span><span>CadPlan Workspace</span>';

        const closeBtn = document.createElement('button');
        closeBtn.className = 'dr-nav-btn';
        closeBtn.style.cssText = 'padding: 3px 8px; font-size: 10px; border-radius: 4px;';
        closeBtn.textContent = '✕';
        closeBtn.onclick = () => this.sidePanel.close();

        this.sidePanel.header.appendChild(headerTitle);
        this.sidePanel.header.appendChild(closeBtn);

        const container = this.sidePanel.contentContainer;
        container.innerHTML = '';
        container.style.cssText = 'flex: 1; overflow-y: auto; overflow-x: hidden; padding: 12px; display: flex; flex-direction: column; gap: 10px; font-family: var(--cp-font-sans, system-ui);';

        let activeProfile = null;
        if (typeof CommunityOracle !== 'undefined' && typeof CommunityOracle.loadProfiles === 'function') {
          try {
            CommunityOracle.loadProfiles();
            activeProfile = CommunityOracle.getAllProfiles()[0] || null;
          } catch (e) {}
        }

        const identityBox = document.createElement('div');
        identityBox.style.cssText = 'background: var(--cp-cyan-soft); border: 1px solid var(--cp-border-active); border-radius: 8px; padding: 8px 10px; display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-family: var(--cp-font-mono, monospace);';

        const idText = activeProfile ? `${activeProfile.name} #${activeProfile.tag}` : 'Rob Brown #1001';
        const idRep = activeProfile ? Math.round((activeProfile.reputation || 0.98) * 100) : 98;

        identityBox.innerHTML = `
          <div>
            <strong style="color: var(--cp-cyan); display: block;">🌐 ${idText}</strong>
            <span style="color: var(--cp-emerald); font-size: 10px;">${idRep}% Rep Weight</span>
          </div>
        `;

        const btnSwitch = document.createElement('button');
        btnSwitch.className = 'dr-nav-btn';
        btnSwitch.style.cssText = 'font-size: 10px; padding: 3px 8px; color: var(--cp-cyan);';
        btnSwitch.textContent = 'Switch';
        btnSwitch.onclick = () => {
          const content = makeElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' } });
          const profilesList = (typeof CommunityOracle !== 'undefined' && typeof CommunityOracle.getAllProfiles === 'function')
            ? CommunityOracle.getAllProfiles()
            : [{ name: 'Rob Brown', tag: 1001, reputation: 0.98 }, { name: 'Sarah', tag: 1002, reputation: 0.88 }];

          profilesList.forEach(p => {
            content.appendChild(makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '6px 8px', textAlign: 'left', display: 'flex', flexDirection: 'column' },
              onclick: () => {
                identityBox.querySelector('strong').textContent = `🌐 ${p.name} #${p.tag}`;
                identityBox.querySelector('span').textContent = `${Math.round((p.reputation || 0.5) * 100)}% Rep Weight`;
                dlg.close();
              }
            }, [
              makeElement('strong', { style: { color: 'var(--cp-cyan)', fontSize: '11px' } }, `${p.name} #${p.tag}`),
              makeElement('span', { style: { color: 'var(--cp-emerald)', fontSize: '9px', fontFamily: 'monospace' } }, `${Math.round((p.reputation || 0.5) * 100)}% Rep`)
            ]));
          });

          const dlg = UITools.makeDialog({
            title: 'Switch Community Identity',
            contentElement: content,
            width: '380px'
          });
        };

        identityBox.appendChild(btnSwitch);
        container.appendChild(identityBox);

        const searchInput = document.createElement('input');
        searchInput.className = 'cp-sidebar-search';
        searchInput.placeholder = '🔍 Filter chapters, labs, or topics...';
        searchInput.oninput = (e) => {
          const q = e.target.value.toLowerCase().trim();
          container.querySelectorAll('.cp-chapter-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = (!q || text.includes(q)) ? 'block' : 'none';
          });
        };
        container.appendChild(searchInput);

        const chaptersWrapper = document.createElement('div');
        chaptersWrapper.style.cssText = 'display: flex; flex-direction: column; gap: 8px;';

        const localMap = (typeof CadPlanItemNotes !== 'undefined' && typeof CadPlanItemNotes.getLocalMap === 'function')
          ? CadPlanItemNotes.getLocalMap()
          : {};

        const mainPages = pages.filter(p => !p.isSidePage);
        const sidePages = pages.filter(p => p.isSidePage);

        mainPages.forEach((page) => {
          const doc = page.docClass ? page.docClass() : null;
          const manifest = doc?.manifest ? doc.manifest() : [];
          const isCur = page.id === this.activePageId;

          let chapterNotesCount = 0;
          Object.keys(localMap).forEach(k => {
            if (k.startsWith(`CadPlan:${page.id}:`)) {
              chapterNotesCount += (localMap[k] || []).filter(n => n.status !== 'resolved').length;
            }
          });

          const hasLab = manifest.some(sec => (sec.blocks || []).some(b => b.type === 'component'));

          const card = document.createElement('div');
          card.className = `cp-chapter-card ${isCur ? 'active' : ''}`;
          card.dataset.pageId = page.id;

          const headerRow = document.createElement('div');
          headerRow.className = 'cp-chapter-header-row';

          const leftGroup = document.createElement('div');
          leftGroup.style.cssText = 'display: flex; align-items: flex-start; gap: 8px; flex: 1; min-width: 0;';

          const chevron = document.createElement('span');
          chevron.className = 'cp-chapter-chevron';
          chevron.style.cssText = 'font-size: 9px; color: var(--cp-text-muted); width: 10px; flex-shrink: 0; margin-top: 2px;';
          chevron.textContent = isCur ? '▼' : '▶';

          const titleParts = page.title.split('.');
          const chapterNum = titleParts[0].trim();
          const chapterName = titleParts.slice(1).join('.').trim() || page.title;

          const numBadge = document.createElement('span');
          numBadge.className = 'cp-chapter-num-badge';
          numBadge.textContent = chapterNum;

          const titleText = document.createElement('span');
          titleText.className = 'cp-chapter-title-text';
          titleText.textContent = chapterName;

          leftGroup.appendChild(chevron);
          leftGroup.appendChild(numBadge);
          leftGroup.appendChild(titleText);
          headerRow.appendChild(leftGroup);

          const badgesGroup = document.createElement('div');
          badgesGroup.style.cssText = 'display: flex; gap: 4px; align-items: center; flex-shrink: 0; margin-top: 1px;';

          if (hasLab) {
            const labBadge = document.createElement('span');
            labBadge.style.cssText = 'background: var(--dr-amber-soft, rgba(180,83,9,0.12)); color: var(--cp-amber); border: 1px solid var(--dr-amber-border, rgba(180,83,9,0.35)); font-size: 8.5px; padding: 1px 5px; border-radius: 4px; font-weight: 800; font-family: var(--cp-font-mono);';
            labBadge.textContent = '⚡ Lab';
            badgesGroup.appendChild(labBadge);
          }

          if (chapterNotesCount > 0) {
            const noteBadge = document.createElement('span');
            noteBadge.style.cssText = 'background: var(--cp-cyan-soft); color: var(--cp-cyan); border: 1px solid var(--cp-border-active); font-size: 9px; padding: 1px 6px; border-radius: 10px; font-weight: 800; font-family: monospace;';
            noteBadge.textContent = `${chapterNotesCount} 📝`;
            badgesGroup.appendChild(noteBadge);
          }

          headerRow.appendChild(badgesGroup);
          card.appendChild(headerRow);

          const sectionsList = document.createElement('div');
          sectionsList.className = 'cp-chapter-sections-list';
          sectionsList.style.display = isCur ? 'flex' : 'none';

          manifest.forEach((sec) => {
            const secItem = document.createElement('div');
            secItem.className = 'cp-section-item';
            secItem.textContent = `• ${sec.title}`;
            secItem.title = sec.title;
            secItem.dataset.sectionTitle = sec.title;

            secItem.onclick = (e) => {
              e.stopPropagation();
              const firstBlockId = sec.blocks?.[0]?.id || (sec.section ? `sec-${sec.section}` : null);
              this.selectChapter(page.id, firstBlockId);
            };

            sectionsList.appendChild(secItem);
          });

          card.appendChild(sectionsList);

          headerRow.onclick = () => {
            this.selectChapter(page.id, null);
          };

          chaptersWrapper.appendChild(card);
        });
        container.appendChild(chaptersWrapper);

        if (sidePages.length > 0) {
          const sideWrap = document.createElement('div');
          sideWrap.style.cssText = 'margin-top: 6px; padding-top: 8px; border-top: 1px dashed var(--cp-border-subtle); display: flex; flex-direction: column; gap: 6px;';
          const sideHdr = document.createElement('div');
          sideHdr.style.cssText = 'font-size: 9.5px; font-family: var(--cp-font-mono); color: var(--cp-text-muted); text-transform: uppercase; letter-spacing: 0.08em; padding: 0 4px;';
          sideHdr.textContent = '📎 Side Pages & Records';
          sideWrap.appendChild(sideHdr);

          sidePages.forEach((sp) => {
            const isCur = sp.id === this.activePageId;
            const spCard = document.createElement('div');
            spCard.className = `cp-chapter-card ${isCur ? 'active' : ''}`;
            spCard.dataset.pageId = sp.id;
            spCard.style.cssText = 'padding: 7px 10px; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 11px;';
            spCard.innerHTML = `<span style="color:var(--cp-text-primary);font-weight:600;">📎 ${sp.title.replace(/^Side Record:\s*/i, '')}</span><span style="color:var(--cp-text-muted);font-size:9.5px;font-family:monospace;">#${sp.id}</span>`;
            spCard.onclick = () => this.selectChapter(sp.id, null);
            sideWrap.appendChild(spCard);
          });
          container.appendChild(sideWrap);
        }

        if (!this._scrollSpyBound) {
          this._scrollSpyBound = true;
          window.addEventListener('cadplan-section-visible', (e) => {
            const { pageId, sectionTitle } = e.detail || {};
            if (pageId === this.activePageId && this.sidePanel) {
              this.sidePanel.contentContainer.querySelectorAll('.cp-section-item').forEach(item => {
                const match = item.dataset.sectionTitle === sectionTitle;
                item.classList.toggle('active-subchapter', match);
              });
            }
          });
        }

        const settingsDet = document.createElement('details');
        settingsDet.open = true;
        settingsDet.style.cssText = 'margin-top: 10px; border: 1px solid var(--cp-border-subtle); background: var(--cp-bg-card); border-radius: 8px; overflow: hidden;';

        const settingsSummary = document.createElement('summary');
        settingsSummary.style.cssText = 'padding: 8px 12px; font-family: var(--cp-font-mono); font-size: 10px; font-weight: 800; color: var(--cp-text-secondary); text-transform: uppercase; cursor: pointer; user-select: none; background: var(--cp-bg-section-list);';
        settingsSummary.textContent = '⚙️ Settings & Tools';
        settingsDet.appendChild(settingsSummary);

        const settingsBody = document.createElement('div');
        settingsBody.style.cssText = 'padding: 10px; display: flex; flex-direction: column; gap: 8px; font-family: var(--cp-font-sans); font-size: 11px;';

        const outlierBtn = document.createElement('button');
        outlierBtn.className = 'dr-nav-btn';
        outlierBtn.style.cssText = 'width: 100%; padding: 7px 10px; font-size: 10.5px; justify-content: center; color: var(--cp-amber); border-color: var(--dr-amber-border, rgba(180,83,9,0.4)); background: var(--dr-amber-soft, rgba(180,83,9,0.08)); border-radius: 6px; font-family: monospace; font-weight: 800;';
        outlierBtn.textContent = '📤 Export Full Outlier Case (.md)';
        outlierBtn.onclick = () => {
          if (typeof CadLlmValuationCaseBrief !== 'undefined' && typeof CadLlmValuationCaseBrief.openOutlierExportDialog === 'function') {
            CadLlmValuationCaseBrief.openOutlierExportDialog();
          }
        };
        settingsBody.appendChild(outlierBtn);

        const toolsGrid = document.createElement('div');
        toolsGrid.style.cssText = 'display: grid; grid-template-columns: 1fr 1fr; gap: 6px;';

        const makeToolBtn = (label, icon, colorVar, onClick) => {
          const b = document.createElement('button');
          b.className = 'dr-nav-btn';
          b.style.cssText = `padding: 6px 8px; font-size: 10px; justify-content: center; color: ${colorVar}; border-color: var(--cp-border-subtle); border-radius: 6px; font-family: monospace; font-weight: bold;`;
          b.innerHTML = `<span>${icon}</span> <span>${label}</span>`;
          b.onclick = onClick;
          return b;
        };

        toolsGrid.appendChild(makeToolBtn('Living Spec', '⚡', 'var(--cp-cyan)', () => {
          if (typeof CadPlanItemNotes !== 'undefined') {
            CadPlanItemNotes.openPromptBuilderDialog(this.reader);
          }
        }));

        toolsGrid.appendChild(makeToolBtn('Bundler', '📋', 'var(--cp-sky)', () => {
          if (typeof CadPromptBundlerDialog !== 'undefined') {
            CadPromptBundlerDialog.open();
          }
        }));

        toolsGrid.appendChild(makeToolBtn('Voice Notes', '🎙️', 'var(--cp-emerald)', () => {
          if (typeof CadPlanNotesManager !== 'undefined') {
            CadPlanNotesManager.openDialog();
          }
        }));

        toolsGrid.appendChild(makeToolBtn('Touch Pair', '📱', 'var(--cp-amethyst)', () => {
          if (typeof CadTouchPairingDialog !== 'undefined') {
            CadTouchPairingDialog.open();
          }
        }));

        settingsBody.appendChild(toolsGrid);
        settingsDet.appendChild(settingsBody);
        container.appendChild(settingsDet);
      }
  selectChapter(pageId, targetBlockId = null) {
      const isPageChange = (this.activePageId !== pageId);
      this.activePageId = pageId;

      if (typeof CadStudioDemoComponent !== 'undefined' && typeof CadStudioDemoComponent.dismissAccuDrawUi === 'function') {
        CadStudioDemoComponent.dismissAccuDrawUi();
      }

      if (this.sidePanel) {
        this.sidePanel.contentContainer.querySelectorAll('.cp-chapter-card').forEach(card => {
          const isCur = card.dataset.pageId === pageId;
          card.classList.toggle('active', isCur);
          const list = card.querySelector('.cp-chapter-sections-list');
          if (list) list.style.display = isCur ? 'flex' : 'none';
          const chevron = card.querySelector('.cp-chapter-chevron');
          if (chevron) chevron.textContent = isCur ? '▼' : '▶';
        });
      }

      if (this.reader && typeof this.reader.switchPage === 'function') {
        if (isPageChange) {
          this.reader.switchPage(pageId, true);
        }
      }

      if (targetBlockId) {
        const delay = isPageChange ? 220 : 50;
        setTimeout(() => {
          if (this.reader && typeof this.reader.highlightTarget === 'function') {
            this.reader.highlightTarget(targetBlockId);
          }
        }, delay);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
      }
  }

  _setupHeaderToggleButton() {
          if (typeof CadGrandTourDirector !== 'undefined' && typeof CadGrandTourDirector.mountLaunchButtons === 'function') {
            setTimeout(() => CadGrandTourDirector.mountLaunchButtons(this), 60);
          }
          setTimeout(() => {
            const navBar = this.reader?.navBar || document.querySelector('.dr-nav-bar');
            if (!navBar || document.getElementById('dr-btn-export-outlier-case')) return;
            const exportMdBtn = document.getElementById('dr-btn-export-markdown');
            const rightGroup = exportMdBtn?.parentElement || navBar.lastElementChild || navBar;
            const btn = makeElement('button', {
              id: 'dr-btn-export-outlier-case',
              className: 'dr-nav-btn',
              title: 'Export the full Extreme Outlier / Skeptics Evidence Dossier (all verbatim AI chats, Aardvark, $20B Neon, magazines) for another thread',
              style: {
                padding: '5px 11px',
                fontSize: '0.76rem',
                fontWeight: '800',
                borderRadius: '16px',
                color: 'var(--dr-amber)',
                borderColor: 'var(--dr-amber-border)',
                background: 'var(--dr-amber-soft)',
                cursor: 'pointer'
              },
              onclick: () => {
                if (typeof CadLlmValuationCaseBrief !== 'undefined' && typeof CadLlmValuationCaseBrief.openOutlierExportDialog === 'function') {
                  CadLlmValuationCaseBrief.openOutlierExportDialog();
                }
              }
            }, '📤 Export Outlier (.md)');
            if (exportMdBtn && exportMdBtn.parentElement === rightGroup) {
              rightGroup.insertBefore(btn, exportMdBtn.nextSibling);
            } else {
              rightGroup.appendChild(btn);
            }
          }, 80);
          return true;
      }
  destroy() {
          if (typeof CadGrandTourDirector !== 'undefined') {
            try { CadGrandTourDirector.stop(); } catch (e) {}
          }

          if (this._unsubNotes) {
            try { this._unsubNotes(); } catch (e) {}
            this._unsubNotes = null;
          }

          if (this._safeAreaHandler) {
            window.removeEventListener('layout-safe-area-change', this._safeAreaHandler);
            this._safeAreaHandler = null;
          }

          if (this.aardvark) {
            this.aardvark.destroy();
            this.aardvark = null;
          }

          if (this.sidePanel) {
            this.sidePanel.destroy();
            this.sidePanel = null;
          }

          if (this.reader && typeof this.reader.destroy === 'function') {
            try {
              this.reader.destroy();
            } catch (e) {}
            this.reader = null;
          }

          if (typeof UITools !== 'undefined' && typeof UITools.setSafeArea === 'function') {
            UITools.setSafeArea({ left: 0, right: 0, top: 0, bottom: 0 });
          }

          if (globalThis._cadPlanInstance === this) globalThis._cadPlanInstance = null;
          this.rootElement = null;
        }
  _syncSidebarActiveState(pageId) {
        this.activePageId = pageId;
        if (this.sidePanel && this.sidePanel.contentContainer) {
          this.sidePanel.contentContainer.querySelectorAll('.cp-chapter-card').forEach(card => {
            const isCur = card.dataset.pageId === pageId;
            card.classList.toggle('active', isCur);
            const list = card.querySelector('.cp-chapter-sections-list');
            if (list) list.style.display = isCur ? 'flex' : 'none';
            const chevron = card.querySelector('.cp-chapter-chevron');
            if (chevron) chevron.textContent = isCur ? '▼' : '▶';
          });
        }
      }
}

globalThis.CadPlan = CadPlan;
window.CadPlan = CadPlan;
if (typeof module !== 'undefined' && module.exports) module.exports = CadPlan;
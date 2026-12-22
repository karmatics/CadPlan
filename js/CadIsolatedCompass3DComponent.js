class CadIsolatedCompass3DComponent {

  static async render(container) {
            container.innerHTML = '';

            let isFullscreen = false;
            let isShowPlaying = false;
            let showRafId = null;
            let showStartTime = 0;
            let currentSkin = 'default';
            let soundEnabled = true;
            let currentSquircleT = 0.5;
            let btnShow = null;
            let btnExpand = null;
            let morphSlider = null;
            let morphLabel = null;
            let app = null;
            let instId = null;
            let lastCameraAngle = 0;

            const wrap = makeElement('div', {
              style: {
                background: 'var(--dr-surface)',
                border: '1.5px solid var(--dr-border)',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: 'var(--dr-shadow-md)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)'
              }
            });

            const toggleExpand = () => {
              isFullscreen = !isFullscreen;
              if (isFullscreen) {
                wrap.style.position = 'fixed';
                wrap.style.top = '0';
                wrap.style.left = '0';
                wrap.style.width = '100vw';
                wrap.style.height = '100vh';
                wrap.style.zIndex = '999999';
                btnExpand.textContent = '✕ Exit Fullscreen';
                btnExpand.style.color = '#ef4444';
                btnExpand.style.borderColor = '#ef444466';
              } else {
                wrap.style.position = 'relative';
                wrap.style.top = 'auto';
                wrap.style.left = 'auto';
                wrap.style.width = '100%';
                wrap.style.height = 'auto';
                wrap.style.zIndex = 'auto';
                btnExpand.textContent = '⛶ Fullscreen';
                btnExpand.style.color = '#38bdf8';
                btnExpand.style.borderColor = '#38bdf866';
              }
              setTimeout(() => {
                if (app?.app?.resize) {
                  const r = canvasMount.getBoundingClientRect();
                  app.app.resize(r.width, r.height);
                }
              }, 100);
            };

            const header = makeElement('div', {
              style: {
                padding: '10px 16px',
                background: 'var(--dr-surface-2)',
                borderBottom: '1.5px solid var(--dr-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                zIndex: 10
              }
            }, [
              makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
                makeElement('span', { style: { fontSize: '15px' } }, '🧭'),
                makeElement('strong', { style: { fontSize: '13px', color: 'var(--dr-accent)', fontFamily: 'monospace' } }, 'accuCad 3D Compass Studio'),
                makeElement('span', { id: 'compass-show-status', style: { fontSize: '10px', background: 'var(--dr-accent-soft)', color: 'var(--dr-accent)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' } }, 'Interactive 3D Viewport')
              ]),
              makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } }, [
                btnShow = makeElement('button', {
                  className: 'dr-nav-btn primary',
                  style: { padding: '4px 10px', fontSize: '10.5px', fontWeight: '800' },
                  onclick: () => toggleShowMode()
                }, '▶ Animate Compass'),
                btnExpand = makeElement('button', {
                  className: 'dr-nav-btn',
                  style: { padding: '4px 8px', fontSize: '10px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' },
                  onclick: toggleExpand
                }, '⛶ Fullscreen')
              ])
            ]);
            wrap.appendChild(header);

            const canvasMount = makeElement('div', {
              id: 'accucad-mount-isolated-compass',
              style: { width: '100%', height: '440px', minHeight: '380px', position: 'relative', background: '#050811' }
            });
            wrap.appendChild(canvasMount);

            const skinBar = makeElement('div', {
              style: {
                padding: '8px 14px', background: 'var(--dr-surface)', borderTop: '1px solid var(--dr-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                flexWrap: 'wrap', gap: '8px', fontSize: '11px', fontFamily: 'monospace', zIndex: 10
              }
            }, [
              makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } }, [
                makeElement('span', { style: { color: 'var(--dr-accent)', fontWeight: 'bold' } }, 'Decorators:'),
                makeElement('button', { className: 'dr-tab-btn active', id: 'btn-skin-default', onclick: () => setSkin('default') }, 'Lean Core'),
                makeElement('button', { className: 'dr-tab-btn', id: 'btn-skin-steampunk', style: { color: 'var(--dr-amber)' }, onclick: () => setSkin('steampunk') }, '⚙️ Steampunk Flywheels'),
                makeElement('button', { className: 'dr-tab-btn', id: 'btn-skin-artnouveau', style: { color: 'var(--dr-emerald)' }, onclick: () => setSkin('artnouveau') }, '🌿 Art Nouveau'),
                makeElement('button', { className: 'dr-tab-btn', id: 'btn-skin-cyberpunk', style: { color: 'var(--dr-danger)' }, onclick: () => setSkin('cyberpunk') }, '⚡ Cyber Bloom')
              ]),
              makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } }, [
                makeElement('button', {
                  className: 'dr-nav-btn',
                  id: 'btn-toggle-sound',
                  style: { padding: '3px 8px', fontSize: '10px', color: soundEnabled ? 'var(--dr-accent)' : 'var(--dr-muted)' },
                  onclick: () => toggleSound()
                }, soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF')
              ])
            ]);
            wrap.appendChild(skinBar);

            const quickToolbar = makeElement('div', {
              style: {
                padding: '8px 14px', background: 'var(--dr-surface-2)', borderTop: '1px solid var(--dr-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                flexWrap: 'wrap', gap: '10px', fontSize: '11px', fontFamily: 'monospace', zIndex: 10
              }
            }, [
              makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } }, [
                makeElement('span', { style: { color: 'var(--dr-text-subtle)', fontWeight: 'bold' } }, 'Plane:'),
                makeElement('button', { className: 'dr-nav-btn primary', onclick: () => { pauseShow(); app?.baseController?.setDrawingPlane('top'); onAction('top'); } }, '[T] Top'),
                makeElement('button', { className: 'dr-nav-btn', onclick: () => { pauseShow(); app?.baseController?.setDrawingPlane('front'); onAction('front'); } }, '[F] Front'),
                makeElement('button', { className: 'dr-nav-btn', onclick: () => { pauseShow(); app?.baseController?.setDrawingPlane('side'); onAction('side'); } }, '[S] Side'),
                makeElement('button', { className: 'dr-nav-btn', onclick: () => { pauseShow(); app?.baseController?.setDrawingPlane('view'); onAction('view'); } }, '[V] View'),
                makeElement('button', {
                  className: 'dr-nav-btn', id: 'btn-compass-space-toggle',
                  style: { color: 'var(--dr-amber)', borderColor: 'var(--dr-amber-border)', fontWeight: 'bold' },
                  onclick: () => toggleSpaceMorph()
                }, '[Space] Morph Mode')
              ]),
              makeElement('div', { style: { display: 'flex', gap: '8px', alignItems: 'center' } }, [
                makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--dr-accent)' } }, [
                  'Squircle (t): ',
                  morphSlider = makeElement('input', {
                    type: 'range', min: '0', max: '1', step: '0.02', value: '0.5',
                    style: { width: '80px', accentColor: '#00f2fe', cursor: 'pointer' },
                    oninput: (e) => {
                      pauseShow();
                      currentSquircleT = parseFloat(e.target.value);
                      morphLabel.textContent = currentSquircleT.toFixed(2);
                      if (app?.baseController?.accuDraw) {
                        app.baseController.accuDraw.setSquircleAnimated(currentSquircleT, 0.1);
                      }
                    }
                  }),
                  morphLabel = makeElement('span', { style: { width: '30px', fontWeight: 'bold' } }, '0.50')
                ]),
                makeElement('button', {
                  className: 'dr-nav-btn',
                  id: 'btn-toggle-telemetry-drawer',
                  style: { padding: '2px 8px', fontSize: '10px', color: 'var(--dr-emerald)', borderColor: 'var(--dr-emerald-border)' },
                  onclick: () => toggleTelemetryDrawer()
                }, '📐 3D Cosines ▾')
              ])
            ]);
            wrap.appendChild(quickToolbar);

            const telemetryDrawer = makeElement('div', {
              id: 'compass-telemetry-drawer',
              style: {
                background: 'var(--dr-surface)', borderTop: '1px solid var(--dr-border)', padding: '12px 16px',
                display: 'none', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px',
                fontFamily: 'monospace', fontSize: '11px', lineHeight: '1.5'
              }
            }, [
              makeElement('div', { id: 'tel-basis-x', style: { background: '#050811', border: '1px solid #ef444455', padding: '8px', borderRadius: '6px', color: 'var(--dr-danger)' } }, 'X Axis (Red): [1.00, 0.00, 0.00]'),
              makeElement('div', { id: 'tel-basis-y', style: { background: '#050811', border: '1px solid #10b98155', padding: '8px', borderRadius: '6px', color: 'var(--dr-emerald)' } }, 'Y Axis (Green): [0.00, 0.00, -1.00]'),
              makeElement('div', { id: 'tel-basis-z', style: { background: '#050811', border: '1px solid #0080ff55', padding: '8px', borderRadius: '6px', color: '#0080ff', fontWeight: 'bold' } }, 'Z Axis (Rich Blue): [0.00, 1.00, 0.00]'),
              makeElement('div', { id: 'tel-origin', style: { background: '#050811', border: '1px solid #38bdf855', padding: '8px', borderRadius: '6px', color: 'var(--dr-text-strong)' } }, 'Origin: [0.00, 0.00, 0.00]')
            ]);
            wrap.appendChild(telemetryDrawer);
            container.appendChild(wrap);

            const boot = async () => {
              const isLoaded = await CadStudioDemoComponent.ensureAccuCadLoaded();
              if (isLoaded && globalThis.Main && wrap.isConnected) {
                app = new globalThis.Main();
                await app.run({
                  container: canvasMount,
                  showSidePanel: false,
                  showCompassUi: false,
                  initialTool: 'rectangle',
                  enableControls: true,
                  cameraPos: { x: 0.9, y: 1.5, z: 2.4 },
                  target: [0, 0, 0],
                  compassSize: 1.0,
                  squircle: 0.5,
                  background: 0x050811,
                  initialPlane: 'top'
                });
                instId = CadStudioDemoComponent.registerInstance(app, canvasMount, 'Isolated Compass View');

                const ad = app.baseController?.accuDraw;
                const adGroup = ad?.group || ad?.getObject3D?.();
                if (adGroup) adGroup.visible = true;
                setupZTickMark(ad);

                if (app.threeDView?.camera) {
                  const cam = app.threeDView.camera;
                  lastCameraAngle = Math.atan2(cam.position.x, cam.position.z);
                }

                const loader = app.app || app.threeLoader;
                if (loader) {
                  const originalUpdate = loader.onUpdateCallback;
                  loader.onUpdateCallback = () => {
                    if (originalUpdate) originalUpdate();

                    if (app.threeDView?.camera && app.baseController?.accuDraw?.addFlywheelTorque) {
                      const cam = app.threeDView.camera;
                      const currentAngle = Math.atan2(cam.position.x, cam.position.z);
                      let delta = currentAngle - lastCameraAngle;
                      if (delta > Math.PI) delta -= Math.PI * 2;
                      if (delta < -Math.PI) delta += Math.PI * 2;

                      if (Math.abs(delta) > 0.002) {
                        app.baseController.accuDraw.addFlywheelTorque(delta * 1.8);
                      }
                      lastCameraAngle = currentAngle;
                    }

                    if (app.baseController?.accuDraw?._decoratorAnimationTick) {
                      app.baseController.accuDraw._decoratorAnimationTick(0.016);
                    }
                  };
                }

                updateTelemetry();
              }
            };

            boot();

            function setupZTickMark(accuDraw) {
              const hostGroup = accuDraw?.compassGroup || accuDraw?.group || accuDraw?.getObject3D?.();
              if (!accuDraw || !hostGroup) return;
              const THREE = globalThis.THREE || window.THREE;
              if (!THREE) return;

              if (accuDraw.zTick) {
                hostGroup.remove(accuDraw.zTick);
              }

              const richBlueMat = new THREE.MeshPhysicalMaterial({
                color: 0x0080ff,
                emissive: 0x0040aa,
                emissiveIntensity: 0.6,
                metalness: 0.15,
                roughness: 0.18,
                clearcoat: 1.0,
                clearcoatRoughness: 0.05
              });

              const zTickGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.32, 16);
              zTickGeo.rotateX(Math.PI / 2);
              const zTickMesh = new THREE.Mesh(zTickGeo, richBlueMat);
              zTickMesh.name = 'accudraw_z_tick';
              zTickMesh.userData.isPickable = false;
              zTickMesh.userData.isCompassPart = true;
              hostGroup.add(zTickMesh);
              accuDraw.zTick = zTickMesh;

              const capGeo = new THREE.ConeGeometry(0.045, 0.09, 16);
              capGeo.rotateX(Math.PI / 2);
              const capMesh = new THREE.Mesh(capGeo, richBlueMat);
              capMesh.position.z = 0.18;
              accuDraw.zTick.add(capMesh);
            }

            function setSkin(skinName) {
              currentSkin = skinName;
              document.querySelectorAll('#btn-skin-default, #btn-skin-steampunk, #btn-skin-artnouveau, #btn-skin-cyberpunk').forEach(b => b.classList.remove('active'));
              const activeBtn = document.getElementById(`btn-skin-${skinName}`);
              if (activeBtn) activeBtn.classList.add('active');

              const ad = app?.baseController?.accuDraw;
              const adGroup = ad?.group || ad?.getObject3D?.();
              if (adGroup) adGroup.visible = true;
              if (ad && typeof CompassSkinAddons !== 'undefined') {
                CompassSkinAddons.attachDecorator(ad, skinName);
              }

              const loader = app?.app || app?.threeLoader;
              if (loader && typeof loader.setBloom === 'function') {
                loader.setBloom(skinName === 'cyberpunk');
              }

              if (soundEnabled && typeof CompassSkinAddons !== 'undefined') {
                CompassSkinAddons.playSnapPop(skinName === 'steampunk' ? 320 : 640, 0.05);
              }
            }

            function toggleSpaceMorph() {
              pauseShow();
              currentSquircleT = currentSquircleT >= 0.8 ? 0.1 : (currentSquircleT < 0.4 ? 0.5 : 1.0);
              morphSlider.value = currentSquircleT.toString();
              morphLabel.textContent = currentSquircleT.toFixed(2);
              if (app?.baseController?.accuDraw) {
                app.baseController.accuDraw.setSquircleAnimated(currentSquircleT, 0.25);
              }
              if (soundEnabled && typeof CompassSkinAddons !== 'undefined') CompassSkinAddons.playSnapPop(520, 0.03);
            }

            function toggleSound() {
              soundEnabled = !soundEnabled;
              const btn = document.getElementById('btn-toggle-sound');
              if (btn) {
                btn.textContent = soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
                btn.style.color = soundEnabled ? '#38bdf8' : '#64748b';
              }
            }

            function onAction() {
              if (soundEnabled && typeof CompassSkinAddons !== 'undefined') CompassSkinAddons.playSnapPop(480, 0.04);
              updateTelemetry();
            }

            function toggleTelemetryDrawer() {
              const isHidden = telemetryDrawer.style.display === 'none';
              telemetryDrawer.style.display = isHidden ? 'grid' : 'none';
              const btn = document.getElementById('btn-toggle-telemetry-drawer');
              if (btn) btn.textContent = isHidden ? '📐 3D Cosines ▴' : '📐 3D Cosines ▾';
              updateTelemetry();
            }

            function updateTelemetry() {
              if (!app?.baseController) return;
              const rm = app.baseController.rotationMatrix || [[1,0,0],[0,1,0],[0,0,1]];
              const o = app.baseController.origin || [0,0,0];

              const elX = document.getElementById('tel-basis-x');
              const elY = document.getElementById('tel-basis-y');
              const elZ = document.getElementById('tel-basis-z');
              const elO = document.getElementById('tel-origin');

              if (elX) elX.textContent = `X Axis (Red): [${rm[0].map(n => n.toFixed(2)).join(', ')}]`;
              if (elY) elY.textContent = `Y Axis (Green): [${rm[1].map(n => n.toFixed(2)).join(', ')}]`;
              if (elZ) elZ.textContent = `Z Axis (Rich Blue): [${rm[2].map(n => n.toFixed(2)).join(', ')}]`;
              if (elO) elO.textContent = `Origin: [${o.map(n => n.toFixed(2)).join(', ')}]`;
            }

            function toggleShowMode() {
              isShowPlaying = !isShowPlaying;
              if (isShowPlaying) {
                btnShow.textContent = '⏸ Pause Show';
                btnShow.style.background = '#f59e0b';
                btnShow.style.color = '#000';
                const status = document.getElementById('compass-show-status');
                if (status) status.textContent = '▶ Live 3D Compass Demo Running';
                startShowChoreography();
              } else {
                pauseShow();
              }
            }

            function pauseShow() {
              isShowPlaying = false;
              if (showRafId) cancelAnimationFrame(showRafId);
              showRafId = null;
              if (btnShow) {
                btnShow.textContent = '▶ Animate Compass';
                btnShow.style.background = '';
                btnShow.style.color = '';
              }
              const status = document.getElementById('compass-show-status');
              if (status) status.textContent = 'Interactive 3D Viewport';
            }

            function startShowChoreography() {
              showStartTime = performance.now();
              let lastStep = -1;

              const step = (now) => {
                if (!isShowPlaying || !app?.baseController?.accuDraw) return;

                const elapsed = (now - showStartTime) / 1000;
                const phase = Math.floor(elapsed / 2.2) % 6;
                const ad = app.baseController.accuDraw;

                const tBreath = 0.5 + 0.45 * Math.sin(elapsed * 1.4);
                currentSquircleT = Number(tBreath.toFixed(2));
                if (morphSlider) morphSlider.value = currentSquircleT.toString();
                if (morphLabel) morphLabel.textContent = currentSquircleT.toFixed(2);

                if (phase !== lastStep) {
                  lastStep = phase;
                  if (phase === 0) {
                    app.baseController.setDrawingPlane('top');
                    ad.setSquircleAnimated(0.05, 0.35);
                    setSkin('default');
                  } else if (phase === 1) {
                    app.baseController.setDrawingPlane('front');
                    ad.setSquircleAnimated(1.0, 0.35);
                  } else if (phase === 2) {
                    app.baseController.setDrawingPlane('side');
                    ad.setSquircleAnimated(0.5, 0.35);
                    setSkin('steampunk');
                  } else if (phase === 3) {
                    app.baseController.setDrawingPlane('top');
                    setSkin('artnouveau');
                  } else if (phase === 4) {
                    app.baseController.setDrawingPlane('front');
                    setSkin('cyberpunk');
                  } else {
                    app.baseController.setDrawingPlane('view');
                    setSkin('default');
                    ad.setSquircleAnimated(0.5, 0.35);
                  }
                  updateTelemetry();
                }

                showRafId = requestAnimationFrame(step);
              };

              showRafId = requestAnimationFrame(step);
            }

            wrap._compassDemoApi = {
              startShow: () => { if (!isShowPlaying) toggleShowMode(); },
              stopShow: () => pauseShow(),
              setPlane: (p) => { app?.baseController?.setDrawingPlane(p); updateTelemetry(); },
              setSkin: (s) => setSkin(s),
              morph: (t) => { app?.baseController?.accuDraw?.setSquircleAnimated(t, 0.3); }
            };

            canvasMount.addEventListener('pointerdown', () => pauseShow());

            const observer = new MutationObserver(() => {
              if (!document.body.contains(wrap)) {
                pauseShow();
                if (instId) CadStudioDemoComponent.unregisterInstance(instId);
                if (app && typeof app.destroy === 'function') app.destroy();
                observer.disconnect();
              }
            });
            observer.observe(wrap.parentNode || document.body, { childList: true });
        }
}

globalThis.CadIsolatedCompass3DComponent = CadIsolatedCompass3DComponent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadIsolatedCompass3DComponent;
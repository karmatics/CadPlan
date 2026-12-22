class CadStudioDemoComponent {

  static async render(container) {
        container.innerHTML = '';

        const wrap = makeElement('div', {
          style: {
            width: '100%',
            minHeight: '720px',
            position: 'relative',
            background: 'var(--dr-surface)',
            borderRadius: '12px',
            border: '1.5px solid var(--dr-border)',
            overflow: 'hidden',
            boxShadow: 'var(--dr-shadow-md)',
            display: 'flex',
            flexDirection: 'column'
          }
        });
        container.appendChild(wrap);

        const tabsBar = makeElement('div', {
          style: {
            minHeight: '46px',
            background: 'rgba(15, 20, 28, 0.96)',
            borderBottom: '1px solid var(--dr-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 14px',
            zIndex: '50',
            flexWrap: 'wrap',
            gap: '6px'
          }
        });

        const tabsGroup = makeElement('div', {
          style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }
        });

        const makeTabBtn = (label, id, isActive = false) => makeElement('button', {
          id: id,
          className: `dr-tab-btn ${isActive ? 'active' : ''}`,
          style: {
            borderRadius: '6px',
            padding: '5px 12px',
            fontFamily: 'monospace',
            fontSize: '11px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }
        }, label);

        const tabFull = makeTabBtn('📐 accuCad (Full Workstation)', 'studio-tab-full', true);
        const tabSnap = makeTabBtn('🎯 Snapping & Tentative Gym', 'studio-tab-snap');
        const tabTransform = makeTabBtn('🔄 3-Point Transform Lab', 'studio-tab-transform');
        const tabZPlane = makeTabBtn('🏢 Z-Elevation & Slicing Plane', 'studio-tab-zplane');
        const tabSurface = makeTabBtn('⚡ Surface Latch [Q]', 'studio-tab-surface');
        const tabNearest = makeTabBtn('🎯 Ray-Arc Nearest [N]', 'studio-tab-nearest');
        const tabKeyin = makeTabBtn('🔀 SmartKeyin & Backspace [±]', 'studio-tab-keyin');
        const tabArcSwing = makeTabBtn('⌒ Tangent Arc Swing [A]', 'studio-tab-arcswing');
        const tabCompass = makeTabBtn('🧭 3D Compass Gymnastics', 'studio-tab-compass');
        const tabSpline = makeTabBtn('✍️ On-Curve Spline & Parallax', 'studio-tab-spline');
        const tabSvg = makeTabBtn('🌐 Pure SVG AccuDraw', 'studio-tab-svg');

        tabsGroup.appendChild(tabFull);
        tabsGroup.appendChild(tabSnap);
        tabsGroup.appendChild(tabTransform);
        tabsGroup.appendChild(tabZPlane);
        tabsGroup.appendChild(tabSurface);
        tabsGroup.appendChild(tabNearest);
        tabsGroup.appendChild(tabKeyin);
        tabsGroup.appendChild(tabArcSwing);
        tabsGroup.appendChild(tabCompass);
        tabsGroup.appendChild(tabSpline);
        tabsGroup.appendChild(tabSvg);

        const rightControls = makeElement('div', {
          style: { display: 'flex', gap: '8px', alignItems: 'center' }
        });

        const openStandaloneBtn = makeElement('a', {
          href: '../accuCad/index.html',
          target: '_blank',
          style: {
            background: '#1e293b',
            color: 'var(--dr-accent)',
            border: '1px solid #38bdf866',
            borderRadius: '6px',
            padding: '5px 10px',
            fontFamily: 'monospace',
            fontSize: '10px',
            fontWeight: 'bold',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }
        }, '↗ Standalone accuCad');

        rightControls.appendChild(openStandaloneBtn);
        tabsBar.appendChild(tabsGroup);
        tabsBar.appendChild(rightControls);
        wrap.appendChild(tabsBar);

        const stage = makeElement('div', {
          style: {
            flex: '1',
            width: '100%',
            minHeight: '674px',
            position: 'relative',
            background: 'var(--dr-surface)'
          }
        });
        wrap.appendChild(stage);

        const tabButtons = [tabFull, tabSnap, tabTransform, tabZPlane, tabSurface, tabNearest, tabKeyin, tabArcSwing, tabCompass, tabSpline, tabSvg];

        function switchView(viewName) {
          stage.querySelectorAll('[id^="accucad-mount-"]').forEach(mountEl => {
            if (mountEl._accuCadId) {
              CadStudioDemoComponent.unregisterInstance(mountEl._accuCadId);
            }
          });

          stage.innerHTML = '';
          tabButtons.forEach(b => b.classList.remove('active'));

          if (viewName === 'full') {
            tabFull.classList.add('active');
            openStandaloneBtn.style.display = 'inline-flex';
            CadStudioDemoComponent._renderAccuCadIframe(stage);
          } else if (viewName === 'snap') {
            tabSnap.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderSnappingGym(stage);
          } else if (viewName === 'transform') {
            tabTransform.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderTransformGym(stage);
          } else if (viewName === 'zplane') {
            tabZPlane.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderZPlaneGym(stage);
          } else if (viewName === 'surface') {
            tabSurface.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderSurfaceNormalGym(stage);
          } else if (viewName === 'nearest') {
            tabNearest.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderNearestIntersectionGym(stage);
          } else if (viewName === 'keyin') {
            tabKeyin.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderSmartKeyinGym(stage);
          } else if (viewName === 'arcswing') {
            tabArcSwing.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderTangentArcSwingGym(stage);
          } else if (viewName === 'compass') {
            tabCompass.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderCompassGym(stage);
          } else if (viewName === 'spline') {
            tabSpline.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderAuthenticCurveAndParallaxLab(stage);
          } else {
            tabSvg.classList.add('active');
            openStandaloneBtn.style.display = 'none';
            CadStudioDemoComponent._renderSvgAccuDrawView(stage);
          }
        }

        tabFull.onclick = () => switchView('full');
        tabSnap.onclick = () => switchView('snap');
        tabTransform.onclick = () => switchView('transform');
        tabZPlane.onclick = () => switchView('zplane');
        tabSurface.onclick = () => switchView('surface');
        tabNearest.onclick = () => switchView('nearest');
        tabKeyin.onclick = () => switchView('keyin');
        tabArcSwing.onclick = () => switchView('arcswing');
        tabCompass.onclick = () => switchView('compass');
        tabSpline.onclick = () => switchView('spline');
        tabSvg.onclick = () => switchView('svg');

        switchView('full');
      }

  static async _renderAccuCadIframe(container) {
        container.innerHTML = '';

        let isFullscreen = false;
        let btnExpand = null;
        let presetSelect = null;
        let activeApp = null;
        let instId = null;

        const frameWrap = makeElement('div', {
          style: {
            width: '100%',
            minHeight: '680px',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--dr-surface-2)',
            transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)'
          }
        });

        const toggleExpand = () => {
          isFullscreen = !isFullscreen;
          if (isFullscreen) {
            frameWrap.style.position = 'fixed';
            frameWrap.style.top = '0';
            frameWrap.style.left = '0';
            frameWrap.style.width = '100vw';
            frameWrap.style.height = '100vh';
            frameWrap.style.zIndex = '999999';
            btnExpand.textContent = '✕ Exit Fullscreen';
            btnExpand.style.color = '#ef4444';
            btnExpand.style.borderColor = '#ef444466';
          } else {
            frameWrap.style.position = 'relative';
            frameWrap.style.top = 'auto';
            frameWrap.style.left = 'auto';
            frameWrap.style.width = '100%';
            frameWrap.style.height = 'auto';
            frameWrap.style.minHeight = '680px';
            frameWrap.style.zIndex = 'auto';
            btnExpand.textContent = '⛶ Fullscreen';
            btnExpand.style.color = '#38bdf8';
            btnExpand.style.borderColor = '#38bdf866';
          }
          setTimeout(() => {
            if (activeApp?.app?.resize) {
              const r = appMount.getBoundingClientRect();
              activeApp.app.resize(r.width, r.height);
            }
          }, 100);
        };

        const statusHeader = makeElement('div', {
          style: {
            padding: '8px 14px',
            background: 'var(--dr-surface-2)',
            borderBottom: '1px solid var(--dr-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '11px',
            fontFamily: 'monospace',
            color: 'var(--dr-text-subtle)',
            flexWrap: 'wrap',
            gap: '8px'
          }
        }, [
          makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
            makeElement('strong', { style: { color: 'var(--dr-accent)' } }, '📐 accuCad [Production Studio] • Multi-Shader Viewport'),
            makeElement('span', { id: 'accucad-inst2-focus', style: { color: 'var(--dr-emerald)' } }, '● In-Process Canvas')
          ]),
          makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } }, [
            makeElement('button', {
              className: 'dr-nav-btn primary',
              style: { padding: '3px 8px', fontSize: '10px' },
              onclick: () => setAesthetic('studio')
            }, '✨ Studio PBR'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '3px 8px', fontSize: '10px', color: 'var(--dr-danger)', borderColor: '#ff007f66' },
              onclick: () => setAesthetic('cyber')
            }, '⚡ Cyber Bloom'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '3px 8px', fontSize: '10px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' },
              onclick: () => setAesthetic('blueprint')
            }, '📐 Blueprint'),
            btnExpand = makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '3px 8px', fontSize: '10px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' },
              onclick: toggleExpand
            }, '⛶ Fullscreen')
          ])
        ]);
        frameWrap.appendChild(statusHeader);

        const appMount = makeElement('div', {
          id: 'accucad-mount-instance-2',
          style: {
            flex: 1,
            width: '100%',
            minHeight: '520px',
            position: 'relative',
            border: '1.5px solid var(--dr-border)',
            transition: 'border-color 0.2s, box-shadow 0.2s'
          }
        });
        frameWrap.appendChild(appMount);

        const codeRunner = makeElement('div', {
          style: {
            background: 'var(--dr-surface)',
            borderTop: '1.5px solid var(--dr-border)',
            padding: '10px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            fontFamily: 'monospace',
            fontSize: '11px'
          }
        });

        const presets = CadStudioDemoComponent.getScriptPresets();

        const codeRunnerHeader = makeElement('div', {
          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
        }, [
          makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
            makeElement('div', { className: 'cp-terminal-dots' }, [
              makeElement('span', { className: 'cp-terminal-dot red' }),
              makeElement('span', { className: 'cp-terminal-dot yellow' }),
              makeElement('span', { className: 'cp-terminal-dot green' })
            ]),
            makeElement('span', { style: { color: 'var(--dr-accent)', fontWeight: 'bold' } }, '⚡ In-Situ CAD Code Runner:'),
            presetSelect = makeElement('select', {
              style: {
                background: 'var(--dr-surface)',
                color: 'var(--dr-accent)',
                border: '1px solid rgba(0, 242, 254, 0.4)',
                borderRadius: '4px',
                padding: '3px 8px',
                fontSize: '10.5px',
                fontFamily: 'monospace',
                outline: 'none',
                cursor: 'pointer'
              },
              onchange: (e) => {
                const idx = parseInt(e.target.value);
                if (presets[idx]) {
                  codeEditor.value = presets[idx].code;
                  codeFeedback.textContent = `Loaded preset: ${presets[idx].name}. Tap "▶ Run Script" to execute.`;
                  codeFeedback.style.color = '#38bdf8';
                }
              }
            }, presets.map((p, i) => makeElement('option', { value: i }, p.name)))
          ]),
          makeElement('div', { style: { display: 'flex', gap: '6px' } }, [
            makeElement('button', {
              className: 'dr-nav-btn primary',
              style: { padding: '3px 10px', fontSize: '10px', fontWeight: 'bold' },
              onclick: () => {
                if (activeApp?.baseController) {
                  const res = activeApp.baseController.executeScript(codeEditor.value);
                  if (res.success) {
                    codeFeedback.textContent = `✓ Executed script successfully in viewport at ${new Date().toLocaleTimeString()}`;
                    codeFeedback.style.color = '#10b981';
                  } else {
                    codeFeedback.textContent = `Error: ${res.error}`;
                    codeFeedback.style.color = '#ef4444';
                  }
                }
              }
            }, '▶ Run Script in Viewport'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '3px 8px', fontSize: '10px' },
              onclick: () => {
                codeEditor.value = presets[0].code;
                codeFeedback.textContent = 'Code reset to default preset.';
                codeFeedback.style.color = '#94a3b8';
              }
            }, '↺ Reset')
          ])
        ]);
        codeRunner.appendChild(codeRunnerHeader);

        const codeEditor = makeElement('textarea', {
          style: {
            width: '100%',
            minHeight: '110px',
            background: 'var(--dr-code-bg)',
            color: 'var(--dr-code-text)',
            border: '1px solid var(--dr-border)',
            borderRadius: '6px',
            padding: '8px',
            fontFamily: 'var(--dr-font-mono, monospace)',
            fontSize: '11.5px',
            lineHeight: '1.45',
            outline: 'none',
            resize: 'vertical'
          },
          spellcheck: false
        });
        codeEditor.value = presets[0].code;
        codeRunner.appendChild(codeEditor);

        const codeFeedback = makeElement('div', {
          style: { color: 'var(--dr-text-subtle)', fontSize: '10.5px', fontStyle: 'italic' }
        }, 'Ready to execute script in active instance.');
        codeRunner.appendChild(codeFeedback);

        frameWrap.appendChild(codeRunner);
        container.appendChild(frameWrap);

        const isLoaded = await CadStudioDemoComponent.ensureAccuCadLoaded();
        if (isLoaded && globalThis.Main) {
          activeApp = new globalThis.Main();
          await activeApp.run({
            container: appMount,
            showSidePanel: true,
            showCompassUi: true,
            background: 0x0d1117
          });
          instId = CadStudioDemoComponent.registerInstance(activeApp, appMount, 'Instance 2: Production Studio');
        }

        function setAesthetic(styleKey) {
          if (!activeApp) return;
          const THREE = globalThis.THREE;

          if (styleKey === 'cyber') {
            if (activeApp.threeDView?.scene) activeApp.threeDView.scene.background = new THREE.Color(0x05040a);
            if (activeApp.threeLoader) activeApp.threeLoader.setBloom(true);
            if (activeApp.baseController) activeApp.baseController.setCompassStyle('cyber');
          } else if (styleKey === 'blueprint') {
            if (activeApp.threeDView?.scene) activeApp.threeDView.scene.background = new THREE.Color(0x0f1c2e);
            if (activeApp.threeLoader) activeApp.threeLoader.setBloom(false);
            if (activeApp.baseController) activeApp.baseController.setCompassStyle('classic');
          } else {
            if (activeApp.threeDView?.scene) activeApp.threeDView.scene.background = new THREE.Color(0x0d1117);
            if (activeApp.threeLoader) activeApp.threeLoader.setBloom(false);
            if (activeApp.baseController) activeApp.baseController.setCompassStyle('minimal');
          }
        }

        const observer = new MutationObserver(() => {
          if (!document.body.contains(frameWrap)) {
            if (instId) CadStudioDemoComponent.unregisterInstance(instId);
            observer.disconnect();
          }
        });
        observer.observe(frameWrap.parentNode || document.body, { childList: true });
      }
  static async _renderAuthenticCurveAndParallaxLab(container) {
        container.innerHTML = '';

        let app = null;
        let instId = null;

        const wrap = makeElement('div', {
          style: {
            width: '100%', height: '100%', minHeight: '640px', position: 'relative',
            display: 'flex', flexDirection: 'column', background: 'var(--dr-surface)'
          }
        });

        const hud = makeElement('div', {
          style: {
            padding: '8px 14px', background: 'var(--dr-surface-2)', borderBottom: '1px solid var(--dr-border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px',
            fontSize: '11px', fontFamily: 'monospace', zIndex: 10
          }
        }, [
          makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
            makeElement('strong', { style: { color: 'var(--dr-emerald)' } }, '✍️ accuCad [Sub-View: On-Curve Splines & Motion Parallax]'),
            makeElement('span', { style: { color: 'var(--dr-accent)' } }, '● Active Tool: DrawCurveCommand (G1 Relaxation)')
          ]),
          makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } }, [
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '3px 8px', fontSize: '10px' },
              onclick: () => app?.baseController?.setDrawingPlane('top')
            }, 'T: Top'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '3px 8px', fontSize: '10px' },
              onclick: () => app?.baseController?.setDrawingPlane('front')
            }, 'F: Front'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '3px 8px', fontSize: '10px' },
              onclick: () => app?.baseController?.setDrawingPlane('side')
            }, 'S: Side'),
            makeElement('button', {
              className: 'dr-nav-btn primary',
              id: 'btn-lab-parallax-toggle',
              style: { padding: '3px 8px', fontSize: '10px' },
              onclick: () => toggleParallax()
            }, '🔄 Parallax: ON')
          ])
        ]);
        wrap.appendChild(hud);

        const canvasMount = makeElement('div', {
          id: 'accucad-mount-spline-parallax-gym',
          style: { flex: 1, width: '100%', minHeight: '580px', position: 'relative', background: '#050811' }
        });
        wrap.appendChild(canvasMount);
        container.appendChild(wrap);

        const boot = async () => {
          await CadStudioDemoComponent.ensureAccuCadLoaded();
          if (globalThis.Main) {
            app = new globalThis.Main();
            await app.run({
              container: canvasMount,
              showSidePanel: false,
              showCompassUi: false,
              initialTool: 'curve',
              presetGeometry: 'primitives',
              cameraPos: { x: 3.5, y: 3.5, z: 4.8 },
              target: [0, 0.4, 0],
              background: 0x050811,
              initialPlane: 'top'
            });

            instId = CadStudioDemoComponent.registerInstance(app, canvasMount, 'Spline & Parallax Lab');

            if (typeof CameraOrbitAnimator !== 'undefined' && app.threeDView) {
              CameraOrbitAnimator.setDependencies(app.threeDView);
              CameraOrbitAnimator.start();
            }
          }
        };

        boot();

        function toggleParallax() {
          if (typeof CameraOrbitAnimator !== 'undefined') {
            CameraOrbitAnimator.toggle();
            const btn = document.getElementById('btn-lab-parallax-toggle');
            if (btn) {
              const isRunning = CameraOrbitAnimator._running;
              btn.textContent = isRunning ? '🔄 Parallax: ON' : '○ Parallax: OFF';
              btn.style.color = isRunning ? '#ffffff' : '#94a3b8';
            }
          }
        }

        const observer = new MutationObserver(() => {
          if (!document.body.contains(wrap)) {
            if (instId) CadStudioDemoComponent.unregisterInstance(instId);
            if (typeof CameraOrbitAnimator !== 'undefined') CameraOrbitAnimator.stop();
            if (app && typeof app.destroy === 'function') app.destroy();
            observer.disconnect();
          }
        });
        observer.observe(wrap.parentNode || document.body, { childList: true });
    }
  static exportToDxf(vertices) {
    if (!vertices || vertices.length < 2) return;

    const solver = (typeof UpdateControlPoints !== 'undefined') ? UpdateControlPoints : globalThis.UpdateControlPoints;
    solver.run(vertices, 8);

    let dxf = "0\nSECTION\n2\nHEADER\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n";
    const segSteps = 16;

    for (let i = 0; i < vertices.length - 1; i++) {
      const v0 = vertices[i].point;
      const cp1 = vertices[i].controlPoints[1];
      const cp2 = vertices[i + 1].controlPoints[0];
      const v1 = vertices[i + 1].point;

      let prevX = v0[0], prevY = v0[1], prevZ = v0[2] || 0;

      for (let s = 1; s <= segSteps; s++) {
        const t = s / segSteps;
        const mt = 1 - t;

        const curX = mt*mt*mt*v0[0] + 3*mt*mt*t*cp1[0] + 3*mt*t*t*cp2[0] + t*t*t*v1[0];
        const curY = mt*mt*mt*v0[1] + 3*mt*mt*t*cp1[1] + 3*mt*t*t*cp2[1] + t*t*t*v1[1];
        const curZ = mt*mt*mt*(v0[2]||0) + 3*mt*mt*t*(cp1[2]||0) + 3*mt*t*t*(cp2[2]||0) + t*t*t*(v1[2]||0);

        dxf += "0\nLINE\n8\nCOMPASSDRAW_CURVES\n";
        dxf += `10\n${prevX.toFixed(4)}\n20\n${prevY.toFixed(4)}\n30\n${prevZ.toFixed(4)}\n`;
        dxf += `11\n${curX.toFixed(4)}\n21\n${curY.toFixed(4)}\n31\n${curZ.toFixed(4)}\n`;

        prevX = curX; prevY = curY; prevZ = curZ;
      }
    }

    dxf += "0\nENDSEC\n0\nEOF\n";

    const blob = new Blob([dxf], { type: 'application/dxf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CompassDraw_Export_${Date.now()}.dxf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  static async ensureAccuCadLoaded() {
        if (globalThis.Main && globalThis.BaseController && globalThis.AccuDrawLogic && globalThis.AccuDraw) {
          return true;
        }
        if (CadStudioDemoComponent._accuCadLoadPromise) {
          return CadStudioDemoComponent._accuCadLoadPromise;
        }

        const globalExistsForFile = (filePath) => {
          const base = String(filePath || '').split('/').pop().replace(/\.js$/i, '');
          if (!base) return false;
          const knownMap = {
            DomBasics: 'DomBasics',
            UITools: 'UITools',
            ThreeJSLoader: 'ThreeJSLoader',
            Simple3dShapes: 'Simple3dShapes',
            AccuDrawManipulator: 'AccuDrawManipulator',
            DocumentReader: 'DocumentReader',
            VideoPlayer: 'VideoPlayer',
            DictationWidget: 'DictationWidget',
            SliderControl: 'SliderControl',
            ColorPicker: 'ColorPicker',
            KeyCommandHandler: 'KeyCommandHandler',
            SidePanel: 'SidePanel',
            CodeMirrorWidget: 'CodeMirrorWidget',
            CommunityOracle: 'CommunityOracle',
            ModelLoader: 'ModelLoader',
            CadModules: 'CadModules',
            CadSketchBridge: 'CadSketchBridge',
            AccuDraw: 'AccuDraw',
            Squircle3D: 'Squircle3D',
            ArcSquircleCalc: 'ArcSquircleCalc',
            BezierSquircleCalc: 'BezierSquircleCalc',
            CameraOrbitAnimator: 'CameraOrbitAnimator',
            ElementOperations: 'ElementOperations',
            EventHandlers: 'EventHandlers',
            GeneratePoint: 'GeneratePoint',
            GeometryUtils3D: 'GeometryUtils3D',
            HighlightUtilities: 'HighlightUtilities',
            RoundingUtils3D: 'RoundingUtils3D',
            SmartDrawKeys: 'SmartDrawKeys',
            TentativePointHandler: 'TentativePointHandler',
            TransformView: 'TransformView',
            ViewManipulator: 'ViewManipulator',
            AccuDrawLogic: 'AccuDrawLogic',
            BezierVertex: 'BezierVertex',
            UpdateControlPoints: 'UpdateControlPoints'
          };
          const sym = knownMap[base] || base;
          return typeof globalThis[sym] !== 'undefined';
        };

        CadStudioDemoComponent._accuCadLoadPromise = (async () => {
          try {
            const response = await fetch('/accuCad/luno.json');
            if (!response.ok) {
              throw new Error(`Failed to fetch /accuCad/luno.json: HTTP ${response.status}`);
            }
            const meta = await response.json();

            const libs = (meta.library || [])
              .filter(lib => !globalExistsForFile(lib))
              .map(lib => {
                const clean = lib.replace(/^(?:Library|library)[\/\\]/i, '');
                return typeof LunoLoader !== 'undefined'
                  ? LunoLoader.resolveScriptUrl('Library/' + clean)
                  : '/Library/' + clean;
              });

            if (libs.length > 0 && typeof LunoLoader !== 'undefined' && LunoLoader.loadScriptsInOrder) {
              await LunoLoader.loadScriptsInOrder(libs);
            }

            const mainUrls = (meta.main || [])
              .filter(file => !globalExistsForFile(file))
              .map(file => {
                if (file.startsWith('http://') || file.startsWith('https://')) return file;
                return '/accuCad/' + file.replace(/^\/+/, '');
              });

            if (mainUrls.length > 0 && typeof LunoLoader !== 'undefined' && LunoLoader.loadScriptsInOrder) {
              await LunoLoader.loadScriptsInOrder(mainUrls);
            }

            return Boolean(globalThis.Main);
          } catch (err) {
            console.error('[CadStudioDemoComponent] Load exception:', err);
            CadStudioDemoComponent._accuCadLoadPromise = null;
            return false;
          }
        })();

        return CadStudioDemoComponent._accuCadLoadPromise;
      }
  static _renderSnappingGym(stage) {
        stage.innerHTML = '';
        const gymWrap = makeElement('div', {
          style: { width: '100%', height: '100%', minHeight: '660px', position: 'relative', display: 'flex', flexDirection: 'column' }
        });

        const hud = makeElement('div', {
          style: {
            padding: '8px 14px', background: 'var(--dr-surface)', borderBottom: '1px solid var(--dr-border)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            fontSize: '11px', color: 'var(--dr-text-subtle)', fontFamily: 'monospace'
          }
        }, [
          makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
            makeElement('strong', { style: { color: 'var(--dr-accent)' } }, '🎯 Focused Snapping & Kinematics Bench:'),
            makeElement('span', {}, 'Hover wireframes • 50ms Chord / Ctrl Snaps • [G] Origin • Pull away for Mini-Jack')
          ]),
          makeElement('span', { style: { color: 'var(--dr-emerald)', fontWeight: 'bold' } }, '● Screen-Space Thick Pick (14px)')
        ]);
        gymWrap.appendChild(hud);

        const mountPoint = makeElement('div', { style: { flex: 1, position: 'relative' } });
        gymWrap.appendChild(mountPoint);
        stage.appendChild(gymWrap);

        if (typeof TentativeSnappingLab !== 'undefined' && TentativeSnappingLab.render) {
          TentativeSnappingLab.render(mountPoint);
        }
      }
  static _renderCompassGym(stage) {
      stage.innerHTML = '';
      const compWrap = makeElement('div', {
        style: { width: '100%', height: '100%', minHeight: '660px', position: 'relative', display: 'flex', flexDirection: 'column' }
      });

      const hud = makeElement('div', {
        style: {
          padding: '8px 14px', background: 'var(--dr-surface-2)', borderBottom: '1px solid var(--dr-border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: '11px', color: 'var(--dr-text-subtle)', fontFamily: 'monospace'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
          makeElement('strong', { style: { color: 'var(--dr-accent)' } }, '🧭 3D Compass Gymnastics & Plane Rotation:'),
          makeElement('span', {}, 'Single-stroke planes [T/F/S/V] • Surface Alignment [Q] • Orbit without scene clutter')
        ]),
        makeElement('span', { style: { color: 'var(--dr-amber)', fontWeight: 'bold' } }, '● ThreeAxes Direction Cosines')
      ]);
      compWrap.appendChild(hud);

      const mountPoint = makeElement('div', { style: { flex: 1, position: 'relative' } });
      compWrap.appendChild(mountPoint);
      stage.appendChild(compWrap);

      if (typeof CadIsolatedCompass3DComponent !== 'undefined' && CadIsolatedCompass3DComponent.render) {
        CadIsolatedCompass3DComponent.render(mountPoint);
      }
    }

  static _renderSvgAccuDrawView(stage) {
      stage.innerHTML = '';
      const svgWrap = makeElement('div', {
        style: { width: '100%', height: '100%', minHeight: '660px', position: 'relative', display: 'flex', flexDirection: 'column' }
      });

      const hud = makeElement('div', {
        style: {
          padding: '8px 14px', background: 'var(--dr-surface-2)', borderBottom: '1px solid var(--dr-border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: '11px', color: 'var(--dr-text-subtle)', fontFamily: 'monospace'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
          makeElement('strong', { style: { color: 'var(--dr-emerald)' } }, '🌐 Pure SVG AccuDraw Studio:'),
          makeElement('span', {}, 'Resolution-independent vector drafting • Zero WebGL overhead • Real DXF bulge exports')
        ]),
        makeElement('span', { style: { color: 'var(--dr-accent)', fontWeight: 'bold' } }, '● Superellipse Squircle Math')
      ]);
      svgWrap.appendChild(hud);

      const mountPoint = makeElement('div', { style: { flex: 1, position: 'relative' } });
      svgWrap.appendChild(mountPoint);
      stage.appendChild(svgWrap);

      if (typeof SvgSmartLineLab !== 'undefined' && SvgSmartLineLab.render) {
        SvgSmartLineLab.render(mountPoint);
      }
    }

  static registerInstance(app, container, name = 'accuCad') {
        if (!CadStudioDemoComponent._instances) {
          CadStudioDemoComponent._instances = new Map();
          CadStudioDemoComponent._activeInst = null;

          window.addEventListener('keydown', (e) => {
            if (e._accuCadHandled) return;
            const tag = e.target?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
            if (globalThis._cadPlanInstance?.aardvark?.isActive) return;

            const cur = CadStudioDemoComponent._activeInst;
            if (!cur || cur.isSuspended || !cur.app?.baseController) return;

            const isInteracting = cur.container.contains(document.activeElement) ||
                                  cur.container.matches(':hover');
            if (!isInteracting) return;

            if (typeof cur.app.baseController.handleKeyDown === 'function') {
              cur.app.baseController.handleKeyDown(e);
            } else if (typeof EventHandlers !== 'undefined' && typeof EventHandlers.handleKeyDown === 'function') {
              EventHandlers.handleKeyDown(cur.app.baseController, e);
            }
          }, { capture: true });

          window.addEventListener('pointerdown', (e) => {
            const cur = CadStudioDemoComponent._activeInst;
            if (cur && cur.container) {
              const isInsideCanvas = cur.container.contains(e.target);
              const isInsideAccuDrawUi = Boolean(e.target.closest && e.target.closest('.accudraw-ui, .accudraw-dialog, [id*="accudraw"], .uw-dialog'));
              if (!isInsideCanvas && !isInsideAccuDrawUi) {
                CadStudioDemoComponent.setActiveInstance(null);
                CadStudioDemoComponent.dismissAccuDrawUi(cur.app);
              }
            }
          }, { capture: true });

          CadStudioDemoComponent._observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              const item = CadStudioDemoComponent._instances.get(entry.target._accuCadId);
              if (item) {
                item.isSuspended = !entry.isIntersecting;
                const loader = item.app?.app || item.app?.threeLoader;
                if (loader) {
                  loader.isPaused = item.isSuspended;
                }
                if (item.isSuspended && CadStudioDemoComponent._activeInst === item) {
                  CadStudioDemoComponent.setActiveInstance(null);
                  CadStudioDemoComponent.dismissAccuDrawUi(item.app);
                }
              }
            });
          }, { threshold: 0.1 });
        }

        // Sweep any stale instances whose containers were removed during page navigation
        const staleIds = [];
        CadStudioDemoComponent._instances.forEach((existing, existingId) => {
          if (!existing.container || !existing.container.isConnected) {
            staleIds.push(existingId);
          }
        });
        staleIds.forEach(sid => CadStudioDemoComponent.unregisterInstance(sid));

        // Ensure embedded AccuDraw compass is visibly active (not hidden by default orbit tool)
        const bc = app?.baseController;
        if (bc) {
          if (!bc.activeCommand && bc.commands?.rectangle) {
            try { bc.setCommandByName('rectangle'); } catch (e) {}
          }
          const ad = bc.accuDraw;
          const grp = ad?.group || ad?.getObject3D?.();
          if (grp) grp.visible = true;
          const rect = container?.getBoundingClientRect?.();
          if (rect && rect.width > 0 && rect.height > 0) {
            const loader = app?.app || app?.threeLoader;
            if (loader && typeof loader.resize === 'function') {
              loader.resize(rect.width, rect.height);
            }
          }
        }

        const id = 'inst_' + Math.random().toString(36).substr(2, 8);
        container._accuCadId = id;
        container.tabIndex = 0;
        container.style.outline = 'none';

        const item = { id, app, container, name, isSuspended: false };
        CadStudioDemoComponent._instances.set(id, item);

        if (CadStudioDemoComponent._observer) {
          CadStudioDemoComponent._observer.observe(container);
        }

        const activateHandler = () => {
          CadStudioDemoComponent.setActiveInstance(item);
        };

        container.addEventListener('pointerdown', activateHandler);
        container.addEventListener('focus', activateHandler);
        container.addEventListener('mouseenter', activateHandler);

        return id;
      }
  static setActiveInstance(item) {
      if (CadStudioDemoComponent._instances) {
        CadStudioDemoComponent._instances.forEach(inst => {
          if (inst.container) {
            inst.container.style.boxShadow = 'none';
            inst.container.style.borderColor = '#21262d';
          }
        });
      }

      if (CadStudioDemoComponent._activeInst && CadStudioDemoComponent._activeInst !== item) {
        CadStudioDemoComponent.dismissAccuDrawUi(CadStudioDemoComponent._activeInst.app);
      }

      CadStudioDemoComponent._activeInst = item;

      if (item && item.container) {
        item.container.style.boxShadow = '0 0 16px rgba(0, 242, 254, 0.45)';
        item.container.style.borderColor = '#00f2fe';
        if (item.app?.baseController) {
          window.baseController = item.app.baseController;
        }
      }
    }

  static unregisterInstance(id) {
      if (!CadStudioDemoComponent._instances) return;
      const item = CadStudioDemoComponent._instances.get(id);
      if (item) {
        if (CadStudioDemoComponent._observer && item.container) {
          CadStudioDemoComponent._observer.unobserve(item.container);
        }
        if (CadStudioDemoComponent._activeInst === item) {
          CadStudioDemoComponent._activeInst = null;
        }
        CadStudioDemoComponent.dismissAccuDrawUi(item.app);
        if (item.app && typeof item.app.destroy === 'function') {
          try { item.app.destroy(); } catch(e) {}
        }
        CadStudioDemoComponent._instances.delete(id);
      }
    }
  static dismissAccuDrawUi(app = null) {
      if (app?.baseController) {
        const bc = app.baseController;
        if (bc.accuDrawUi) {
          if (typeof bc.accuDrawUi.hide === 'function') bc.accuDrawUi.hide();
          if (typeof bc.accuDrawUi.close === 'function') bc.accuDrawUi.close();
          if (bc.accuDrawUi.dialog && typeof bc.accuDrawUi.dialog.close === 'function') bc.accuDrawUi.dialog.close();
          if (bc.accuDrawUi.element) bc.accuDrawUi.element.style.display = 'none';
          if (bc.accuDrawUi.domElement) bc.accuDrawUi.domElement.style.display = 'none';
        }
        if (bc.accuDraw?.ui) {
          if (typeof bc.accuDraw.ui.hide === 'function') bc.accuDraw.ui.hide();
          if (bc.accuDraw.ui.element) bc.accuDraw.ui.element.style.display = 'none';
        }
      }

      document.querySelectorAll('.accudraw-ui, .accudraw-ui-container, .accudraw-dialog, [id*="accudraw-ui"], [id*="accudraw_ui"]').forEach(el => {
        el.style.display = 'none';
      });

      if (typeof UITools !== 'undefined') {
        UITools._getState()?.all?.forEach(w => {
          const title = (w.options?.title || '').toLowerCase();
          if (title.includes('accudraw') || title.includes('coordinate') || w.element?.querySelector('.accudrawInput')) {
            w.element.style.display = 'none';
          }
        });
      }
    }

  static getScriptPresets() {
    return [
      {
        name: '1. Parametric 3D Bracket',
        desc: 'Draws a stepped bracket aligned to the active top plane and offsets AccuDraw origin.',
        code: `const bc = app.baseController;
  bc.setDrawingPlane('top');
  bc.setColor('#38bdf8');
  bc.setLineWidth(3);

  const basePlate = new RectangleElement([-1.2, -0.8, 0], [1.2, 0.8, 0], bc.rotationMatrix);
  basePlate.color = '#38bdf8';
  bc.cadElements.push(basePlate);
  ElementOperations.rebuildPermanentVisual(bc, basePlate);

  const upright = new RectangleElement([0.4, -0.8, 0], [1.2, 0.8, 1.2], bc.rotationMatrix);
  upright.color = '#10b981';
  bc.cadElements.push(upright);
  ElementOperations.rebuildPermanentVisual(bc, upright);

  bc.setOrigin([1.2, 0.8, 1.2]);`
      },
      {
        name: '2. Mechanical Flange with Fillets',
        desc: 'Generates a rounded multi-vertex polygon using RoundingUtils3D vector fillets.',
        code: `const bc = app.baseController;
  bc.setDrawingPlane('top');
  bc.setColor('#00f2fe');

  const path = new PathElement([
    [-1.0, -1.0, 0],
    [1.0, -1.0, 0],
    [1.0, 1.0, 0],
    [-1.0, 1.0, 0]
  ]);
  path.closed = true;
  path.color = '#00f2fe';
  path.lineWidth = 3;

  // Set 0.35 unit corner rounding radius on all vertices
  path.vertices.forEach(v => { v.radius = 0.35; });
  bc.cadElements.push(path);
  ElementOperations.rebuildPermanentVisual(bc, path);

  bc.setOrigin([0, 0, 0]);`
      },
      {
        name: '3. Surface Alignment & Stepped Columns',
        desc: 'Erects vertical columns and reorients compass to Front plane.',
        code: `const bc = app.baseController;
  bc.setDrawingPlane('front');

  const col1 = new CapsuleElement([-0.8, 0, 0], [-0.8, 1.4, 0]);
  col1.radius = 0.2;
  col1.color = '#f59e0b';
  bc.cadElements.push(col1);
  ElementOperations.rebuildPermanentVisual(bc, col1);

  const col2 = new CapsuleElement([0.8, 0, 0], [0.8, 1.4, 0]);
  col2.radius = 0.2;
  col2.color = '#c084fc';
  bc.cadElements.push(col2);
  ElementOperations.rebuildPermanentVisual(bc, col2);

  bc.setDrawingPlane('top');`
      }
    ];
  }

  static _renderSurfaceNormalGym(stage) {
      stage.innerHTML = '';
      const mountPoint = makeElement('div', { style: { width: '100%', height: '100%', position: 'relative' } });
      stage.appendChild(mountPoint);

      if (typeof CadSurfaceNormalLab !== 'undefined' && CadSurfaceNormalLab.render) {
        CadSurfaceNormalLab.render(mountPoint);
      }
    }

  static _renderNearestIntersectionGym(stage) {
      stage.innerHTML = '';
      const mountPoint = makeElement('div', { style: { width: '100%', height: '100%', position: 'relative' } });
      stage.appendChild(mountPoint);

      if (typeof CadNearestIntersectionLab !== 'undefined' && CadNearestIntersectionLab.render) {
        CadNearestIntersectionLab.render(mountPoint);
      }
    }

  static _renderSmartKeyinGym(stage) {
      stage.innerHTML = '';
      const mountPoint = makeElement('div', { style: { width: '100%', height: '100%', position: 'relative' } });
      stage.appendChild(mountPoint);

      if (typeof CadSmartKeyinLab !== 'undefined' && CadSmartKeyinLab.render) {
        CadSmartKeyinLab.render(mountPoint);
      }
    }

  static _renderTangentArcSwingGym(stage) {
      stage.innerHTML = '';
      const mountPoint = makeElement('div', { style: { width: '100%', height: '100%', position: 'relative' } });
      stage.appendChild(mountPoint);

      if (typeof CadTangentArcSwingLab !== 'undefined' && CadTangentArcSwingLab.render) {
        CadTangentArcSwingLab.render(mountPoint);
      }
    }
}

globalThis.CadStudioDemoComponent = CadStudioDemoComponent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadStudioDemoComponent;
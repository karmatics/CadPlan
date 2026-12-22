class CadAccuDrawManipulatorLab {

  static async render(container) {
      container.innerHTML = '';

      const wrap = makeElement('div', {
        style: {
          width: '100%',
          background: 'var(--dr-surface)',
          border: '1.5px solid var(--dr-border)',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: 'var(--dr-shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }
      });

      let readoutBadge, activeTargetBadge, trackBtn;
      const modeBtns = {};
      const targetBtns = {};

      const header = makeElement('div', {
        style: {
          padding: '10px 14px',
          background: 'var(--dr-surface-2)',
          borderBottom: '1px solid var(--dr-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
          makeElement('span', { style: { fontSize: '15px' } }, '🕹️'),
          makeElement('strong', { style: { fontSize: '12.5px', color: 'var(--dr-accent)', fontFamily: 'monospace' } }, 'AccuDrawManipulator: 3D Move, Rotate, Resize & 2-Bone IK Lab'),
          activeTargetBadge = makeElement('span', {
            style: { fontSize: '10px', background: 'rgba(16, 185, 129, 0.14)', color: 'var(--dr-emerald)', border: '1px solid #10b98144', padding: '2px 7px', borderRadius: '10px', fontFamily: 'monospace' }
          }, 'Target: Desk Calibration Block')
        ]),
        readoutBadge = makeElement('span', {
          style: { fontSize: '10.5px', color: 'var(--dr-amber)', fontFamily: 'monospace', fontWeight: 'bold' }
        }, 'Mode: Move [TOP (Horiz)]')
      ]);
      wrap.appendChild(header);

      const toolbar = makeElement('div', {
        style: {
          padding: '7px 14px',
          background: 'var(--dr-surface-2)',
          borderBottom: '1px solid var(--dr-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          fontFamily: 'monospace',
          fontSize: '10.5px'
        }
      }, [
        makeElement('div', { style: { display: 'flex', gap: '5px', alignItems: 'center', flexWrap: 'wrap' } }, [
          makeElement('span', { style: { color: 'var(--dr-text-subtle)' } }, 'Manipulator:'),
          ...[
            ['planeFlip', '1 Move (Plane)'],
            ['axisGesture', '2 Axis'],
            ['dial', '3 Rotate (Dial)'],
            ['scale', '4 Resize (Scale)']
          ].map(([k, lbl]) => {
            const b = makeElement('button', {
              className: `dr-tab-btn ${k === 'planeFlip' ? 'active' : ''}`,
              style: { padding: '2px 8px', fontSize: '10px' },
              onclick: () => setManipMode(k)
            }, lbl);
            modeBtns[k] = b;
            return b;
          }),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '2px 8px', fontSize: '10px', color: '#34d399', borderColor: 'var(--dr-emerald-border)' },
            onclick: () => {
              if (!manip) return;
              if (manip.mode === 'planeFlip') {
                const p = manip.planeFlipper.flipNextPlane();
                readoutBadge.textContent = `Mode: Move [${manip.frame.getPlaneSpec(p).label}]`;
              } else if (manip.mode === 'dial') {
                const ax = manip.dial.cycleAxis();
                readoutBadge.textContent = `Mode: Rotate [${ax.toUpperCase()}]`;
              }
            }
          }, '⇄ Flip')
        ]),
        makeElement('div', { style: { display: 'flex', gap: '5px', alignItems: 'center', flexWrap: 'wrap' } }, [
          makeElement('span', { style: { color: 'var(--dr-text-subtle)' } }, 'Object:'),
          ...[['block', '📦 Calibration Block'], ['lampIk', '💡 IK Arm Head']].map(([tk, tlbl]) => {
            const b = makeElement('button', {
              className: `dr-tab-btn ${tk === 'block' ? 'active' : ''}`,
              style: { padding: '2px 8px', fontSize: '10px' },
              onclick: () => selectTarget(tk)
            }, tlbl);
            targetBtns[tk] = b;
            return b;
          }),
          trackBtn = makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '2px 8px', fontSize: '10px', color: 'var(--dr-emerald)', borderColor: 'var(--dr-emerald-border)' },
            onclick: () => toggleTrackBlock()
          }, '🎯 Lamp Track: ON'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '2px 8px', fontSize: '10px', color: 'var(--dr-danger)' },
            onclick: () => resetAll()
          }, '↺ Reset')
        ])
      ]);
      wrap.appendChild(toolbar);

      const canvasId = 'cadplan-manip-lab-' + Math.random().toString(36).slice(2);
      const mount = makeElement('div', {
        id: canvasId,
        tabIndex: 0,
        style: { width: '100%', height: '420px', position: 'relative', background: '#050811', outline: 'none' }
      });
      wrap.appendChild(mount);

      const footer = makeElement('div', {
        style: {
          padding: '7px 14px',
          background: 'var(--dr-surface)',
          borderTop: '1px solid var(--dr-border)',
          fontFamily: 'monospace',
          fontSize: '10.5px',
          color: 'var(--dr-text-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px'
        }
      }, [
        makeElement('span', {}, 'Defaults to TOP (Horiz) desk plane • Click disc or Space to flip to FRONT/SIDE • Drag Resize corners or R/G/B stretch handles • Hold Shift to snap'),
        makeElement('span', { id: 'manip-lab-telemetry', style: { color: 'var(--dr-accent)' } }, 'Block Pos: (0.40, 0.00, 0.10) | Scale: (1.00, 1.00, 1.00)')
      ]);
      wrap.appendChild(footer);
      container.appendChild(wrap);

      let threeApp = null;
      let manip = null;
      let blockGroup = null;
      let lampGroup = null;
      let lampSwivel = null;
      let lampLower = null;
      let lampUpper = null;
      let lampHead = null;
      let lampIkProxy = null;
      let lampSpot = null;
      let activeTarget = 'block';
      let currentMode = 'planeFlip';
      let trackBlock = true;
      const lampState = { swivel: 0.4, shoulder: -0.35, elbow: 1.15, headPitch: -1.1 };

      const ensureManipulatorLoaded = async () => {
        if (typeof globalThis.AccuDrawManipulator !== 'undefined') return true;
        const url = typeof LunoLoader !== 'undefined' && LunoLoader.resolveScriptUrl
          ? LunoLoader.resolveScriptUrl('Library/AccuDrawManipulator.js')
          : '/Library/AccuDrawManipulator.js';
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = url;
          s.onload = () => resolve();
          s.onerror = () => reject(new Error('Failed to load Library/AccuDrawManipulator.js'));
          document.head.appendChild(s);
        });
        return typeof globalThis.AccuDrawManipulator !== 'undefined';
      };

      const poseLamp = (patch = {}) => {
        if (!lampSwivel) return;
        Object.assign(lampState, patch);
        lampSwivel.rotation.y = lampState.swivel;
        lampLower.rotation.x = lampState.shoulder;
        lampUpper.rotation.x = lampState.elbow;
        lampHead.rotation.x = lampState.headPitch;
        lampGroup.updateMatrixWorld(true);
      };

      const solveLampIk = (worldTarget) => {
        if (!threeApp || !lampGroup) return;
        const THREE = threeApp.THREE;
        lampGroup.updateMatrixWorld(true);
        const localPt = lampGroup.worldToLocal(worldTarget.clone());
        const horiz = Math.hypot(localPt.x, localPt.z);
        const swivel = horiz > 0.03 ? Math.atan2(localPt.x, localPt.z) : lampState.swivel;
        const L1 = 0.55;
        const L2 = 0.52;
        const rRaw = Math.max(0.08, horiz);
        const yRaw = Math.max(-0.05, localPt.y - 0.12);
        const d = Math.max(0.18, Math.min(L1 + L2 - 0.04, Math.hypot(rRaw, yRaw)));
        const sc = d / Math.max(1e-5, Math.hypot(rRaw, yRaw));
        const r = rRaw * sc;
        const y = yRaw * sc;
        const cosE = Math.max(-0.98, Math.min(0.98, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
        const elbow = Math.acos(cosE);
        const alpha = Math.atan2(L2 * Math.sin(elbow), L1 + L2 * Math.cos(elbow));
        const shoulder = Math.atan2(r, y) - alpha;
        const headPitch = -0.45 - (shoulder + elbow);
        poseLamp({ swivel, shoulder, elbow, headPitch });
      };

      const aimLampAtBlock = () => {
        if (!threeApp || !blockGroup || !lampGroup) return;
        const THREE = threeApp.THREE;
        blockGroup.updateMatrixWorld(true);
        const b = new THREE.Box3().setFromObject(blockGroup);
        const ctr = b.isEmpty() ? blockGroup.position.clone() : b.getCenter(new THREE.Vector3());
        const baseW = new THREE.Vector3();
        lampGroup.getWorldPosition(baseW);
        const dir = ctr.clone().sub(baseW);
        dir.y = 0;
        if (dir.lengthSq() > 1e-4) dir.normalize();
        const aimTarget = baseW.clone().addScaledVector(dir, Math.min(0.68, Math.max(0.32, baseW.distanceTo(ctr) * 0.52)));
        aimTarget.y = Math.max(0.45, ctr.y + 0.36);
        solveLampIk(aimTarget);
      };

      const updateTelemetry = () => {
        const el = document.getElementById('manip-lab-telemetry');
        if (!el || !blockGroup) return;
        const p = blockGroup.position;
        const s = blockGroup.scale;
        el.textContent = `Block Pos: (${p.x.toFixed(2)}, ${p.y.toFixed(2)}, ${p.z.toFixed(2)}) | Scale: (${s.x.toFixed(2)}, ${s.y.toFixed(2)}, ${s.z.toFixed(2)})`;
      };

      function setManipMode(modeKey) {
        currentMode = modeKey;
        if (activeTarget === 'lampIk' && currentMode === 'scale') {
          currentMode = 'planeFlip';
        }
        Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('active', k === currentMode));
        if (manip) {
          manip.setMode(currentMode);
          manip.refreshBounds?.();
        }
        const planeLbl = manip ? manip.frame.getPlaneSpec(manip.planeFlipper.activePlane).label : 'TOP (Horiz)';
        const names = {
          planeFlip: `Move [${planeLbl}]`,
          axisGesture: 'Axis Gesture',
          dial: `Rotate [${manip ? manip.dial.axisKey.toUpperCase() : 'Y'}]`,
          scale: 'Resize (Grounded Scale)'
        };
        readoutBadge.textContent = `Mode: ${names[currentMode] || currentMode}`;
      }

      function toggleTrackBlock() {
        trackBlock = !trackBlock;
        trackBtn.textContent = trackBlock ? '🎯 Lamp Track: ON' : '🎯 Lamp Track: OFF';
        trackBtn.style.color = trackBlock ? '#10b981' : '#94a3b8';
        trackBtn.style.borderColor = trackBlock ? '#10b98166' : '#334155';
        if (trackBlock) aimLampAtBlock();
      }

      function selectTarget(targetKey) {
        if (!threeApp || !globalThis.AccuDrawManipulator) return;
        if (manip) {
          manip.dispose();
          manip = null;
        }
        activeTarget = targetKey;
        Object.entries(targetBtns).forEach(([k, b]) => b.classList.toggle('active', k === targetKey));

        const threeCtx = {
          THREE: threeApp.THREE,
          scene: threeApp.scene,
          camera: threeApp.camera,
          domElement: threeApp.renderer.domElement,
          controls: threeApp.controls || null,
        };

        if (targetKey === 'block' && blockGroup) {
          activeTargetBadge.textContent = 'Target: Desk Calibration Block';
          manip = globalThis.AccuDrawManipulator.attach(threeCtx, blockGroup, {
            mode: currentMode,
            allowedModes: ['planeFlip', 'axisGesture', 'dial', 'scale'],
            defaultPlane: 'top',
            planeBias: { y: 0.65 },
            keepGrounded: true,
            groundY: 0.0,
            minScale: 0.35,
            maxScale: 2.8,
            bounds: { minX: -1.4, maxX: 1.4, minY: 0.0, maxY: 1.5, minZ: -1.1, maxZ: 1.1 },
            onPlaneChanged: (_k, spec) => {
              readoutBadge.textContent = `Mode: Move [${spec.label}]`;
            },
            onDragMove: () => {
              updateTelemetry();
              if (trackBlock) aimLampAtBlock();
            },
            onDragEnd: () => {
              updateTelemetry();
            }
          });
        } else if (targetKey === 'lampIk' && lampIkProxy) {
          activeTargetBadge.textContent = 'Target: Articulated IK Lamp Head';
          const hp = new threeApp.THREE.Vector3();
          lampHead.updateMatrixWorld(true);
          lampHead.getWorldPosition(hp);
          lampIkProxy.position.copy(hp);

          if (currentMode === 'scale') currentMode = 'planeFlip';
          manip = globalThis.AccuDrawManipulator.attach(threeCtx, lampIkProxy, {
            mode: currentMode,
            allowedModes: ['planeFlip', 'axisGesture', 'dial'],
            defaultPlane: 'top',
            planeBias: { y: 0.35 },
            referenceObject: lampGroup,
            bounds: { minX: -1.4, maxX: 1.4, minY: 0.25, maxY: 1.4, minZ: -1.1, maxZ: 1.1 },
            onPlaneChanged: (_k, spec) => {
              readoutBadge.textContent = `Mode: Move [${spec.label}]`;
            },
            onDragMove: (info) => {
              if (manip.mode === 'dial') {
                if (info.axisKey === 'x') poseLamp({ headPitch: lampState.headPitch + (info.deltaAngleRad || 0) });
                else poseLamp({ swivel: lampState.swivel + (info.deltaAngleRad || 0) });
              } else if (info.worldPos) {
                solveLampIk(lampIkProxy.position);
                const sh = new threeApp.THREE.Vector3();
                lampHead.getWorldPosition(sh);
                lampIkProxy.position.copy(sh);
              }
            }
          });
        }
        setManipMode(currentMode);
      }

      function resetAll() {
        if (!blockGroup) return;
        blockGroup.position.set(0.40, 0.0, 0.10);
        blockGroup.rotation.set(0, 0, 0);
        blockGroup.scale.set(1, 1, 1);
        poseLamp({ swivel: 0.4, shoulder: -0.35, elbow: 1.15, headPitch: -1.1 });
        if (trackBlock) aimLampAtBlock();
        if (manip) manip.refreshBounds?.();
        updateTelemetry();
      }

      const animateProp = (durationMs, onFrame, isAliveFn) => new Promise((resolve) => {
        const t0 = performance.now();
        const tick = (now) => {
          if (isAliveFn && !isAliveFn()) return resolve();
          const raw = Math.min(1, (now - t0) / Math.max(80, durationMs));
          const ease = 0.5 - 0.5 * Math.cos(raw * Math.PI);
          onFrame(ease);
          if (raw < 1 && wrap.isConnected) requestAnimationFrame(tick);
          else resolve();
        };
        requestAnimationFrame(tick);
      });

      wrap._manipLabApi = {
        isReady: () => Boolean(blockGroup && manip && threeApp),
        setMode: (m) => setManipMode(m),
        selectTarget: (t) => selectTarget(t),
        reset: () => resetAll(),
        getScene: () => threeApp?.scene || null,
        getTHREE: () => threeApp?.THREE || null,
        animateBlockTo: async (tx, ty, tz, durationMs = 1100, isAliveFn = null) => {
          if (!blockGroup) return;
          const sx = blockGroup.position.x, sy = blockGroup.position.y, sz = blockGroup.position.z;
          await animateProp(durationMs, (e) => {
            blockGroup.position.set(sx + (tx - sx) * e, sy + (ty - sy) * e, sz + (tz - sz) * e);
            blockGroup.updateMatrixWorld(true);
            if (trackBlock) aimLampAtBlock();
            manip?.refreshBounds?.();
            updateTelemetry();
          }, isAliveFn);
        },
        animateRotateBlock: async (targetYaw, durationMs = 1000, isAliveFn = null) => {
          if (!blockGroup) return;
          const sy = blockGroup.rotation.y;
          await animateProp(durationMs, (e) => {
            blockGroup.rotation.y = sy + (targetYaw - sy) * e;
            blockGroup.updateMatrixWorld(true);
            manip?.refreshBounds?.();
            updateTelemetry();
          }, isAliveFn);
        },
        animateScaleBlock: async (tx, ty, tz, durationMs = 1000, isAliveFn = null) => {
          if (!blockGroup) return;
          const sx = blockGroup.scale.x, sy = blockGroup.scale.y, sz = blockGroup.scale.z;
          await animateProp(durationMs, (e) => {
            blockGroup.scale.set(sx + (tx - sx) * e, sy + (ty - sy) * e, sz + (tz - sz) * e);
            blockGroup.updateMatrixWorld(true);
            if (trackBlock) aimLampAtBlock();
            manip?.refreshBounds?.();
            updateTelemetry();
          }, isAliveFn);
        }
      };

      const boot = async () => {
        if (typeof ThreeJSLoader === 'undefined') return;
        await ensureManipulatorLoaded();
        threeApp = new ThreeJSLoader(canvasId, {
          cameraPos: { x: 1.55, y: 1.35, z: 2.05 },
          enableControls: true,
          useThickLines: false,
          environment: false,
          lighting: true
        });
        await threeApp.init(mount);
        if (!wrap.isConnected) { threeApp.destroy(); return; }

        const THREE = threeApp.THREE;
        threeApp.scene.background = new THREE.Color(0x050811);
        if (threeApp.controls) threeApp.controls.target.set(0, 0.28, 0);

        const desk = new THREE.Mesh(
          new THREE.BoxGeometry(3.4, 0.06, 2.4),
          new THREE.MeshStandardMaterial({ color: 0x161d2b, roughness: 0.78, metalness: 0.1 })
        );
        desk.position.y = -0.03;
        threeApp.scene.add(desk);

        const grid = new THREE.GridHelper(3.4, 17, 0x00f2fe, 0x1e293b);
        grid.position.y = 0.002;
        threeApp.scene.add(grid);

        blockGroup = new THREE.Group();
        blockGroup.position.set(0.40, 0.0, 0.10);
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.24), new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.5, metalness: 0.6 }));
        b1.position.y = 0.02;
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.19), new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, roughness: 0.25, metalness: 0.15, clearcoat: 0.8 }));
        b2.position.y = 0.12;
        const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.04, 0.14), new THREE.MeshStandardMaterial({ color: 0xd4a448, roughness: 0.3, metalness: 0.8 }));
        b3.position.y = 0.22;
        const notch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.02), new THREE.MeshStandardMaterial({ color: 0x22f3ff, emissive: 0x00d8ff, emissiveIntensity: 0.9 }));
        notch.position.set(0, 0.12, 0.105);
        blockGroup.add(b1, b2, b3, notch);
        threeApp.scene.add(blockGroup);

        lampGroup = new THREE.Group();
        lampGroup.position.set(-0.75, 0.0, -0.35);
        const redMat = new THREE.MeshPhysicalMaterial({ color: 0xd91c24, roughness: 0.24, metalness: 0.26, clearcoat: 0.85 });
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a448, roughness: 0.3, metalness: 0.78 });
        const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.75 });

        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.05, 24), redMat);
        base.position.y = 0.025;
        lampGroup.add(base);

        lampSwivel = new THREE.Group();
        lampSwivel.position.y = 0.06;
        lampGroup.add(lampSwivel);

        lampLower = new THREE.Group();
        lampLower.position.y = 0.06;
        lampSwivel.add(lampLower);
        const j1 = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 12), brassMat);
        const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.55, 10), steelMat);
        arm1.position.y = 0.275;
        lampLower.add(j1, arm1);

        lampUpper = new THREE.Group();
        lampUpper.position.y = 0.55;
        lampLower.add(lampUpper);
        const j2 = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 12), brassMat);
        const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 10), steelMat);
        arm2.position.y = 0.26;
        lampUpper.add(j2, arm2);

        lampHead = new THREE.Group();
        lampHead.position.y = 0.52;
        lampUpper.add(lampHead);
        const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.14, 0.16, 24), redMat);
        shade.position.y = -0.08;
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe4b5 }));
        bulb.position.y = -0.14;
        lampSpot = new THREE.SpotLight(0xffe0b2, 1.8, 4.0, Math.PI * 0.28, 0.5, 1.2);
        lampSpot.position.set(0, -0.08, 0);
        lampSpot.target.position.set(0, -1.0, 0);
        lampHead.add(shade, bulb, lampSpot, lampSpot.target);

        threeApp.scene.add(lampGroup);
        lampIkProxy = new THREE.Group();
        threeApp.scene.add(lampIkProxy);

        poseLamp();
        if (trackBlock) aimLampAtBlock();

        threeApp.onUpdateCallback = () => {
          if (manip) manip.update(0.016);
        };

        selectTarget('block');
        updateTelemetry();
      };

      boot();

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (threeApp) threeApp.isPaused = !entry.isIntersecting;
        });
      }, { threshold: 0.1 });
      io.observe(wrap);

      const observer = new MutationObserver(() => {
        if (!document.body.contains(wrap)) {
          io.disconnect();
          if (manip) try { manip.dispose(); } catch (e) {}
          if (threeApp) try { threeApp.destroy(); } catch (e) {}
          observer.disconnect();
        }
      });
      observer.observe(wrap.parentNode || document.body, { childList: true });
    }
}

globalThis.CadAccuDrawManipulatorLab = CadAccuDrawManipulatorLab;
if (typeof module !== 'undefined' && module.exports) module.exports = CadAccuDrawManipulatorLab;
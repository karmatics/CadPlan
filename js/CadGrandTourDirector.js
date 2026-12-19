class CadGrandTourDirector {
  static _instance = null;

  static getInstance() {
    if (!this._instance) {
      this._instance = new CadGrandTourDirector();
    }
    return this._instance;
  }

  static start(options = {}) {
    return this.getInstance().start(options);
  }

  static stop() {
    return this.getInstance().stop();
  }

  static getLastLog() {
    return this.getInstance().lastLog || [];
  }

  static mountLaunchButtons(cadPlanInstance) {
      const navBar = cadPlanInstance?.reader?.navBar || document.querySelector('.dr-nav-bar');
      if (navBar && !document.getElementById('dr-btn-grand-tour')) {
        const rightGroup = navBar.lastElementChild || navBar;
        const btn = makeElement('button', {
          id: 'dr-btn-grand-tour',
          className: 'dr-nav-btn',
          title: 'Step through the chapters, 3D views, and magazine pages in this workspace',
          style: {
            padding: '4px 10px',
            fontSize: '0.74rem',
            fontWeight: '600',
            borderRadius: '14px',
            color: '#cbd5e1',
            borderColor: '#334155',
            background: 'rgba(255,255,255,0.03)',
            cursor: 'pointer'
          },
          onclick: () => CadGrandTourDirector.getInstance().toggle()
        }, '▶ Quick Tour');
        rightGroup.insertBefore(btn, rightGroup.firstChild);
      }

      const spContainer = cadPlanInstance?.sidePanel?.contentContainer;
      if (spContainer && !document.getElementById('sp-btn-grand-tour')) {
        const spBtn = makeElement('button', {
          id: 'sp-btn-grand-tour',
          className: 'dr-nav-btn',
          style: {
            width: '100%',
            justifyContent: 'center',
            padding: '6px 10px',
            fontSize: '11px',
            fontWeight: '600',
            borderRadius: '6px',
            color: '#cbd5e1',
            borderColor: '#334155',
            background: 'rgba(255,255,255,0.03)',
            cursor: 'pointer'
          },
          onclick: () => CadGrandTourDirector.getInstance().toggle()
        }, '▶ Quick Walkthrough');
        spContainer.insertBefore(spBtn, spContainer.firstChild);
      }
    }
  constructor() {
    this.isRunning = false;
    this.isPaused = false;
    this.plasmaEnabled = true;
    this.speedMultiplier = 1.0; // 0.7 (relaxed) | 1.0 (normal) | 1.5 (brisk)
    this.currentSceneIdx = 0;
    this.runToken = 0;
    this.hudEl = null;
    this.highlightedEl = null;
    this.lastLog = [];
    this._activeCleanups = [];
    this._escHandler = (e) => {
      if (e.key === 'Escape' && this.isRunning) {
        this.stop();
      }
    };
  }

  _createPlasmaSystem(scene, THREE) {
      if (!scene || !THREE) return null;

      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uPulse;
        uniform vec3 uColor;

        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;

          float ang = atan(p.y, p.x);
          float w1 = sin(r * 10.5 - uTime * 4.2 + sin(ang * 3.0 + uTime * 1.8) * 1.3);
          float w2 = cos(r * 6.5 - uTime * 2.9 - cos(ang * 5.0 - uTime * 1.4) * 1.0);
          float plasma = 0.5 + 0.25 * w1 + 0.25 * w2;

          float ringRadius = 0.16 + (1.0 - uPulse) * 0.68;
          float ring = exp(-pow((r - ringRadius) * 6.0, 2.0));
          float radialFade = exp(-r * r * 5.4) * (1.0 - smoothstep(0.72, 1.0, r));

          float alpha = (ring * 0.55 + plasma * 0.26) * radialFade * uPulse * 0.34;
          vec3 shiftCol = mix(uColor, vec3(0.55, 0.32, 1.0), 0.32 * sin(ang * 2.0 + uTime * 1.8) + 0.35);

          gl_FragColor = vec4(shiftCol * alpha, alpha);
        }
      `;

      const createRipple = () => {
        const geo = new THREE.PlaneGeometry(1.45, 1.45);
        const mat = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uPulse: { value: 0 },
            uColor: { value: new THREE.Color(0x00f2fe) }
          },
          vertexShader,
          fragmentShader,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.x = -Math.PI / 2;
        mesh.visible = false;
        mesh.userData.isPickable = false;
        mesh.userData.isCompassPart = true;
        scene.add(mesh);
        return { mesh, geo, mat, pulse: 0 };
      };

      const ripples = [createRipple(), createRipple()];
      let rippleIdx = 0;

      // Subtle fading laser-plasma wisp trail for active strokes (zero spheres/balls)
      const TRAIL_LEN = 22;
      const trailPts = [];
      const trailPositions = new Float32Array(TRAIL_LEN * 3);
      const trailColors = new Float32Array(TRAIL_LEN * 3);
      const trailGeo = new THREE.BufferGeometry();
      trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
      trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
      trailGeo.setDrawRange(0, 0);

      const trailMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const trailLine = new THREE.Line(trailGeo, trailMat);
      trailLine.frustumCulled = false;
      trailLine.visible = false;
      trailLine.userData.isPickable = false;
      trailLine.userData.isCompassPart = true;
      scene.add(trailLine);

      // Tiny soft pinpoint flare at active stroke tip (no sphere geometry)
      const spriteCanvas = document.createElement('canvas');
      spriteCanvas.width = 64;
      spriteCanvas.height = 64;
      const gctx = spriteCanvas.getContext('2d');
      const grad = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.9)');
      grad.addColorStop(0.25, 'rgba(0, 242, 254, 0.45)');
      grad.addColorStop(0.65, 'rgba(130, 87, 229, 0.12)');
      grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 64, 64);
      const tipTex = new THREE.CanvasTexture(spriteCanvas);

      const tipPos = new Float32Array(3);
      const tipGeo = new THREE.BufferGeometry();
      tipGeo.setAttribute('position', new THREE.BufferAttribute(tipPos, 3));
      const tipMat = new THREE.PointsMaterial({
        size: 0.11,
        map: tipTex,
        color: new THREE.Color(0x00f2fe),
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const tipPoint = new THREE.Points(tipGeo, tipMat);
      tipPoint.frustumCulled = false;
      tipPoint.visible = false;
      tipPoint.userData.isPickable = false;
      tipPoint.userData.isCompassPart = true;
      scene.add(tipPoint);

      let trailFade = 0;
      let trailColor = new THREE.Color(0x00f2fe);
      let disposed = false;
      let rafId = null;
      let lastT = performance.now();

      const syncTrail = () => {
        const n = trailPts.length;
        if (n < 2 || trailFade <= 0.01) {
          trailLine.visible = false;
          return;
        }
        trailLine.visible = this.plasmaEnabled;
        for (let i = 0; i < n; i++) {
          const pt = trailPts[i];
          trailPositions[i * 3] = pt[0];
          trailPositions[i * 3 + 1] = pt[1];
          trailPositions[i * 3 + 2] = pt[2];

          const t = i / (n - 1);
          const fade = t * t * trailFade;
          trailColors[i * 3] = trailColor.r * fade;
          trailColors[i * 3 + 1] = trailColor.g * fade;
          trailColors[i * 3 + 2] = trailColor.b * fade;
        }
        trailGeo.setDrawRange(0, n);
        trailGeo.attributes.position.needsUpdate = true;
        trailGeo.attributes.color.needsUpdate = true;
      };

      const emitBurst = (worldPt, _count = 24, _spread = 0.04, colorHex = 0x00f2fe) => {
        if (disposed || !this.plasmaEnabled || !worldPt) return;
        const px = Array.isArray(worldPt) ? worldPt[0] : worldPt.x;
        const py = Array.isArray(worldPt) ? worldPt[1] : worldPt.y;
        const pz = Array.isArray(worldPt) ? worldPt[2] : worldPt.z;

        const r = ripples[rippleIdx % ripples.length];
        rippleIdx++;
        r.mesh.position.set(px, py + 0.004, pz);
        r.mat.uniforms.uColor.value.setHex(colorHex !== null ? colorHex : 0x00f2fe);
        r.pulse = 1.0;
        r.mesh.visible = true;
      };

      const setComet = (worldPt, visible = true, colorHex = 0x00f2fe) => {
        if (disposed) return;
        if (!visible || !this.plasmaEnabled) {
          tipPoint.visible = false;
          return;
        }
        if (worldPt) {
          const px = Array.isArray(worldPt) ? worldPt[0] : worldPt.x;
          const py = Array.isArray(worldPt) ? worldPt[1] : worldPt.y;
          const pz = Array.isArray(worldPt) ? worldPt[2] : worldPt.z;

          tipPos[0] = px;
          tipPos[1] = py;
          tipPos[2] = pz;
          tipGeo.attributes.position.needsUpdate = true;
          tipMat.color.setHex(colorHex);
          tipPoint.visible = true;

          trailColor.setHex(colorHex);
          trailFade = 1.0;
          const last = trailPts[trailPts.length - 1];
          if (!last || Math.hypot(px - last[0], py - last[1], pz - last[2]) > 0.015) {
            trailPts.push([px, py, pz]);
            if (trailPts.length > TRAIL_LEN) trailPts.shift();
          }
          syncTrail();
        }
      };

      const tick = (now) => {
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0.004, (now - lastT) / 1000));
        lastT = now;
        const tSec = now * 0.001;

        for (const r of ripples) {
          if (!this.plasmaEnabled) {
            r.mesh.visible = false;
            r.pulse = 0;
          } else if (r.pulse > 0.005) {
            r.pulse = Math.max(0, r.pulse - dt * 1.25);
            r.mat.uniforms.uTime.value = tSec;
            r.mat.uniforms.uPulse.value = r.pulse;
            r.mesh.visible = r.pulse > 0.01;
          } else {
            r.mesh.visible = false;
          }
        }

        if (!tipPoint.visible && trailFade > 0.005) {
          trailFade = Math.max(0, trailFade - dt * 2.4);
          syncTrail();
          if (trailFade <= 0.01) trailPts.length = 0;
        }

        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      const dispose = () => {
        if (disposed) return;
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        for (const r of ripples) {
          if (r.mesh.parent) r.mesh.parent.remove(r.mesh);
          r.geo.dispose();
          r.mat.dispose();
        }
        if (trailLine.parent) trailLine.parent.remove(trailLine);
        trailGeo.dispose();
        trailMat.dispose();
        if (tipPoint.parent) tipPoint.parent.remove(tipPoint);
        tipGeo.dispose();
        tipMat.dispose();
        tipTex.dispose();
      };

      this._activeCleanups.push(dispose);
      return { emitBurst, setComet, dispose };
    }
  /**
   * Smoothly animates a rubber-band stroke in an accuCad scene with real AccuDraw index indicator
   * & plasma trail, then commits real geometry and glides AccuDraw's floating origin to the endpoint!
   */
  async _animateAccuDrawStroke(bc, THREE, plasma, ctx, opts) {
    const {
      from,
      to,
      indexAxis = 'x',
      color = '#00f2fe',
      colorHex = 0x00f2fe,
      durationMs = 1100,
      commitKind = 'line',
      rectPlaneMatrix = null,
      filletRadius = 0,
      moveOriginAfter = true,
      label = null
    } = opts;

    const scene = bc?.view?.scene;
    const ad = bc?.accuDraw;
    if (!scene || !THREE) return;

    if (label) this._setSubStatus(label);

    const previewGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...from),
      new THREE.Vector3(...from)
    ]);
    const previewMat = new THREE.LineBasicMaterial({ color: colorHex, linewidth: 2 });
    const previewLine = new THREE.Line(previewGeo, previewMat);
    previewLine.userData.isPickable = false;
    scene.add(previewLine);

    if (ad && indexAxis) {
      ad.setAxisAnimation?.(indexAxis, true);
    }

    const steps = 22;
    const stepDelay = Math.max(20, Math.round(durationMs / steps));
    for (let i = 1; i <= steps; i++) {
      if (!ctx.isAlive()) break;
      const frac = i / steps;
      const ease = 0.5 - 0.5 * Math.cos(frac * Math.PI);
      const cur = [
        from[0] + (to[0] - from[0]) * ease,
        from[1] + (to[1] - from[1]) * ease,
        from[2] + (to[2] - from[2]) * ease
      ];

      previewGeo.setFromPoints([new THREE.Vector3(...from), new THREE.Vector3(...cur)]);
      if (ad?.updateIndexIndicator && indexAxis) {
        try { ad.updateIndexIndicator(from, cur, indexAxis); } catch (e) {}
      }
      plasma?.setComet(cur, true, colorHex);
      await ctx.wait(stepDelay);
    }

    if (previewLine.parent) previewLine.parent.remove(previewLine);
    previewGeo.dispose();
    previewMat.dispose();
    if (ad && indexAxis) {
      ad.setAxisAnimation?.(indexAxis, false);
      if (ad.indexIndicator) ad.indexIndicator.visible = false;
    }
    plasma?.setComet(to, false);

    if (!ctx.isAlive()) return;

    // Commit genuine accuCad geometry element
    try {
      if (commitKind === 'rectangle' && typeof RectangleElement !== 'undefined') {
        const rm = rectPlaneMatrix || bc.rotationMatrix;
        const rectEl = new RectangleElement(from.slice(), to.slice(), rm);
        rectEl.color = color;
        rectEl.lineWidth = 3;
        bc.cadElements.push(rectEl);
        ElementOperations.rebuildPermanentVisual(bc, rectEl);
      } else if (commitKind === 'capsule' && typeof CapsuleElement !== 'undefined') {
        const cap = new CapsuleElement(from.slice(), to.slice());
        cap.radius = 0.14;
        cap.color = color;
        bc.cadElements.push(cap);
        ElementOperations.rebuildPermanentVisual(bc, cap);
      } else if (typeof PathElement !== 'undefined') {
        const pEl = new PathElement([from.slice(), to.slice()]);
        pEl.color = color;
        pEl.lineWidth = 3;
        if (filletRadius > 0 && pEl.vertices) {
          pEl.vertices.forEach(v => { v.radius = filletRadius; });
        }
        bc.cadElements.push(pEl);
        ElementOperations.rebuildPermanentVisual(bc, pEl);
      }
    } catch (e) {}

    plasma?.emitBurst(to, 32, 0.048, colorHex);

    if (moveOriginAfter && bc.setOrigin) {
      bc.setOrigin(to.slice());
      if (ad?.setCenterAnimated) {
        ad.setCenterAnimated(to.slice(), 0.35);
      }
    }
  }

  getScenes() {
    return [
      {
        id: 'compass_3d_hero',
        pageId: 'philosophy',
        blockId: 'comp_isolated_compass_3d',
        title: '1. The 3D AccuDraw Compass: Planes, Squircle Morph & Custom Skins',
        caption: 'Meet AccuDraw: a floating 3D coordinate compass that flips instantly between Top (T), Front (F), Side (S), and View (V) planes, morphs smoothly between Square (X/Y) and Polar Circle (Distance/Angle), and supports pluggable 3D skins.',
        action: async (el, ctx) => {
          const actions = [];
          const inst = ctx.findAccuCadInstance('Isolated Compass View');
          const bc = inst?.app?.baseController;
          const ad = bc?.accuDraw;
          const grp = ad?.group || ad?.getObject3D?.();
          if (grp) grp.visible = true;

          const THREE = inst?.app?.THREE;
          const scene = inst?.app?.threeDView?.scene;
          const cam = inst?.app?.threeDView?.camera;
          const plasma = this._createPlasmaSystem(scene, THREE);

          if (bc && ad) {
            this._setSubStatus('Top Plane [T] • Rectangular Mode (Square)');
            bc.setDrawingPlane('top');
            ad.setSquircleAnimated(0.04, 0.45);
            plasma?.emitBurst([0, 0, 0], 34, 0.045, 0x00f2fe);
            actions.push('plane:top(square)');
            await ctx.wait(1700);

            this._setSubStatus('Front Plane [F] • Polar Mode (Morphing to Circle)');
            bc.setDrawingPlane('front');
            ad.setSquircleAnimated(1.0, 0.5);
            plasma?.emitBurst([0, 0, 0], 34, 0.048, 0x10b981);
            actions.push('plane:front(circle)');
            await ctx.wait(1800);

            this._setSubStatus('Side Plane [S] • Squircle Mixed Mode (t = 0.5)');
            bc.setDrawingPlane('side');
            ad.setSquircleAnimated(0.5, 0.45);
            plasma?.emitBurst([0, 0, 0], 34, 0.048, 0xfbbf24);
            actions.push('plane:side(squircle)');
            await ctx.wait(1700);

            this._setSubStatus('Pluggable HUD Decorator: Steampunk Brass Flywheels (Orbiting Camera)');
            const steampunkBtn = el.querySelector('#btn-skin-steampunk');
            if (steampunkBtn) { steampunkBtn.click(); actions.push('skin:steampunk'); }
            plasma?.emitBurst([0, 0, 0], 42, 0.055, 0xd4af37);
            if (cam) {
              for (let i = 0; i < 24; i++) {
                if (!ctx.isAlive()) return { actions };
                const ang = 0.35 + i * 0.095;
                cam.position.set(Math.sin(ang) * 2.55, 1.4 + Math.sin(i * 0.2) * 0.25, Math.cos(ang) * 2.55);
                cam.lookAt(0, 0, 0);
                if (i % 6 === 0) plasma?.emitBurst([0, 0, 0], 10, 0.03, 0xd4af37);
                await ctx.wait(75);
              }
            } else {
              await ctx.wait(1600);
            }

            this._setSubStatus('Pluggable HUD Decorator: Art Nouveau Golden Vines');
            const nouveauBtn = el.querySelector('#btn-skin-artnouveau');
            if (nouveauBtn) { nouveauBtn.click(); actions.push('skin:artnouveau'); }
            plasma?.emitBurst([0, 0, 0], 36, 0.05, 0x10b981);
            await ctx.wait(1700);

            this._setSubStatus('Pluggable HUD Decorator: Cyber Neon Bloom');
            const cyberBtn = el.querySelector('#btn-skin-cyberpunk');
            if (cyberBtn) { cyberBtn.click(); actions.push('skin:cyberpunk'); }
            plasma?.emitBurst([0, 0, 0], 40, 0.055, 0xff007f);
            await ctx.wait(1600);

            this._setSubStatus('Back to Clean AccuDraw Core [Top Plane]');
            const defBtn = el.querySelector('#btn-skin-default');
            if (defBtn) { defBtn.click(); actions.push('skin:default'); }
            bc.setDrawingPlane('top');
            ad.setSquircleAnimated(0.5, 0.35);
            await ctx.wait(900);
          }
          plasma?.dispose();
          return { actions, adGroupVisible: grp?.visible ?? null };
        }
      },
      {
        id: 'squircle_anatomy',
        pageId: 'philosophy',
        blockId: 'comp_compass_anatomy',
        title: '2. Deconstructed 8-Arc Squircle Geometry',
        caption: 'Under the hood of the morphing compass: 4 edge arcs + 4 corner fillets with sliding radial centers and continuous G1 tangency dots.',
        action: async (el, ctx) => {
          const actions = [];
          this._setSubStatus('Running 8-Arc Superellipse Morph Loop');
          const morphBtn = [...el.querySelectorAll('button')].find(b => /Morph Loop/i.test(b.textContent || ''));
          if (morphBtn) {
            morphBtn.click();
            actions.push('clicked:MorphLoop');
            await ctx.wait(5200);
            morphBtn.click();
          } else {
            await ctx.wait(2600);
          }
          return { actions };
        }
      },
      {
        id: 'live_accudraw_3d_drafting',
        pageId: 'demos',
        blockId: 'comp_cad_studio_demo',
        title: '3. Live 3D Drafting with AccuDraw: Indexing, Plane Flips & Multi-Command Build',
        caption: 'Watch AccuDraw actually draft a 3D mechanical assembly live—indexing along X/Y axes, gliding its floating origin to each corner, flipping Top → Front → Side planes mid-stroke, and switching commands (Rectangles, Rounded Paths, Pillars).',
        action: async (el, ctx) => {
          const actions = [];
          const inst = ctx.findAccuCadInstance('Instance 2: Production Studio');
          const bc = inst?.app?.baseController;
          const ad = bc?.accuDraw;
          const THREE = inst?.app?.THREE;
          const scene = inst?.app?.threeDView?.scene;
          const cam = inst?.app?.threeDView?.camera;

          if (!bc || !ad || !THREE || !scene) {
            await ctx.wait(2200);
            return { actions: ['studio-not-ready'] };
          }

          const grp = ad.group || ad.getObject3D?.();
          if (grp) grp.visible = true;
          const plasma = this._createPlasmaSystem(scene, THREE);

          // Position camera nicely on 3D isometric angle
          if (cam) {
            cam.position.set(3.6, 2.9, 4.4);
            cam.lookAt(0, 0.5, 0);
          }

          // Clear previous elements for a crisp live build
          if (Array.isArray(bc.cadElements) && bc.cadElements.length > 0) {
            bc.cadElements.forEach(elem => {
              if (elem.visual && elem.visual.parent) elem.visual.parent.remove(elem.visual);
            });
            bc.cadElements.length = 0;
          }

          // 1. TOP PLANE: Draw Base Plate Rectangle with X-axis indexing
          bc.setDrawingPlane('top');
          bc.setOrigin([-1.2, 0, -0.8]);
          ad.setCenterAnimated([-1.2, 0, -0.8], 0.25);
          ad.setSquircleAnimated(0.08, 0.3);
          plasma?.emitBurst([-1.2, 0, -0.8], 30, 0.04, 0x00f2fe);
          await ctx.wait(650);

          await this._animateAccuDrawStroke(bc, THREE, plasma, ctx, {
            from: [-1.2, 0, -0.8],
            to: [1.2, 0, 0.8],
            indexAxis: 'x',
            color: '#00f2fe',
            colorHex: 0x00f2fe,
            durationMs: 1400,
            commitKind: 'rectangle',
            moveOriginAfter: true,
            label: 'TOP Plane [T] • Rectangle Command • Indexing +X to build Base Plate'
          });
          actions.push('draw:top_base_plate');
          await ctx.wait(650);

          // 2. FRONT PLANE: Flip Compass 90° upright & build Emerald Vertical Wall
          this._setSubStatus('Flipping Compass to FRONT Plane [F] — Zero Modal Dialogs!');
          bc.setDrawingPlane('front');
          ad.setSquircleAnimated(0.12, 0.3);
          plasma?.emitBurst([1.2, 0, 0.8], 38, 0.05, 0x10b981);
          await ctx.wait(850);

          await this._animateAccuDrawStroke(bc, THREE, plasma, ctx, {
            from: [1.2, 0, 0.8],
            to: [-1.2, 1.35, 0.8],
            indexAxis: 'y',
            color: '#10b981',
            colorHex: 0x10b981,
            durationMs: 1450,
            commitKind: 'rectangle',
            moveOriginAfter: true,
            label: 'FRONT Plane [F] • Indexing +Y • Drawing Upright Emerald Frame'
          });
          actions.push('draw:front_wall');
          await ctx.wait(650);

          // 3. SIDE PLANE + POLAR MODE: Flip to Side & build Amber Diagonal Brace + Pillars
          this._setSubStatus('Flipping to SIDE Plane [S] + [Space] Polar Circle Mode');
          bc.setDrawingPlane('side');
          ad.setSquircleAnimated(1.0, 0.4);
          plasma?.emitBurst([-1.2, 1.35, 0.8], 38, 0.05, 0xfbbf24);
          await ctx.wait(850);

          await this._animateAccuDrawStroke(bc, THREE, plasma, ctx, {
            from: [-1.2, 1.35, 0.8],
            to: [-1.2, 0.0, -0.8],
            indexAxis: 'y',
            color: '#fbbf24',
            colorHex: 0xfbbf24,
            durationMs: 1350,
            commitKind: 'line',
            moveOriginAfter: true,
            label: 'SIDE Plane [S] • Polar Mode • Snapping Structural Diagonal Brace'
          });
          actions.push('draw:side_brace');
          await ctx.wait(500);

          // 4. Add Dual Structural Pillars via Capsule Command
          await this._animateAccuDrawStroke(bc, THREE, plasma, ctx, {
            from: [-1.2, 0, -0.8],
            to: [-1.2, 1.35, -0.8],
            indexAxis: 'y',
            color: '#c084fc',
            colorHex: 0xc084fc,
            durationMs: 950,
            commitKind: 'capsule',
            moveOriginAfter: true,
            label: 'Capsule Command • Raising Structural Column #1'
          });
          await this._animateAccuDrawStroke(bc, THREE, plasma, ctx, {
            from: [1.2, 0, -0.8],
            to: [1.2, 1.35, -0.8],
            indexAxis: 'y',
            color: '#c084fc',
            colorHex: 0xc084fc,
            durationMs: 950,
            commitKind: 'capsule',
            moveOriginAfter: true,
            label: 'Capsule Command • Raising Structural Column #2'
          });
          actions.push('draw:columns');

          // 5. Rounded Filleted Top Flange using PathElement + RoundingUtils3D
          bc.setDrawingPlane('top');
          ad.setCenterAnimated([0, 1.35, 0], 0.35);
          ad.setSquircleAnimated(0.5, 0.35);
          if (typeof PathElement !== 'undefined') {
            const topFlange = new PathElement([
              [-1.2, 1.35, -0.8],
              [1.2, 1.35, -0.8],
              [1.2, 1.35, 0.8],
              [-1.2, 1.35, 0.8]
            ]);
            topFlange.closed = true;
            topFlange.color = '#38bdf8';
            topFlange.lineWidth = 3;
            topFlange.vertices?.forEach(v => { v.radius = 0.28; });
            bc.cadElements.push(topFlange);
            ElementOperations.rebuildPermanentVisual(bc, topFlange);
            plasma?.emitBurst([0, 1.35, 0], 45, 0.06, 0x38bdf8);
            actions.push('draw:filleted_top_flange');
          }

          // 6. Cinematic 3D Camera Orbit + Cyber Bloom Flash!
          this._setSubStatus('True 3D Assembly Built Purely by AccuDraw — Orbiting with Cyber Bloom!');
          const cyberBtn = [...el.querySelectorAll('button')].find(b => /Cyber Bloom/i.test(b.textContent || ''));
          const pbrBtn = [...el.querySelectorAll('button')].find(b => /Studio PBR/i.test(b.textContent || ''));
          if (cyberBtn) { cyberBtn.click(); actions.push('style:cyber'); }

          if (cam) {
            for (let i = 0; i < 28; i++) {
              if (!ctx.isAlive()) break;
              const ang = 0.65 + i * 0.095;
              cam.position.set(Math.sin(ang) * 4.8, 2.75 + Math.sin(i * 0.18) * 0.45, Math.cos(ang) * 4.8);
              cam.lookAt(0, 0.65, 0);
              await ctx.wait(70);
            }
          }
          if (pbrBtn) { pbrBtn.click(); actions.push('style:studio'); }
          await ctx.wait(700);
          plasma?.dispose();

          return { actions, adGroupVisible: grp?.visible ?? null, elementCount: bc.cadElements.length };
        }
      },
      {
        id: 'tentative_snapping',
        pageId: 'accucad',
        blockId: 'comp_tentative_snapping_lab',
        title: '4. 50ms Chorded Tentative Snapping & 3-Axis Mini-Jack',
        caption: 'Active Plane Discipline: free mouse motion stays on your plane; a 50ms chord explicitly snaps to any 3D vertex with a 3-axis Mini-Jack and perpendicular drop-line under Z-Lock.',
        action: async (el, ctx) => {
          const actions = [];
          const inst = ctx.findAccuCadInstance('Snapping Lab');
          const bc = inst?.app?.baseController;
          const ad = bc?.accuDraw;
          const grp = ad?.group || ad?.getObject3D?.();
          if (grp) grp.visible = true;
          const plasma = this._createPlasmaSystem(inst?.app?.threeDView?.scene, inst?.app?.THREE);

          this._setSubStatus('Firing 50ms Two-Button Chord Snap onto 3D Bracket');
          const chordBtn = [...el.querySelectorAll('button')].find(b => /Chord Snap/i.test(b.textContent || ''));
          if (chordBtn) { chordBtn.click(); actions.push('clicked:ChordSnap'); }
          plasma?.emitBurst(bc?._tentativeOriginalPoint || [0, 0, 0], 32, 0.045, 0x00f2fe);
          await ctx.wait(1900);

          this._setSubStatus('Engaging Z-Lock — Perpendicular Model-Space Normal Drop');
          const zBtn = el.querySelector('#btn-toggle-zlock');
          if (zBtn) { zBtn.click(); actions.push('toggled:ZLock'); }
          await ctx.wait(1900);

          if (bc) {
            this._setSubStatus('Flipping Snapped Plane: Front [F] → Top [T]');
            bc.setDrawingPlane('front');
            plasma?.emitBurst(bc.origin || [0, 0, 0], 26, 0.04, 0x10b981);
            actions.push('plane:front');
            await ctx.wait(1400);
            bc.setDrawingPlane('top');
            actions.push('plane:top');
            await ctx.wait(1000);
          }
          plasma?.dispose();
          return { actions, adGroupVisible: grp?.visible ?? null };
        }
      },
      {
        id: 'nearest_ray_arc',
        pageId: 'accucad',
        blockId: 'comp_nearest_intersection_lab',
        title: '5. Nearest Snap ("N"): Quadratic Ray-Arc Intersection Solver',
        caption: 'Lock an angled ray and tap N: AccuDraw solves both quadratic intersection roots against circles or arcs and latches the Mini-Jack to the root nearest the cursor.',
        action: async (el, ctx) => {
          const actions = [];
          this._setSubStatus('Sweeping Locked Ray Angle — Solving Both Quadratic Roots Live');
          const slider = el.querySelector('input[type="range"]');
          if (slider) {
            for (const ang of [-30, -10, 12, 32, 48, 20]) {
              if (!ctx.isAlive()) return { actions };
              slider.value = String(ang);
              slider.dispatchEvent(new Event('input', { bubbles: true }));
              actions.push(`angle:${ang}`);
              await ctx.wait(800);
            }
          } else {
            await ctx.wait(2200);
          }
          return { actions };
        }
      },
      {
        id: 'single_stroke_keys',
        pageId: 'shortcuts',
        blockId: 'comp_kch_interactive_lab',
        title: '6. Single-Stroke Keyboard Engine (Zero Enter Keys)',
        caption: 'Your left hand stays on the home row: single letters fire instantly without Enter—turning 3D planes, locking axes, morphing rectangular/polar mode, and scaling compass size.',
        action: async (el, ctx) => {
          const actions = [];
          const inst = ctx.findAccuCadInstance('Key Command 3D Studio');
          const ad = inst?.app?.baseController?.accuDraw;
          const grp = ad?.group || ad?.getObject3D?.();
          if (grp) grp.visible = true;
          const plasma = this._createPlasmaSystem(inst?.app?.threeDView?.scene, inst?.app?.THREE);

          const clickKeyPill = (keyChar, note) => {
            this._setSubStatus(`Keystroke [${keyChar}] → ${note}`);
            const btn = [...el.querySelectorAll('button')].find(b => {
              const firstSpan = b.querySelector('span');
              return firstSpan && firstSpan.textContent.trim().toUpperCase() === keyChar.toUpperCase();
            });
            if (btn) {
              btn.click();
              actions.push(`key:${keyChar}`);
              plasma?.emitBurst(inst?.app?.baseController?.origin || [0, 0, 0], 20, 0.038);
            }
          };

          const seq = [
            ['T', 'Top Construction Plane'],
            ['F', 'Front Construction Plane'],
            ['S', 'Side Construction Plane'],
            ['Space', 'Toggle Rectangular ↔ Polar Circle'],
            ['L', 'Smart Lock (Clamp Subordinate Axis)'],
            ['9', 'Direct Digit Scale #9'],
            ['5', 'Direct Digit Scale #5'],
            ['T', 'Return to Top Plane']
          ];
          for (const [k, note] of seq) {
            if (!ctx.isAlive()) break;
            clickKeyPill(k, note);
            await ctx.wait(820);
          }
          plasma?.dispose();
          return { actions, adGroupVisible: grp?.visible ?? null };
        }
      },
      {
        id: 'on_curve_splines',
        pageId: 'curvedrawer',
        blockId: 'comp_curve_drawer_lab',
        title: '7. Handle-Free Curve Drawer (On-Curve G1 Relaxation)',
        caption: 'No off-curve Bézier tangent handles: click points directly on the curve and an 8-iteration relaxation solver fits smooth cubic splines automatically.',
        action: async (el, ctx) => {
          const actions = [];
          this._setSubStatus('Plotting 6 On-Curve Through-Points (Zero Tangent Handles)');
          const clearBtn = [...el.querySelectorAll('button')].find(b => /Clear/i.test(b.textContent || ''));
          if (clearBtn) clearBtn.click();

          const svg = el.querySelector('svg');
          if (svg) {
            const r = svg.getBoundingClientRect();
            const pts = [
              [0.10, 0.72],
              [0.26, 0.25],
              [0.44, 0.70],
              [0.62, 0.22],
              [0.78, 0.65],
              [0.90, 0.34]
            ];
            for (const [fx, fy] of pts) {
              if (!ctx.isAlive()) return { actions };
              svg.dispatchEvent(new PointerEvent('pointerdown', {
                bubbles: true,
                button: 0,
                clientX: r.left + r.width * fx,
                clientY: r.top + r.height * fy
              }));
              actions.push(`pt:${Math.round(fx * 100)},${Math.round(fy * 100)}`);
              await ctx.wait(760);
            }
          }
          await ctx.wait(1400);
          return { actions };
        }
      },
      {
        id: 'smartline_chaining',
        pageId: 'itwin',
        blockId: 'comp_svg_smartline_lab',
        title: '8. SmartLine: Lines, Tangent Arcs & Rounded Corners in One Gesture',
        caption: 'Rob Brown\'s 1994 SmartLine state machine: seamlessly chain straight lines, closest-point tangent circular arcs, and auto-rounded corner fillets with exact AutoCAD DXF bulge output.',
        action: async (el, ctx) => {
          const actions = [];
          this._setSubStatus('Running Live SmartLine Line → Tangent Arc → Rounded Fillet Routine');
          const showBtn = [...el.querySelectorAll('button')].find(b => /SmartLine Showcase/i.test(b.textContent || ''));
          if (showBtn) {
            showBtn.click();
            actions.push('clicked:SmartLineShowcase');
            await ctx.wait(7800);
          } else {
            await ctx.wait(2800);
          }
          return { actions };
        }
      },
      {
        id: 'manipulator_ik_live',
        pageId: 'manipulator',
        blockId: 'comp_accudraw_manipulator_lab',
        title: '9. AccuDrawManipulator: Desk-Grounded 3D Move, Dial, Resize & 2-Bone IK Lamp',
        caption: 'Spreading AccuDraw into freeform Three.js worlds: watch the Desk Calibration Block glide across the TOP plane, spin on the 3D Dial, and stretch base-grounded while the Red Luxo Lamp tracks it live with 2-Bone IK!',
        action: async (el, ctx) => {
          const actions = [];
          const labWrap = el.querySelector('div > div') || el;
          const api = labWrap?._manipLabApi || [...el.querySelectorAll('div')].find(d => d._manipLabApi)?._manipLabApi;

          if (api && api.isReady()) {
            const plasma = this._createPlasmaSystem(api.getScene(), api.getTHREE());
            api.reset();
            api.selectTarget('block');
            api.setMode('planeFlip');

            this._setSubStatus('TOP Plane Move • Red Luxo Lamp Tracking Calibration Block via 2-Bone IK!');
            plasma?.emitBurst([0.4, 0.15, 0.1], 24, 0.03, 0x00f2fe);
            await api.animateBlockTo(-0.05, 0.0, 0.45, 1300, ctx.isAlive);
            actions.push('move:front_left');
            plasma?.emitBurst([-0.05, 0.15, 0.45], 24, 0.03, 0x10b981);

            await api.animateBlockTo(0.75, 0.0, -0.35, 1400, ctx.isAlive);
            actions.push('move:back_right');
            plasma?.emitBurst([0.75, 0.15, -0.35], 24, 0.03, 0xfbbf24);

            this._setSubStatus('3D Protractor Dial [3] • Spinning Block Live');
            api.setMode('dial');
            await api.animateRotateBlock(Math.PI * 0.75, 1200, ctx.isAlive);
            actions.push('rotate:135deg');

            this._setSubStatus('Base-Grounded Scale [4] • Growing Upward Flush on Desk (y = 0)');
            api.setMode('scale');
            await api.animateScaleBlock(1.45, 1.55, 1.45, 1100, ctx.isAlive);
            plasma?.emitBurst([0.75, 0.25, -0.35], 30, 0.04, 0xc084fc);
            actions.push('scale:1.5x');
            await ctx.wait(700);

            await api.animateScaleBlock(1.0, 1.0, 1.0, 900, ctx.isAlive);
            await api.animateBlockTo(0.40, 0.0, 0.10, 1000, ctx.isAlive);
            api.setMode('planeFlip');
            actions.push('reset:home');
            plasma?.dispose();
          } else {
            await ctx.wait(2800);
          }
          return { actions };
        }
      },
      {
        id: 'magazine_archive',
        pageId: 'historical-archive',
        blockId: 'comp_accudraw_archive',
        title: '10. Original 1995–1996 MicroStation Manager Articles & "AccuDreamer" Profile',
        caption: 'The real published history from 30 years ago: Rob Brown\'s February 1995 PowerDraft Highlight (p.36) and Scott Williams\' December 1996 "AccuDreamer" profile (p.56).',
        action: async (el, ctx) => {
          const actions = [];
          this._setSubStatus('Viewing Rob Brown\'s February 1995 Feature Article (Page 36)');
          actions.push('viewed:Feb1995_p36');
          await ctx.wait(3400);

          const p56Btn = [...el.querySelectorAll('button')].find(b => /AccuDreamer/i.test(b.textContent || ''));
          if (p56Btn) {
            this._setSubStatus('Flipping to December 1996 Page 56 — "AccuDreamer" Profile');
            p56Btn.click();
            actions.push('switched:Dec1996_AccuDreamer_p56');
            await ctx.wait(3800);
          }
          return { actions };
        }
      },
      {
        id: 'skeptics_finale',
        pageId: 'llm-valuation',
        blockId: 'comp_llm_valuation_showcase',
        title: '11. For the Skeptics: Dec 18, 2026 Google Video & The "Anyone Else" Test',
        caption: 'And right back to the one question that settles it: watch Google say it live on December 18, 2026, then see if you can get an AI to say anything like this about anyone else.',
        action: async (_el, ctx) => {
          this._setSubStatus('Tour Complete — Pause or Click Any 3D Viewport Anytime to Try It Yourself!');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          await ctx.wait(2400);
          return { actions: ['landed:llm-valuation'] };
        }
      }
    ];
  }

  toggle() {
    if (this.isRunning) this.stop();
    else this.start();
  }

  _setSubStatus(text) {
    if (this.hudSubStatusEl) {
      this.hudSubStatusEl.textContent = text ? `▸ ${text}` : '';
    }
  }

  _cleanupSceneFX() {
    while (this._activeCleanups.length > 0) {
      const fn = this._activeCleanups.pop();
      try { fn(); } catch (e) {}
    }
  }

  async start(options = {}) {
    const scenes = this.getScenes();
    const startIdx = Math.max(0, Math.min(scenes.length - 1, options.startIndex || 0));
    const maxScenes = options.maxScenes ? Math.min(scenes.length, startIdx + options.maxScenes) : scenes.length;

    this.isRunning = true;
    this.isPaused = false;
    this.currentSceneIdx = startIdx;
    this.runToken++;
    this.lastLog = [];
    const myToken = this.runToken;
    const baseSpeedScale = options.speedScale || 1.0;

    window.addEventListener('keydown', this._escHandler);
    this._syncTriggerButtons();
    this._renderHud(scenes);

    const ctx = {
      isAlive: () => this.isRunning && this.runToken === myToken,
      wait: async (ms) => {
        const effScale = baseSpeedScale / (this.speedMultiplier || 1.0);
        const targetMs = Math.max(30, Math.round(ms * effScale));
        let elapsed = 0;
        let last = performance.now();
        while (elapsed < targetMs) {
          if (!ctx.isAlive()) return;
          if (this.isPaused) {
            await new Promise(r => setTimeout(r, 120));
            last = performance.now();
            continue;
          }
          await new Promise(r => setTimeout(r, Math.min(80, Math.max(16, targetMs - elapsed))));
          const now = performance.now();
          elapsed += (now - last);
          last = now;
        }
      },
      findAccuCadInstance: (namePart) => {
        if (typeof CadStudioDemoComponent === 'undefined' || !CadStudioDemoComponent._instances) return null;
        let found = null;
        CadStudioDemoComponent._instances.forEach(inst => {
          if (!found && inst.container?.isConnected && (!namePart || inst.name.includes(namePart))) {
            found = inst;
          }
        });
        return found;
      }
    };

    try {
      while (ctx.isAlive() && this.currentSceneIdx < maxScenes) {
        this._cleanupSceneFX();
        const idx = this.currentSceneIdx;
        const scene = scenes[idx];
        this._updateHud(scene, idx, scenes.length);
        this._setSubStatus('Loading live interactive viewport...');

        const logEntry = {
          sceneIndex: idx + 1,
          id: scene.id,
          pageId: scene.pageId,
          blockId: scene.blockId,
          ok: true,
          result: null,
          error: null
        };

        try {
          if (globalThis._cadPlanInstance?.selectChapter) {
            if (globalThis._cadPlanInstance.activePageId !== scene.pageId) {
              globalThis._cadPlanInstance.selectChapter(scene.pageId);
              await ctx.wait(1150);
            } else {
              await ctx.wait(300);
            }
          }
          if (!ctx.isAlive()) break;

          const targetEl = document.querySelector(`[data-block-id="${scene.blockId}"], #block-${scene.blockId}`) ||
                           document.getElementById(scene.blockId);

          if (targetEl) {
            this._highlightWidget(targetEl);
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            await ctx.wait(700);
            if (!ctx.isAlive()) break;

            // Clicking inside the active 3D canvas pauses cleanly so Rob can take over manually!
            const onCanvasTakeover = (ev) => {
              if (!this.isRunning || this.isPaused) return;
              if (ev.isTrusted && ev.target?.tagName === 'CANVAS') {
                this.setPaused(true);
                this._setSubStatus('🎮 Manual Takeover Active — Draw/Orbit freely, then hit ▶ Resume!');
              }
            };
            targetEl.addEventListener('pointerdown', onCanvasTakeover, { capture: true });
            this._activeCleanups.push(() => targetEl.removeEventListener('pointerdown', onCanvasTakeover, { capture: true }));

            if (typeof scene.action === 'function') {
              logEntry.result = await scene.action(targetEl, ctx);
            }
          } else {
            logEntry.ok = false;
            logEntry.error = `Target block [${scene.blockId}] not found on page [${scene.pageId}]`;
            await ctx.wait(600);
          }
        } catch (err) {
          logEntry.ok = false;
          logEntry.error = String(err?.message || err);
        }

        this.lastLog.push(logEntry);
        if (!ctx.isAlive()) break;

        if (this.currentSceneIdx === idx) {
          this.currentSceneIdx++;
        }
      }
    } finally {
      if (this.runToken === myToken) {
        this._cleanupSceneFX();
        this._clearHighlight();
        this.isRunning = false;
        this.isPaused = false;
        window.removeEventListener('keydown', this._escHandler);
        this._syncTriggerButtons();
        if (options.autoCloseHud !== false) {
          setTimeout(() => {
            if (!this.isRunning && this.hudEl) {
              this.hudEl.remove();
              this.hudEl = null;
            }
          }, 2200);
        }
      }
    }

    return this.lastLog;
  }

  setPaused(val) {
    this.isPaused = Boolean(val);
    if (this.hudPauseBtn) {
      this.hudPauseBtn.textContent = this.isPaused ? '▶ Resume' : '⏸ Pause';
      this.hudPauseBtn.style.background = this.isPaused ? '#f59e0b' : '';
      this.hudPauseBtn.style.color = this.isPaused ? '#050811' : '';
    }
  }

  stop() {
    this.isRunning = false;
    this.isPaused = false;
    this.runToken++;
    window.removeEventListener('keydown', this._escHandler);
    this._cleanupSceneFX();
    this._clearHighlight();
    if (this.hudEl) {
      this.hudEl.remove();
      this.hudEl = null;
    }
    this._syncTriggerButtons();
  }

  jumpTo(delta) {
    const scenes = this.getScenes();
    const nextIdx = Math.max(0, Math.min(scenes.length - 1, this.currentSceneIdx + delta));
    this.stop();
    this.start({ startIndex: nextIdx });
  }

  _highlightWidget(el) {
    this._clearHighlight();
    this.highlightedEl = el;
    el.style.transition = 'box-shadow 0.35s ease';
    el.style.boxShadow = '0 0 0 2px #00f2fe, 0 0 32px rgba(0, 242, 254, 0.38)';
    el.style.borderRadius = '12px';
  }

  _clearHighlight() {
    if (this.highlightedEl) {
      this.highlightedEl.style.boxShadow = '';
      this.highlightedEl = null;
    }
  }

  _syncTriggerButtons() {
      const topBtn = document.getElementById('dr-btn-grand-tour');
      const spBtn = document.getElementById('sp-btn-grand-tour');
      if (topBtn) topBtn.textContent = this.isRunning ? '⏹ Stop Tour' : '▶ Quick Tour';
      if (spBtn) spBtn.textContent = this.isRunning ? '⏹ Stop Walkthrough' : '▶ Quick Walkthrough';
    }
  _renderHud(scenes) {
    if (this.hudEl) this.hudEl.remove();

    const speedBtns = new Map();
    const setSpeed = (mult) => {
      this.speedMultiplier = mult;
      speedBtns.forEach((b, k) => {
        b.style.background = k === mult ? '#0284c7' : 'rgba(255,255,255,0.05)';
        b.style.color = k === mult ? '#ffffff' : '#94a3b8';
      });
    };

    this.hudEl = makeElement('div', {
      id: 'cad-grand-tour-hud',
      'data-aardvark-ignore': 'true',
      style: {
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: '100001',
        width: 'min(820px, calc(100vw - 24px))',
        background: 'rgba(8, 13, 24, 0.96)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1.5px solid #00f2fe',
        borderRadius: '14px',
        padding: '12px 16px',
        boxShadow: '0 18px 50px rgba(0,0,0,0.88), 0 0 28px rgba(0, 242, 254, 0.32)',
        display: 'flex',
        flexDirection: 'column',
        gap: '7px',
        fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)',
        color: '#f8fafc'
      }
    }, [
      makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, [
          this.hudStepBadge = makeElement('span', {
            style: {
              fontFamily: 'monospace',
              fontSize: '10.5px',
              fontWeight: '800',
              background: 'rgba(0, 242, 254, 0.16)',
              color: '#00f2fe',
              border: '1px solid rgba(0, 242, 254, 0.4)',
              padding: '2px 8px',
              borderRadius: '10px'
            }
          }, `SCENE 1 / ${scenes.length}`),
          this.hudTitleEl = makeElement('strong', { style: { fontSize: '13.5px', color: '#f8fafc' } }, 'Starting Live Tour...')
        ]),
        makeElement('div', { style: { display: 'flex', gap: '5px', alignItems: 'center', flexWrap: 'wrap' } }, [
          ...[
            [0.7, '0.7x'],
            [1.0, '1x'],
            [1.5, '1.5x']
          ].map(([m, lbl]) => {
            const b = makeElement('button', {
              className: 'dr-nav-btn',
              style: {
                padding: '2px 7px',
                fontSize: '10px',
                background: m === this.speedMultiplier ? '#0284c7' : 'rgba(255,255,255,0.05)',
                color: m === this.speedMultiplier ? '#ffffff' : '#94a3b8'
              },
              onclick: () => setSpeed(m)
            }, lbl);
            speedBtns.set(m, b);
            return b;
          }),
          this.hudPlasmaBtn = makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '3px 8px', fontSize: '10.5px', color: '#c084fc', borderColor: '#c084fc66' },
            onclick: () => {
              this.plasmaEnabled = !this.plasmaEnabled;
              this.hudPlasmaBtn.textContent = this.plasmaEnabled ? '✨ Plasma: ON' : '✨ Plasma: OFF';
              this.hudPlasmaBtn.style.color = this.plasmaEnabled ? '#c084fc' : '#64748b';
            }
          }, '✨ Plasma: ON'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '3px 9px', fontSize: '11px' },
            onclick: () => this.jumpTo(-1)
          }, '◀ Prev'),
          this.hudPauseBtn = makeElement('button', {
            className: 'dr-nav-btn primary',
            style: { padding: '3px 10px', fontSize: '11px' },
            onclick: () => this.setPaused(!this.isPaused)
          }, '⏸ Pause'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '3px 9px', fontSize: '11px' },
            onclick: () => this.jumpTo(1)
          }, 'Next ▶'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '3px 9px', fontSize: '11px', color: '#f87171', borderColor: '#f8717155' },
            onclick: () => this.stop()
          }, '✕ Stop')
        ])
      ]),
      this.hudCaptionEl = makeElement('div', {
        style: { fontSize: '12px', color: '#cbd5e1', lineHeight: '1.45' }
      }, ''),
      this.hudSubStatusEl = makeElement('div', {
        style: { fontSize: '11px', fontFamily: 'monospace', color: '#34d399', fontWeight: '700' }
      }, '▸ Click any 3D canvas or hit Pause anytime to take over manually'),
      makeElement('div', { style: { width: '100%', height: '4px', background: '#1e293b', borderRadius: '3px', overflow: 'hidden' } }, [
        this.hudProgressFill = makeElement('div', {
          style: { width: '9%', height: '100%', background: 'linear-gradient(90deg, #10b981, #00f2fe, #c084fc)', transition: 'width 0.35s ease' }
        })
      ])
    ]);

    document.body.appendChild(this.hudEl);
  }

  _updateHud(scene, idx, total) {
    if (!this.hudEl) return;
    this.hudStepBadge.textContent = `SCENE ${idx + 1} / ${total}`;
    this.hudTitleEl.textContent = scene.title;
    this.hudCaptionEl.textContent = scene.caption;
    this.hudProgressFill.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
  }
}

globalThis.CadGrandTourDirector = CadGrandTourDirector;
if (typeof module !== 'undefined' && module.exports) module.exports = CadGrandTourDirector;

globalThis.CadGrandTourDirector = CadGrandTourDirector;
if (typeof module !== 'undefined' && module.exports) module.exports = CadGrandTourDirector;

globalThis.CadGrandTourDirector = CadGrandTourDirector;
if (typeof module !== 'undefined' && module.exports) module.exports = CadGrandTourDirector;
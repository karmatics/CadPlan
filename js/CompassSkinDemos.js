class CadSteampunkCompassComponent {

  static async render(container) {
      container.innerHTML = '';

      const wrap = makeElement('div', {
        style: {
          width: '100%',
          minHeight: '440px',
          background: 'var(--dr-surface)',
          borderRadius: '12px',
          border: '1.5px solid #d4af3744',
          overflow: 'hidden',
          boxShadow: 'var(--dr-shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }
      });

      const header = makeElement('div', {
        style: {
          padding: '10px 16px',
          background: 'var(--dr-surface-2)',
          borderBottom: '1px solid #d4af3744',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
          makeElement('span', { style: { fontSize: '15px' } }, '⚙️'),
          makeElement('strong', { style: { fontSize: '13px', color: 'var(--dr-amber)', fontFamily: 'monospace' } }, 'accuCad Steampunk Flywheel Decorator (Pluggable HUD)'),
          makeElement('span', { style: { fontSize: '10px', background: 'rgba(212, 175, 55, 0.15)', color: 'var(--dr-amber)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' } }, 'Kinetic Momentum')
        ]),
        makeElement('span', { style: { fontSize: '11px', color: 'var(--dr-text-subtle)', fontStyle: 'italic' } }, 'Orbit camera to impart rotational torque to the gears')
      ]);
      wrap.appendChild(header);

      const canvasMount = makeElement('div', {
        id: 'accucad-mount-steampunk-demo',
        style: { width: '100%', height: '390px', minHeight: '340px', position: 'relative', background: '#050811' }
      });
      wrap.appendChild(canvasMount);
      container.appendChild(wrap);

      let app = null;
      let instId = null;

      const isLoaded = await CadStudioDemoComponent.ensureAccuCadLoaded();
      if (isLoaded && globalThis.Main && wrap.isConnected) {
        app = new globalThis.Main();
        await app.run({
          container: canvasMount,
          showSidePanel: false,
          showCompassUi: false,
          initialTool: 'rectangle',
          enableControls: true,
          cameraPos: { x: 0.4, y: 1.4, z: 2.2 },
          target: [0, 0, 0],
          background: 0x050811,
          initialPlane: 'front'
        });

        instId = CadStudioDemoComponent.registerInstance(app, canvasMount, 'Steampunk Demo');

        const ad = app.baseController?.accuDraw;
        const adGrp = ad?.group || ad?.getObject3D?.();
        if (adGrp) adGrp.visible = true;
        if (ad && typeof CompassSkinAddons !== 'undefined') {
          CompassSkinAddons.attachDecorator(ad, 'steampunk');
        }

        let lastAngle = 0;
        const loader = app.app || app.threeLoader;
        if (loader) {
          const origUpdate = loader.onUpdateCallback;
          loader.onUpdateCallback = () => {
            if (origUpdate) origUpdate();
            if (app.threeDView?.camera && app.baseController?.accuDraw?.addFlywheelTorque) {
              const cam = app.threeDView.camera;
              const currentAngle = Math.atan2(cam.position.x, cam.position.z);
              let delta = currentAngle - lastAngle;
              if (delta > Math.PI) delta -= Math.PI * 2;
              if (delta < -Math.PI) delta += Math.PI * 2;

              if (Math.abs(delta) > 0.002) {
                app.baseController.accuDraw.addFlywheelTorque(delta * 2.2);
              }
              lastAngle = currentAngle;
            }

            if (app.baseController?.accuDraw?._decoratorAnimationTick) {
              app.baseController.accuDraw._decoratorAnimationTick(0.016);
            }
          };
        }
      }

      const observer = new MutationObserver(() => {
        if (!document.body.contains(wrap)) {
          if (instId) CadStudioDemoComponent.unregisterInstance(instId);
          if (app && typeof app.destroy === 'function') app.destroy();
          observer.disconnect();
        }
      });
      observer.observe(wrap.parentNode || document.body, { childList: true });
    }
}

class CadArtNouveauCompassComponent {

  static async render(container) {
      container.innerHTML = '';

      const wrap = makeElement('div', {
        style: {
          width: '100%',
          minHeight: '440px',
          background: 'var(--dr-surface)',
          borderRadius: '12px',
          border: '1.5px solid #10b98144',
          overflow: 'hidden',
          boxShadow: 'var(--dr-shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }
      });

      const header = makeElement('div', {
        style: {
          padding: '10px 16px',
          background: 'var(--dr-surface-2)',
          borderBottom: '1px solid #10b98144',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
          makeElement('span', { style: { fontSize: '15px' } }, '🌿'),
          makeElement('strong', { style: { fontSize: '13px', color: 'var(--dr-emerald)', fontFamily: 'monospace' } }, 'accuCad Art Nouveau Botanical Decorator'),
          makeElement('span', { style: { fontSize: '10px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--dr-emerald)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' } }, 'Curved Organic Tendrils')
        ]),
        makeElement('span', { style: { fontSize: '11px', color: 'var(--dr-text-subtle)', fontStyle: 'italic' } }, 'Golden vines & jade nodes demonstrating aesthetic decoupling')
      ]);
      wrap.appendChild(header);

      const canvasMount = makeElement('div', {
        id: 'accucad-mount-artnouveau-demo',
        style: { width: '100%', height: '390px', minHeight: '340px', position: 'relative', background: '#050811' }
      });
      wrap.appendChild(canvasMount);
      container.appendChild(wrap);

      let app = null;
      let instId = null;

      const isLoaded = await CadStudioDemoComponent.ensureAccuCadLoaded();
      if (isLoaded && globalThis.Main && wrap.isConnected) {
        app = new globalThis.Main();
        await app.run({
          container: canvasMount,
          showSidePanel: false,
          showCompassUi: false,
          initialTool: 'rectangle',
          enableControls: true,
          cameraPos: { x: 0.4, y: 1.4, z: 2.2 },
          target: [0, 0, 0],
          background: 0x050811,
          initialPlane: 'front'
        });

        instId = CadStudioDemoComponent.registerInstance(app, canvasMount, 'Art Nouveau Demo');

        const ad = app.baseController?.accuDraw;
        const adGrp = ad?.group || ad?.getObject3D?.();
        if (adGrp) adGrp.visible = true;
        if (ad && typeof CompassSkinAddons !== 'undefined') {
          CompassSkinAddons.attachDecorator(ad, 'artnouveau');
        }

        const loader = app.app || app.threeLoader;
        if (loader) {
          const origUpdate = loader.onUpdateCallback;
          loader.onUpdateCallback = () => {
            if (origUpdate) origUpdate();
            if (app.baseController?.accuDraw?._decoratorAnimationTick) {
              app.baseController.accuDraw._decoratorAnimationTick(0.016);
            }
          };
        }
      }

      const observer = new MutationObserver(() => {
        if (!document.body.contains(wrap)) {
          if (instId) CadStudioDemoComponent.unregisterInstance(instId);
          if (app && typeof app.destroy === 'function') app.destroy();
          observer.disconnect();
        }
      });
      observer.observe(wrap.parentNode || document.body, { childList: true });
    }
}

globalThis.CadSteampunkCompassComponent = CadSteampunkCompassComponent;
globalThis.CadArtNouveauCompassComponent = CadArtNouveauCompassComponent;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CadSteampunkCompassComponent, CadArtNouveauCompassComponent };
}
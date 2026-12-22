class Cad3DSmartLineLab {
  /**
   * Live 3D SmartLine & iTwin ThreeAxes Laboratory for Chapter 11.
   * Full 3D perspective continuous chaining:
   * - Rounded corner fillets with analytic 3D bisectors
   * - Tangent circular arc swings with closest-point heuristic
   * - Live DXF bulge factor [tan(θ/4)] telemetry stream
   */
  static async render(container) {
    container.innerHTML = '';

    const wrap = makeElement('div', {
      style: {
        width: '100%',
        minHeight: '620px',
        background: 'var(--dr-surface)',
        borderRadius: '12px',
        border: '1.5px solid var(--dr-border)',
        overflow: 'hidden',
        boxShadow: 'var(--dr-shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }
    });

    const toolbar = makeElement('div', {
      style: {
        padding: '10px 16px',
        background: 'var(--dr-surface-2)',
        borderBottom: '1px solid var(--dr-border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
        zIndex: 10
      }
    }, [
      makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
        makeElement('span', { style: { fontSize: '15px' } }, '📐'),
        makeElement('strong', { style: { fontSize: '13px', color: 'var(--dr-accent)', fontFamily: 'monospace' } }, 'accuCad 3D SmartLine & iTwin ThreeAxes Studio'),
        makeElement('span', { style: { fontSize: '10px', background: 'var(--dr-emerald)', color: '#000', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' } }, 'Continuous Chaining')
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
          style: { padding: '3px 10px', fontSize: '10px', fontWeight: 'bold' },
          onclick: () => exportDxf()
        }, '📤 DXF Bulges')
      ])
    ]);
    wrap.appendChild(toolbar);

    const stageGrid = makeElement('div', {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(320px, 1.4fr) minmax(280px, 1fr)',
        flex: 1,
        minHeight: '520px',
        background: 'var(--dr-border)',
        gap: '1px'
      }
    });

    const canvasMount = makeElement('div', {
      id: 'accucad-mount-3d-smartline-lab',
      style: { width: '100%', height: '100%', minHeight: '520px', position: 'relative', background: '#050811' }
    });
    stageGrid.appendChild(canvasMount);

    // Right Column: Live Telemetry & DXF Bulge Stream
    const telemetryCol = makeElement('div', {
      style: {
        background: 'var(--dr-surface)',
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        fontFamily: 'monospace',
        fontSize: '11px',
        color: 'var(--dr-text)'
      }
    });

    let activePlaneLabel, segmentCountLabel, lastBulgeLabel;
    const infoCard = makeElement('div', {
      style: {
        background: 'var(--dr-surface)', border: '1px solid var(--dr-border)', borderRadius: '8px', padding: '10px',
        display: 'flex', flexDirection: 'column', gap: '6px'
      }
    }, [
      makeElement('strong', { style: { color: 'var(--dr-accent)' } }, 'iTwin ThreeAxes & SmartLine State:'),
      activePlaneLabel = makeElement('div', { style: { color: 'var(--dr-accent)' } }, 'Active Plane: TOP [Z = (0, 1, 0)]'),
      segmentCountLabel = makeElement('div', {}, 'Segments: 0 (Click points to chain)'),
      lastBulgeLabel = makeElement('div', { style: { color: 'var(--dr-amber)' } }, 'Last Tangent Bulge tan(θ/4): 0.0000')
    ]);
    telemetryCol.appendChild(infoCard);

    telemetryCol.appendChild(makeElement('div', { style: { color: 'var(--dr-emerald)', fontWeight: 'bold' } }, 'Live DXF LWPOLYLINE Stream:'));
    const dxfTerminal = makeElement('pre', {
      style: {
        flex: 1, margin: 0, minHeight: '180px', maxHeight: '240px', background: '#050811',
        border: '1px solid var(--dr-border)', borderRadius: '6px', padding: '8px', color: 'var(--dr-code-text)',
        fontSize: '10.5px', overflowY: 'auto', lineHeight: '1.4'
      }
    }, '0\nSECTION\n2\nENTITIES\n0\nLWPOLYLINE\n...');
    telemetryCol.appendChild(dxfTerminal);
    stageGrid.appendChild(telemetryCol);

    wrap.appendChild(stageGrid);
    container.appendChild(wrap);

    let app = null;
    let instId = null;

    const isLoaded = await CadStudioDemoComponent.ensureAccuCadLoaded();
    if (isLoaded && globalThis.Main) {
      app = new globalThis.Main();
      await app.run({
        container: canvasMount,
        showSidePanel: false,
        showCompassUi: false,
        initialTool: 'path',
        cameraPos: { x: 3.5, y: 3.2, z: 4.8 },
        target: [0, 0, 0],
        background: 0x050811,
        initialPlane: 'top'
      });

      instId = CadStudioDemoComponent.registerInstance(app, canvasMount, '3D SmartLine Studio');

      canvasMount.addEventListener('pointerup', () => {
        setTimeout(updateTelemetry, 40);
      });
    }

    function updateTelemetry() {
      if (!app?.baseController) return;
      const bc = app.baseController;
      const elements = bc.cadElements.filter(e => !e.isTemporary);

      segmentCountLabel.textContent = `CAD Elements: ${elements.length} committed`;

      const rm = bc.rotationMatrix || [[1,0,0],[0,1,0],[0,0,1]];
      activePlaneLabel.textContent = `Active Plane Basis: Normal = [${rm[2].map(n => n.toFixed(2)).join(', ')}]`;

      let dxfText = "0\nSECTION\n2\nENTITIES\n";
      elements.forEach(el => {
        if (el.type === 'path' && el.vertices) {
          dxfText += `0\nLWPOLYLINE\n8\nSMARTLINE_3D\n90\n${el.vertices.length}\n70\n${el.closed ? 1 : 0}\n`;
          el.vertices.forEach(v => {
            dxfText += `10\n${v.point[0].toFixed(3)}\n20\n${v.point[1].toFixed(3)}\n`;
            if (v.bulge) {
              dxfText += `42\n${v.bulge.toFixed(4)}\n`;
              lastBulgeLabel.textContent = `Last Tangent Bulge tan(θ/4): ${v.bulge.toFixed(4)}`;
            }
          });
        }
      });
      dxfText += "0\nENDSEC\n0\nEOF";
      dxfTerminal.textContent = dxfText;
    }

    function exportDxf() {
      if (!app?.baseController) return;
      CadStorageManager.prototype.exportToDxf.call(
        { baseController: app.baseController },
        null,
        `SmartLine_3D_${Date.now()}.dxf`
      );
    }

    const observer = new MutationObserver(() => {
      if (!document.body.contains(wrap)) {
        if (instId && typeof CadStudioDemoComponent !== 'undefined') {
          CadStudioDemoComponent.unregisterInstance(instId);
        }
        if (app && typeof app.destroy === 'function') {
          app.destroy();
        }
        observer.disconnect();
      }
    });
    observer.observe(wrap.parentNode || document.body, { childList: true });
  }
}

globalThis.Cad3DSmartLineLab = Cad3DSmartLineLab;
if (typeof module !== 'undefined' && module.exports) module.exports = Cad3DSmartLineLab;
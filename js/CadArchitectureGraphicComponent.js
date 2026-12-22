class CadArchitectureGraphicComponent {

  static render(container) {
      container.innerHTML = '';

      const wrap = makeElement('div', {
        style: {
          background: 'var(--dr-surface)', border: '1.5px solid var(--dr-border)', borderRadius: '12px', overflow: 'hidden',
          boxShadow: 'var(--dr-shadow-md)', display: 'flex', flexDirection: 'column'
        }
      });

      const header = makeElement('div', {
        style: {
          padding: '10px 16px', background: 'var(--dr-surface-2)', borderBottom: '1px solid var(--dr-border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
          makeElement('span', { style: { fontSize: '15px' } }, '📐'),
          makeElement('strong', { style: { color: 'var(--dr-accent)', fontSize: '13px', fontFamily: 'monospace' } }, 'Interactive 4-Layer Headless Geometric Stack Studio'),
          makeElement('span', { style: { fontSize: '10px', background: 'var(--dr-emerald-soft)', color: 'var(--dr-emerald)', border: '1px solid var(--dr-emerald-border)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' } }, 'Zero WebGL Coupling')
        ]),
        makeElement('button', {
          className: 'dr-nav-btn primary',
          id: 'btn-pulse-pipeline-beam',
          style: { padding: '3px 10px', fontSize: '10px', fontWeight: '800' },
          onclick: () => firePipelineParticleBeam()
        }, '⚡ Fire Pipeline Particle Beam')
      ]);
      wrap.appendChild(header);

      const body = makeElement('div', {
        style: { display: 'grid', gridTemplateColumns: 'minmax(320px, 1.2fr) minmax(280px, 1fr)', gap: '1px', background: 'var(--dr-border)' }
      });

      const stackBox = makeElement('div', {
        style: { background: 'var(--dr-surface)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }
      });

      const layers = [
        {
          num: '4', name: 'UI & Ergonomics Shell', tech: 'Three.js / WebGL / SVG',
          role: 'Morphing squircle compass, glowing caret, and P2P mobile phone controller over WebRTC.',
          col: 'var(--dr-purple)', soft: 'var(--dr-purple-soft)', bd: 'var(--dr-purple-border)',
          code: `// Layer 4: UI & Ergonomics\nconst compass = new Squircle3D(view, { squircle: 0.5, size: 1.0 });\nconst p2pDeck = new TouchController(); // Two-handed glass scrub`
        },
        {
          num: '3', name: 'Render Adapter Pipeline', tech: 'wgpu / WebGL2 Line2',
          role: 'Screen-space thick anti-aliased wireframes, PBR clearcoats, and GPU vertex strip tessellation.',
          col: 'var(--dr-accent)', soft: 'var(--dr-accent-soft)', bd: 'var(--dr-accent-border)',
          code: `// Layer 3: Render Adapter\nconst line = new Line2(geom, new LineMaterial({ linewidth: 4 }));\n// Native Desktop: cadcraft-render wgpu triangle strip pass`
        },
        {
          num: '2', name: 'Command & Tool Machines', tech: 'State Machines & AST',
          role: 'SmartLine continuous chaining (lines, tangent arcs, fillets), single-stroke keys without Enter, 50ms chording.',
          col: 'var(--dr-emerald)', soft: 'var(--dr-emerald-soft)', bd: 'var(--dr-emerald-border)',
          code: `// Layer 2: Tool State Machines\ncmd.step(&mut session, Input::Point(Vec2::new(u, v)));\n// Evaluates Closest-Point tangent arc sweeps & DXF bulges`
        },
        {
          num: '1', name: 'Pure Geometry & Constraints', tech: 'compassdraw-core (Rust no_std)',
          role: 'Headless direction cosines (ThreeAxes), ray-curve quadratic intersections, and relative vectors.',
          col: 'var(--dr-amber)', soft: 'var(--dr-amber-soft)', bd: 'var(--dr-amber-border)',
          code: `// Layer 1: Pure Headless Mathematics (no_std)\npub struct ThreeAxes { pub x: [f64; 3], pub y: [f64; 3], pub z: [f64; 3] }\n// Delta projection: lx = delta · X_axis; ly = delta · Y_axis`
        }
      ];

      let activeLayerIdx = 0;

      const renderLayerCards = () => {
        stackBox.innerHTML = '';
        layers.forEach((l, idx) => {
          const isCur = idx === activeLayerIdx;
          const card = makeElement('div', {
            id: `arch-layer-card-${l.num}`,
            style: {
              background: isCur ? l.soft : 'var(--dr-surface-2)',
              border: `1.5px solid ${isCur ? l.col : 'var(--dr-border)'}`,
              borderRadius: '8px', padding: '10px 14px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              gap: '8px', cursor: 'pointer', transition: 'all 0.15s ease'
            },
            onclick: () => { activeLayerIdx = idx; renderLayerCards(); updateDetail(); }
          }, [
            makeElement('div', {}, [
              makeElement('span', { style: { fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', color: l.col, marginRight: '8px' } }, `Layer ${l.num}`),
              makeElement('strong', { style: { fontSize: '12.5px', color: 'var(--dr-text-strong)', fontFamily: 'monospace' } }, l.name),
              makeElement('div', { style: { fontSize: '11px', color: 'var(--dr-text-subtle)', marginTop: '2px' } }, l.role)
            ]),
            makeElement('span', {
              style: { fontSize: '10px', background: l.soft, color: l.col, border: `1px solid ${l.bd}`, padding: '2px 8px', borderRadius: '12px', fontFamily: 'monospace', fontWeight: 'bold', flexShrink: '0' }
            }, l.tech)
          ]);
          stackBox.appendChild(card);
        });
      };

      renderLayerCards();
      body.appendChild(stackBox);

      const rightCol = makeElement('div', {
        style: { background: 'var(--dr-surface-2)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }
      });

      let detailTitle;
      rightCol.appendChild(makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, [
        detailTitle = makeElement('strong', { style: { color: layers[0].col, fontFamily: 'monospace', fontSize: '12px' } }, 'Layer 4: UI & Ergonomics Shell'),
        makeElement('span', { id: 'beam-status-pill', style: { color: 'var(--dr-emerald)', fontSize: '10px', fontFamily: 'monospace' } }, '● Pipeline Synced')
      ]));

      const detailDesc = makeElement('div', { id: 'arch-detail-desc', style: { fontSize: '11px', color: 'var(--dr-text)', lineHeight: '1.45' } }, layers[0].role);
      const codeInspector = makeElement('pre', {
        id: 'arch-code-inspector',
        style: {
          flex: 1, margin: 0, minHeight: '220px', background: 'var(--dr-code-bg)', border: `1px solid ${layers[0].bd}`,
          borderRadius: '6px', padding: '10px', color: 'var(--dr-code-text)', fontSize: '11px', fontFamily: 'monospace',
          lineHeight: '1.45', overflowX: 'auto'
        }
      }, layers[0].code);
      rightCol.append(detailDesc, codeInspector);
      body.appendChild(rightCol);
      wrap.appendChild(body);
      container.appendChild(wrap);

      function updateDetail() {
        const l = layers[activeLayerIdx];
        detailTitle.textContent = `Layer ${l.num}: ${l.name}`;
        detailTitle.style.color = l.col;
        detailDesc.textContent = l.role;
        codeInspector.textContent = l.code;
        codeInspector.style.borderColor = l.bd;
        if (typeof CompassSkinAddons !== 'undefined') CompassSkinAddons.playSnapPop(520 + activeLayerIdx * 120, 0.03);
      }

      function firePipelineParticleBeam() {
        let idx = 3;
        const beamPill = document.getElementById('beam-status-pill');
        const step = () => {
          if (idx < 0) {
            if (beamPill) { beamPill.textContent = '✓ Packet Dispatched to GPU & HUD!'; beamPill.style.color = 'var(--dr-accent)'; }
            if (typeof CompassSkinAddons !== 'undefined') CompassSkinAddons.playSnapPop(880, 0.06);
            return;
          }
          activeLayerIdx = idx;
          renderLayerCards();
          updateDetail();
          if (beamPill) { beamPill.textContent = `⚡ Processing in Layer ${layers[idx].num}...`; beamPill.style.color = layers[idx].col; }
          idx--;
          setTimeout(step, 450);
        };
        step();
      }
    }
}

globalThis.CadArchitectureGraphicComponent = CadArchitectureGraphicComponent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadArchitectureGraphicComponent;
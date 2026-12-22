class CadCoordinateConverterLab {

  static render(container) {
      container.innerHTML = '';

      const wrap = makeElement('div', {
        style: {
          background: 'var(--dr-surface)',
          border: '1.5px solid var(--dr-border)',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: 'var(--dr-shadow-md)',
          display: 'flex',
          flexDirection: 'column'
        }
      });

      const header = makeElement('div', {
        style: {
          padding: '10px 16px',
          background: 'var(--dr-surface-2)',
          borderBottom: '1px solid var(--dr-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }
      }, [
        makeElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [
          makeElement('span', { style: { fontSize: '15px' } }, '🔄'),
          makeElement('strong', { style: { fontSize: '13px', color: 'var(--dr-accent)', fontFamily: 'monospace' } }, 'Universal Coordinate & Arc Tangency Converter (Live Math Sandbox)'),
          makeElement('span', { style: { fontSize: '10px', background: '#0c627a', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' } }, '3D Vector ↔ SVG ↔ DXF Bulge')
        ]),
        makeElement('span', { style: { fontSize: '11px', color: 'var(--dr-emerald)', fontFamily: 'monospace' } }, 'Edit parameters or code live to test geometric translations')
      ]);
      wrap.appendChild(header);

      const stageGrid = makeElement('div', {
        style: {
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 1fr) minmax(340px, 1.15fr)',
          gap: '1px',
          background: 'var(--dr-border)'
        }
      });

      // Left Box: Interactive Visual Stage
      const visualBox = makeElement('div', {
        style: { background: 'var(--dr-surface)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }
      });

      const controlsRow = makeElement('div', {
        style: { display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', fontSize: '11px', color: 'var(--dr-text-subtle)', fontFamily: 'monospace' }
      }, [
        makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '4px' } }, [
          'Radius: ',
          makeElement('input', {
            id: 'conv-slider-r', type: 'range', min: '20', max: '140', value: '70',
            style: { width: '65px', accentColor: '#38bdf8' },
            oninput: (e) => { state.radius = parseFloat(e.target.value); update(); }
          })
        ]),
        makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '4px' } }, [
          'Sweep (θ): ',
          makeElement('input', {
            id: 'conv-slider-theta', type: 'range', min: '15', max: '315', value: '90',
            style: { width: '75px', accentColor: '#10b981' },
            oninput: (e) => { state.sweepDeg = parseFloat(e.target.value); update(); }
          })
        ]),
        makeElement('label', { style: { display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' } }, [
          makeElement('input', {
            id: 'conv-chk-cw', type: 'checkbox',
            style: { accentColor: '#f59e0b', cursor: 'pointer' },
            onchange: (e) => { state.clockwise = e.target.checked; update(); }
          }),
          'Clockwise'
        ])
      ]);
      visualBox.appendChild(controlsRow);

      const svgW = 380, svgH = 300;
      const svg = makeElement('svg:svg', {
        viewBox: `0 0 ${svgW} ${svgH}`, width: '100%', height: '300px',
        style: { display: 'block', background: '#050811', border: '1px solid var(--dr-border)', borderRadius: '8px' }
      });

      const svgDefs = makeElement('svg:defs', {},
        makeElement('svg:pattern', { id: 'conv-grid', width: '20', height: '20', patternUnits: 'userSpaceOnUse' },
          makeElement('svg:path', { d: 'M 20 0 L 0 0 0 20', fill: 'none', stroke: 'rgba(255,255,255,0.035)', 'stroke-width': '1' })
        )
      );
      svg.appendChild(svgDefs);
      svg.appendChild(makeElement('svg:rect', { width: '100%', height: '100%', fill: 'url(#conv-grid)' }));

      const arcLayer = makeElement('svg:g');
      const chordLayer = makeElement('svg:g');
      const textLayer = makeElement('svg:g');
      svg.appendChild(chordLayer);
      svg.appendChild(arcLayer);
      svg.appendChild(textLayer);
      visualBox.appendChild(svg);
      stageGrid.appendChild(visualBox);

      // Right Box: Live Code Editor & Language Switcher
      const codeBox = makeElement('div', {
        style: { background: 'var(--dr-surface)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }
      });

      const tabsRow = makeElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }
      });

      const langGroup = makeElement('div', { style: { display: 'flex', gap: '6px' } });
      const tabButtons = {};
      ['rust', 'js', 'svg', 'dxf'].forEach(lang => {
        const btn = makeElement('button', {
          className: `dr-tab-btn ${lang === 'rust' ? 'active' : ''}`,
          style: { fontSize: '10px', padding: '3px 8px' },
          onclick: () => setLang(lang)
        }, lang.toUpperCase());
        tabButtons[lang] = btn;
        langGroup.appendChild(btn);
      });
      tabsRow.appendChild(langGroup);

      const copyBtn = makeElement('button', {
        className: 'dr-nav-btn',
        style: { padding: '2px 8px', fontSize: '10px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)' },
        onclick: () => {
          const text = codeEditor ? codeEditor.getText() : codeFallbackTextarea.value;
          navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = '✓ Copied!';
            setTimeout(() => { copyBtn.textContent = '📋 Copy Code'; }, 1500);
          });
        }
      }, '📋 Copy Code');
      tabsRow.appendChild(copyBtn);
      codeBox.appendChild(tabsRow);

      const editorMount = makeElement('div', {
        id: 'conv-editor-mount',
        style: {
          flex: 1, minHeight: '260px',
          background: 'var(--dr-surface)', border: '1px solid var(--dr-border)', borderRadius: '6px',
          overflow: 'hidden', position: 'relative'
        }
      });
      codeBox.appendChild(editorMount);

      const statsFooter = makeElement('div', {
        id: 'conv-stats-footer',
        style: {
          padding: '6px 10px', background: 'rgba(56, 189, 248, 0.08)',
          border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '6px',
          fontSize: '11px', fontFamily: 'monospace', color: 'var(--dr-accent)', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center'
        }
      });
      codeBox.appendChild(statsFooter);
      stageGrid.appendChild(codeBox);

      wrap.appendChild(stageGrid);
      container.appendChild(wrap);

      const state = {
        cx: 190,
        cy: 150,
        radius: 70,
        sweepDeg: 90,
        clockwise: false,
        activeLang: 'rust'
      };

      let codeEditor = null;
      let codeFallbackTextarea = null;

      function setLang(lang) {
        state.activeLang = lang;
        Object.keys(tabButtons).forEach(k => tabButtons[k].classList.toggle('active', k === lang));
        update();
      }

      function update() {
        arcLayer.innerHTML = '';
        chordLayer.innerHTML = '';
        textLayer.innerHTML = '';

        const rad = (state.sweepDeg * Math.PI) / 180;
        const startAngle = -rad / 2;
        const endAngle = rad / 2;

        const p1 = {
          x: Math.round(state.cx + state.radius * Math.cos(startAngle)),
          y: Math.round(state.cy - state.radius * Math.sin(startAngle))
        };
        const p2 = {
          x: Math.round(state.cx + state.radius * Math.cos(endAngle)),
          y: Math.round(state.cy - state.radius * Math.sin(endAngle))
        };

        const chordLen = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const bulge = Math.tan((rad / 4)) * (state.clockwise ? -1 : 1);
        const sagitta = (chordLen / 2) * Math.abs(bulge);

        // SVG Arc flags
        const largeArcFlag = state.sweepDeg > 180 ? 1 : 0;
        const sweepFlag = state.clockwise ? 1 : 0;
        const svgPathD = `M ${p1.x} ${p1.y} A ${state.radius} ${state.radius} 0 ${largeArcFlag} ${sweepFlag} ${p2.x} ${p2.y}`;

        chordLayer.appendChild(makeElement('svg:line', {
          x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
          stroke: '#f59e0b', 'stroke-width': '1.5', 'stroke-dasharray': '3,3'
        }));

        chordLayer.appendChild(makeElement('svg:line', {
          x1: state.cx, y1: state.cy, x2: p1.x, y2: p1.y,
          stroke: 'rgba(255,255,255,0.15)', 'stroke-width': '1'
        }));
        chordLayer.appendChild(makeElement('svg:line', {
          x1: state.cx, y1: state.cy, x2: p2.x, y2: p2.y,
          stroke: 'rgba(255,255,255,0.15)', 'stroke-width': '1'
        }));

        arcLayer.appendChild(makeElement('svg:path', {
          d: svgPathD, fill: 'none', stroke: '#10b981', 'stroke-width': '3', 'stroke-linecap': 'round'
        }));

        [p1, p2].forEach(p => {
          arcLayer.appendChild(makeElement('svg:circle', {
            cx: p.x, cy: p.y, r: '4', fill: '#090d16', stroke: '#38bdf8', 'stroke-width': '2'
          }));
        });

        arcLayer.appendChild(makeElement('svg:circle', {
          cx: state.cx, cy: state.cy, r: '3', fill: '#ffffff'
        }));

        textLayer.appendChild(makeElement('svg:text', {
          x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 - 8,
          fill: '#f59e0b', 'font-family': 'monospace', 'font-size': '10px', 'text-anchor': 'middle'
        }, `Chord: ${chordLen.toFixed(1)} px`));

        textLayer.appendChild(makeElement('svg:text', {
          x: state.cx, y: state.cy + 18,
          fill: '#94a3b8', 'font-family': 'monospace', 'font-size': '10px', 'text-anchor': 'middle'
        }, `R: ${state.radius.toFixed(0)} | θ: ${state.sweepDeg.toFixed(0)}°`));

        let codeText = '';
        if (state.activeLang === 'rust') {
          codeText =
  `// --- CADCraft v0.7.0 Pure-Rust PolyVertex Arc Bulge ---
  // PolyVertex stores 2D point + tangent bulge scalar: tan(θ / 4)
  let start_pt = Vec2::new(${p1.x}.0, ${p1.y}.0);
  let end_pt   = Vec2::new(${p2.x}.0, ${p2.y}.0);

  // Bulge factor scalar (negative indicates clockwise):
  let bulge = ${bulge.toFixed(6)};

  let v0 = PolyVertex { point: start_pt, bulge };
  let v1 = PolyVertex { point: end_pt,   bulge: 0.0 };

  // CADCraft LwPolyline entity commit:
  let polyline = LwPolyline::new(vec![v0, v1], false);`;
        } else if (state.activeLang === 'js') {
          codeText =
  `// --- accuCad 3D Vector Representation (RoundingUtils3D.js) ---
  const pStart  = [${p1.x}, ${p1.y}, 0];
  const pCenter = [${state.cx}, ${state.cy}, 0];
  const pEnd    = [${p2.x}, ${p2.y}, 0];

  // Closed-form vector arc derivation:
  const bulge = RoundingUtils3D.arcToBulge(pStart, pEnd, pCenter, ${state.clockwise});
  const arcData = RoundingUtils3D.bulgeToArc(pStart, pEnd, bulge);

  // Parametric Three.js 3D ArcCurve:
  const arc = new THREE.ArcCurve(0, 0, ${state.radius}, ${startAngle.toFixed(3)}, ${endAngle.toFixed(3)}, ${state.clockwise});`;
        } else if (state.activeLang === 'svg') {
          codeText =
  `<!-- Procedural SVG Vector Representation -->
  <!-- M startX startY A rx ry x-axis-rotation large-arc sweep endX endY -->
  <path
    d="${svgPathD}"
    fill="none"
    stroke="#10b981"
    stroke-width="3"
    stroke-linecap="round"
  />`;
        } else if (state.activeLang === 'dxf') {
          codeText =
  `0
  LWPOLYLINE
  8
  0
  90
  2
  70
  0
  10
  ${p1.x.toFixed(4)}
  20
  ${p1.y.toFixed(4)}
  42
  ${bulge.toFixed(6)}
  10
  ${p2.x.toFixed(4)}
  20
  ${p2.y.toFixed(4)}`;
        }

        if (codeEditor) {
          codeEditor.setText(codeText);
        } else if (codeFallbackTextarea) {
          codeFallbackTextarea.value = codeText;
        }

        statsFooter.innerHTML = `<span>Bulge: <strong>${bulge.toFixed(4)}</strong></span><span>Sagitta: <strong>${sagitta.toFixed(2)}px</strong></span><span>Arc Len: <strong>${(state.radius * rad).toFixed(1)}px</strong></span>`;
      }

      // Initialize CodeMirrorWidget or fallback
      if (typeof CodeMirrorWidget !== 'undefined') {
        codeEditor = new CodeMirrorWidget({
          host: editorMount,
          content: '',
          mode: 'javascript',
          readOnly: false,
          wrap: false,
          fontSize: 11
        });
      } else {
        codeFallbackTextarea = makeElement('textarea', {
          style: {
            width: '100%', height: '100%', background: 'var(--dr-surface)', color: 'var(--dr-code-text)',
            border: 'none', padding: '10px', fontFamily: 'monospace', fontSize: '11px',
            outline: 'none', resize: 'none'
          }
        });
        editorMount.appendChild(codeFallbackTextarea);
      }

      update();
  }
}

globalThis.CadCoordinateConverterLab = CadCoordinateConverterLab;
if (typeof module !== 'undefined' && module.exports) module.exports = CadCoordinateConverterLab;
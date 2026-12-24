class CadAccuDrawArchiveComponent {
  static resolveAccuDrawUrl(relPath = 'index.html') {
    const clean = String(relPath || '').replace(/^\/+/, '');
    if (typeof window !== 'undefined' && window.location) {
      const host = window.location.hostname || '';
      if (host.endsWith('.github.io')) {
        const user = host.split('.')[0] || 'karmatics';
        return `https://${user}.github.io/accudraw/${clean}`;
      }
      if (window.location.protocol === 'about:') {
        try {
          const pHost = window.parent?.location?.hostname || '';
          if (pHost.endsWith('.github.io')) {
            return `https://${pHost.split('.')[0] || 'karmatics'}.github.io/accudraw/${clean}`;
          }
          if (window.parent?.location?.origin && window.parent.location.origin !== 'null') {
            return `${window.parent.location.origin}/accudraw/${clean}`;
          }
        } catch (e) {}
        return `https://karmatics.github.io/accudraw/${clean}`;
      }
    }
    return `/accudraw/${clean}`;
  }

  static getArticles() {
      return [
        {
          id: 'accudraw_page1',
          shortLabel: 'Feb 1995 • p.36',
          title: 'A PowerDraft Highlight: AccuDraw (Part 1 of 3)',
          author: 'Rob Brown',
          pub: 'MicroStation Manager, February 1995 (Page 36)',
          photoFile: 'mmarticlepage1.jpg',
          exhibits: [
            { label: 'Fig. 1 Chamfer', src: 'images/figure1_accudraw_chamfer.jpg' },
            { label: 'Fig. 2 Three Uses', src: 'images/figure2_accudraw_three_uses.jpg' }
          ],
          blurb: 'Rob Brown introduces AccuDraw in his own words—explaining why keyboard coordinate entry and freehand mouse drawing fought each other, and how the floating compass brings them together.'
        },
        {
          id: 'accudraw_page2',
          shortLabel: 'Feb 1995 • p.37',
          title: 'A PowerDraft Highlight: AccuDraw (Part 2 of 3)',
          author: 'Rob Brown',
          pub: 'MicroStation Manager, February 1995 (Page 37)',
          photoFile: 'mmarticlepage2.jpg',
          altPhotoFiles: ['mmarticlepage_2.jpg', 'articleByMePage2.jpg'],
          exhibits: [
            { label: 'Fig. 3 Block Rotation', src: 'images/figure3_accudraw_block.jpg' },
            { label: 'Fig. 4 Shortcuts', src: 'images/figure4_accudraw_shortcuts.jpg' }
          ],
          blurb: 'Covers dynamic axis rotation, Smart Lock, single-letter shortcuts without Enter, and keeping the drafter\'s eyes on the drawing window instead of dialog boxes.'
        },
        {
          id: 'accudraw_page3',
          shortLabel: 'Feb 1995 • p.38',
          title: 'A PowerDraft Highlight: AccuDraw (Part 3 of 3)',
          author: 'Rob Brown',
          pub: 'MicroStation Manager, February 1995 (Page 38)',
          photoFile: 'articleByMePage2.jpg',
          altPhotoFiles: ['mmarticlepage_2.jpg', 'mmarticlepage2.jpg'],
          exhibits: [
            { label: 'Fig. 5A Front Plane', src: 'images/figure5a_front_plane.jpg' },
            { label: 'Fig. 5B Polar Arc', src: 'images/figure5b_polar_arc.jpg' }
          ],
          blurb: 'Covers single-stroke 3D plane shortcuts (T, F, S, V), tentative-snap projection, Nearest-snap dual constraints, context sensitivity hints API, and Rob Brown\'s original 1995 author bio.'
        },
        {
          id: 'accudraw3d_page1',
          shortLabel: 'Dec 1996 • p.54',
          title: 'AccuDraw: The 3D Thinking Tool (Part 1 of 3)',
          author: 'Scott Williams',
          pub: 'MicroStation Manager, December 1996 (Page 54)',
          photoFile: 'accudraw3d1.jpg',
          exhibits: [
            { label: '3D Title Graphic', src: 'images/title_3d_graphic.png' },
            { label: 'Fig. 1 Settings', src: 'images/figure1_accudraw_settings.jpg' }
          ],
          blurb: 'Independent CAD coordinator Scott Williams walks through AccuDraw\'s context sensitivity and automatic rectangular/polar switching.'
        },
        {
          id: 'accudraw3d_page2',
          shortLabel: 'Dec 1996 • p.55',
          title: 'AccuDraw: The Third Dimension (Part 2 of 3)',
          author: 'Scott Williams',
          pub: 'MicroStation Manager, December 1996 (Page 55)',
          photoFile: 'accudraw3d2.jpg',
          exhibits: [
            { label: 'Fig. 2 Settings', src: 'images/figure2_accudraw_settings.jpg' },
            { label: 'Fig. 3 3D Cube', src: 'images/figure3_3d_cube.jpg' }
          ],
          blurb: 'Demonstrates 3D drafting on the MicroStation design cube using T (Top), F (Front), S (Side), V (View), O (Move Origin), and Unit Roundoff.'
        },
        {
          id: 'accudraw3d_page3',
          shortLabel: 'Dec 1996 • p.56 ("AccuDreamer")',
          title: 'AccuDreamer: Profile of Rob Brown (Part 3 of 3)',
          author: 'Scott Williams',
          pub: 'MicroStation Manager, December 1996 (Page 56)',
          photoFile: 'accudreamer.png',
          altPhotoFiles: ['accudraw3d3.jpg'],
          exhibits: [
            { label: 'Fig. 4 Shortcuts Box', src: 'images/figure4_shortcuts_box.jpg' },
            { label: 'Fig. 5 New Shortcut', src: 'images/figure5_new_shortcut.jpg' }
          ],
          blurb: 'Includes the blue sidebar profile "AccuDreamer" on industrial designer Rob Brown—teaching himself MDL programming to build AccuDraw—and concludes: "AccuDraw represents a new drafting philosophy."'
        }
      ];
    }
  static getAcclaimQuotes() {
    return [
      {
        source: 'AutoCAD Power Users (comp.cad.autocad)',
        year: '1997',
        title: 'Why Isn\'t There An AccuDraw In AutoCAD?',
        tag: 'Usenet Archive',
        quote: 'Anyone who has used MicroStation\'s AccuDraw knows it destroys AutoCAD\'s coordinate entry methods. It is literally 3x to 5x faster for precision drawing. You don\'t have to keep glancing down at the command line or typing @distance<angle. Autodesk needs to copy this immediately.'
      },
      {
        source: 'Deja News CAD Forum Thread',
        year: '1996',
        title: 'MicroStation 95 / PowerDraft Productivity Benchmark',
        tag: 'Practitioner Review',
        quote: 'AccuDraw is the single greatest drafting improvement since the optical mouse. Once your left hand learns the shortcuts (O, Space, Enter, T, S), you feel like you are flying. I cannot go back to plain AutoCAD after this—it feels like drawing in quicksand.'
      },
      {
        source: 'Cadalyst Magazine',
        year: 'February 1995',
        title: 'PowerDraft & AccuDraw Evaluation',
        tag: 'Industry Press',
        quote: 'AccuDraw fundamentally redefines the relationship between the keyboard and mouse in CAD. By anticipating user intent and handling coordinate math invisibly, it represents the most significant drafting speed breakthrough of the decade.'
      },
      {
        source: 'Computer Graphics World (CGW)',
        year: '1995',
        title: 'MicroStation 95 vs. AutoCAD Release 13',
        tag: 'Industry Press',
        quote: 'Where AutoCAD 13 stumbled with complexity, Bentley introduced AccuDraw and SmartLine. The speed differential in production drafting offices is dramatic—AccuDraw turns MicroStation into a precision instrument that keeps users firmly loyal.'
      },
      {
        source: 'Scott Williams — Earth Tech (MicroStation Manager)',
        year: 'December 1996',
        title: 'AccuDraw: The 3D Thinking Tool',
        tag: 'Engineering Journal',
        quote: 'AccuDraw represents a new drafting philosophy. It eliminates the mathematical frustration of 3D space, letting designers think directly in geometry. Rob Brown\'s invention allows MicroStation to become a tool you depend on with pure muscle memory.'
      }
    ];
  }

  static getTimelineItems() {
      return [
        {
          year: '1986–1990',
          name: 'Ergoman (Intergraph Industrial Design Co-op → Full-Time Hire)',
          summary: 'An articulated 3D human-factors model built from Henry Dreyfuss Associates\' Humanscale manuals during Rob Brown\'s co-op in Intergraph\'s Industrial Design Department. It circulated so widely inside Intergraph that it led directly to his full-time hire in 1990.',
          bullets: [
            'Built from Humanscale anthropometric reference data while in industrial design school.',
            'Recently revived in Three.js as a composable 3D Human rig with 2-bone IK and cross-rig animation retargeting.'
          ]
        },
        {
          year: '1992–1994',
          name: 'Modelbox & Dynamic Constraints (Intergraph)',
          summary: 'Early dynamic graphical constraint system conceived at Intergraph (US Patent #5,461,709, sole inventor: Robert J. Brown), along with early handle-free curve-drawing ideas.',
          bullets: [
            'Laid the conceptual groundwork for interactive graphical constraints in 3D CAD.',
            'When moving to Bentley in 1994, Brown engineered a clean-room workaround from first principles.'
          ]
        },
        {
          year: '1994–1997',
          name: 'AccuDraw, SmartLine & 3D View Controls (Bentley Systems)',
          summary: 'Shipped in PowerDraft and MicroStation 95. Replaced command-line coordinate math and disposable construction lines with an active floating compass, unified line/arc/fillet chaining, and fluid 3D view controls.',
          bullets: [
            'US Patent #5,754,182 (Bentley Systems\' first issued patent) and US Patent #5,784,068 — sole inventor: Robert J. Brown.',
            'Hardly altered since 1997, yet still the daily precision engine across MicroStation, OpenRoads, and iTwin 30+ years later.'
          ]
        },
        {
          year: '2025–2026',
          name: 'Luno Living Workspace, Open-Web AccuDraw & 3D Ecosystem',
          summary: 'Brought AccuDraw, SmartLine, drawstring curves, AccuDrawManipulator, and Ergoman (Human) onto the open web in Three.js—co-authoring ~500,000 lines of code in a year through Luno\'s AST-patching workflow.',
          bullets: [
            'Zero-install browser WebGL labs embedded directly inside this dossier.',
            'Composable 3D Lego architecture shared across accuCad, Human, Workshop, and Basic3D.'
          ]
        }
      ];
    }

  static render(container) {
        container.innerHTML = '';

        let activeTab = 'articles';
        let activeArticleIdx = 0;
        const articles = CadAccuDrawArchiveComponent.getArticles();

        const wrap = makeElement('div', {
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)',
            color: 'var(--dr-text)'
          }
        });

        const tabBtns = new Map();
        const topTabs = makeElement('div', {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            padding: '10px 14px',
            background: 'var(--dr-surface)',
            border: '1px solid var(--dr-border)',
            borderRadius: '10px',
            boxShadow: 'var(--dr-shadow-sm)'
          }
        }, [
          makeElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
            ...[
              { id: 'articles', label: `1995–1996 Magazine Articles (${articles.length} Pages)` },
              { id: 'acclaim', label: 'CAD Press & Community Praise' },
              { id: 'timeline', label: 'Inventions & Timeline (1986–2026)' }
            ].map(t => {
              const b = makeElement('button', {
                className: `dr-tab-btn ${t.id === activeTab ? 'active' : ''}`,
                onclick: () => { activeTab = t.id; renderBody(); }
              }, t.label);
              tabBtns.set(t.id, b);
              return b;
            })
          ]),
          makeElement('a', {
            href: CadAccuDrawArchiveComponent.resolveAccuDrawUrl('index.html'),
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'dr-nav-btn',
            style: { padding: '4px 10px', fontSize: '11px', color: 'var(--dr-accent)', borderColor: 'var(--dr-accent-border)', textDecoration: 'none' }
          }, 'Open Standalone Archive App ↗')
        ]);
        wrap.appendChild(topTabs);

        const bodyHost = makeElement('div', {
          style: { display: 'flex', flexDirection: 'column', gap: '14px' }
        });
        wrap.appendChild(bodyHost);

        const renderBody = () => {
          tabBtns.forEach((b, id) => b.classList.toggle('active', id === activeTab));
          bodyHost.innerHTML = '';

          if (activeTab === 'articles') {
            const cur = articles[activeArticleIdx];
            const pageUrl = CadAccuDrawArchiveComponent.resolveAccuDrawUrl(`${cur.id}.html`);

            const picker = makeElement('div', {
              style: {
                display: 'flex', gap: '6px', flexWrap: 'wrap', padding: '10px',
                background: 'var(--dr-surface-2)', border: '1px solid var(--dr-border)', borderRadius: '8px'
              }
            }, articles.map((art, idx) => makeElement('button', {
              className: `dr-tab-btn ${idx === activeArticleIdx ? 'active' : ''}`,
              style: { fontSize: '11px', padding: '4px 10px' },
              onclick: () => { activeArticleIdx = idx; renderBody(); }
            }, art.shortLabel)));
            bodyHost.appendChild(picker);

            const viewerCard = makeElement('div', {
              style: {
                background: 'var(--dr-surface)', border: '1px solid var(--dr-border)',
                borderRadius: '10px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px',
                boxShadow: 'var(--dr-shadow-sm)'
              }
            });

            viewerCard.appendChild(makeElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', borderBottom: '1px solid var(--dr-border)', paddingBottom: '10px' }
            }, [
              makeElement('div', {}, [
                makeElement('strong', { style: { fontSize: '15px', color: 'var(--dr-text-strong)', display: 'block' } }, cur.title),
                makeElement('span', { style: { fontSize: '11.5px', color: 'var(--dr-text-subtle)' } }, `By ${cur.author} • ${cur.pub}`)
              ]),
              makeElement('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } }, [
                makeElement('button', {
                  className: 'dr-nav-btn',
                  disabled: activeArticleIdx === 0,
                  style: { padding: '4px 10px', fontSize: '11px', opacity: activeArticleIdx === 0 ? '0.4' : '1' },
                  onclick: () => { if (activeArticleIdx > 0) { activeArticleIdx--; renderBody(); } }
                }, '◀ Prev Page'),
                makeElement('button', {
                  className: 'dr-nav-btn',
                  disabled: activeArticleIdx === articles.length - 1,
                  style: { padding: '4px 10px', fontSize: '11px', opacity: activeArticleIdx === articles.length - 1 ? '0.4' : '1' },
                  onclick: () => { if (activeArticleIdx < articles.length - 1) { activeArticleIdx++; renderBody(); } }
                }, 'Next Page ▶'),
                makeElement('a', {
                  href: pageUrl, target: '_blank', rel: 'noopener noreferrer',
                  className: 'dr-nav-btn primary',
                  style: { padding: '4px 10px', fontSize: '11px', textDecoration: 'none' }
                }, 'Full Tab ↗')
              ])
            ]));

            viewerCard.appendChild(makeElement('p', {
              style: { margin: 0, fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.5' }
            }, cur.blurb));

            const viewerMount = makeElement('div', { style: { width: '100%' } });
            viewerCard.appendChild(viewerMount);

            if (typeof CadMagazineProofingTool !== 'undefined') {
              CadMagazineProofingTool.render(viewerMount, {
                article: cur,
                pageUrl,
                resolveUrl: (rel) => CadAccuDrawArchiveComponent.resolveAccuDrawUrl(rel)
              });
            } else {
              viewerMount.appendChild(makeElement('div', {
                style: {
                  width: '100%', borderRadius: '8px', overflow: 'hidden',
                  background: '#f5f2ed', border: '1px solid var(--dr-border-strong)',
                  boxShadow: 'var(--dr-shadow-sm)'
                }
              }, makeElement('iframe', {
                src: pageUrl, title: cur.title,
                style: { width: '100%', height: '840px', border: 'none', display: 'block' }
              })));
            }

            bodyHost.appendChild(viewerCard);
          } else if (activeTab === 'acclaim') {
            const quotes = CadAccuDrawArchiveComponent.getAcclaimQuotes();
            quotes.forEach(q => {
              bodyHost.appendChild(makeElement('div', {
                style: {
                  background: 'var(--dr-surface)', border: '1px solid var(--dr-border)',
                  borderLeft: '4px solid var(--dr-accent)', borderRadius: '10px',
                  padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px',
                  boxShadow: 'var(--dr-shadow-sm)'
                }
              }, [
                makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' } }, [
                  makeElement('div', {}, [
                    makeElement('strong', { style: { fontSize: '14px', color: 'var(--dr-text-strong)', display: 'block' } }, q.title),
                    makeElement('span', { style: { fontSize: '11.5px', color: 'var(--dr-text-subtle)' } }, `${q.source} (${q.year})`)
                  ]),
                  makeElement('span', {
                    style: { fontSize: '10.5px', fontFamily: 'monospace', color: 'var(--dr-accent)', background: 'var(--dr-accent-soft)', border: '1px solid var(--dr-accent-border)', padding: '2px 8px', borderRadius: '10px', fontWeight: '700' }
                  }, q.tag)
                ]),
                makeElement('blockquote', {
                  style: { margin: 0, padding: '10px 14px', background: 'var(--dr-surface-2)', borderRadius: '6px', fontStyle: 'italic', fontSize: '13px', color: 'var(--dr-text)', lineHeight: '1.6' }
                }, `"${q.quote}"`)
              ]));
            });
          } else {
            const items = CadAccuDrawArchiveComponent.getTimelineItems();
            items.forEach(item => {
              bodyHost.appendChild(makeElement('div', {
                style: {
                  background: 'var(--dr-surface)', border: '1px solid var(--dr-border)',
                  borderLeft: '4px solid var(--dr-emerald)', borderRadius: '10px',
                  padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px',
                  boxShadow: 'var(--dr-shadow-sm)'
                }
              }, [
                makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' } }, [
                  makeElement('strong', { style: { fontSize: '14.5px', color: 'var(--dr-text-strong)' } }, item.name),
                  makeElement('span', { style: { fontSize: '11px', fontFamily: 'monospace', fontWeight: '700', color: 'var(--dr-emerald)' } }, item.year)
                ]),
                makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: 'var(--dr-text)', lineHeight: '1.55' } }, item.summary),
                makeElement('ul', { style: { margin: '2px 0 0 18px', padding: 0, display: 'flex', flexDirection: 'column', gap: '4px' } },
                  item.bullets.map(b => makeElement('li', { style: { fontSize: '12px', color: 'var(--dr-text-subtle)', lineHeight: '1.45' } }, b))
                )
              ]));
            });
          }
        };

        renderBody();
        container.appendChild(wrap);
      }
}

globalThis.CadAccuDrawArchiveComponent = CadAccuDrawArchiveComponent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadAccuDrawArchiveComponent;
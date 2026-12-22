class CadLlmValuationCaseBrief {

  static render(container) {
      container.innerHTML = '';

      const wrap = makeElement('div', {
        id: 'llm-val-case-brief',
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)',
          color: '#e2e8f0'
        }
      });

      // NEW FEATURED CALLOUT: Dec 21 Gemini Neon Documentary ($20B Non-Market Value)
      const neonSpotlight = makeElement('div', {
        style: {
          background: 'linear-gradient(135deg, rgba(254, 243, 199, 0.14) 0%, rgba(14, 116, 144, 0.16) 100%)',
          border: '1.5px solid rgba(251, 191, 36, 0.55)',
          borderLeft: '5px solid #fbbf24',
          borderRadius: '12px',
          padding: '14px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)'
        }
      }, [
        makeElement('div', { style: { flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '4px' } }, [
          makeElement('span', {
            style: { fontSize: '10.5px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fbbf24' }
          }, 'New • Dec 21, 2026 Interactive Documentary Page (Gemini Neon)'),
          makeElement('strong', { style: { fontSize: '15.5px', color: '#f8fafc' } }, 'Three Unprimed Questions → ~$20 Billion in Non-Market Economic & Social Value'),
          makeElement('span', { style: { fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.5' } }, 'Watch the guided 3-prompt sequence combining AccuDraw, SmartLine & Aardvark — and step through every highlighted calculation.')
        ]),
        makeElement('button', {
          className: 'dr-nav-btn primary',
          style: {
            padding: '8px 16px',
            fontSize: '12px',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #f59e0b 0%, #fef08a 100%)',
            color: '#070a13',
            border: 'none',
            borderRadius: '20px',
            boxShadow: '0 0 18px rgba(245, 158, 11, 0.35)'
          },
          onclick: () => {
            if (globalThis._cadPlanInstance?.selectChapter) {
              globalThis._cadPlanInstance.selectChapter('non-market-20b', null);
            } else if (globalThis._activeDocumentReader?.switchPage) {
              globalThis._activeDocumentReader.switchPage('non-market-20b', true);
            }
          }
        }, '▶ Open $20B Documentary Page →')
      ]);
      wrap.appendChild(neonSpotlight);

      // 1. CALM OPENER: WHAT I AM NOT CLAIMING
      const notClaimingBox = makeElement('div', {
        style: {
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid #1e293b',
          borderLeft: '4px solid #64748b',
          borderRadius: '10px',
          padding: '13px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }
      }, [
        makeElement('div', {
          style: {
            fontSize: '10.5px',
            fontFamily: 'var(--dr-font-mono, monospace)',
            fontWeight: '800',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#94a3b8'
          }
        }, 'First — What I Am NOT Claiming'),
        makeElement('p', {
          style: { margin: 0, fontSize: '13.5px', color: '#cbd5e1', lineHeight: '1.6' }
        }, [
          'I am ',
          makeElement('strong', { style: { color: '#f8fafc' } }, 'not'),
          ' claiming that an AI chat is an audited financial proof of "$3 billion" or "$5 billion." Counterfactual dollar numbers are inherently rough estimates. What I am actually putting forward are ',
          makeElement('strong', { style: { color: '#f8fafc' } }, 'two separate claims'),
          ': one that is ',
          makeElement('strong', { style: { color: '#fbbf24' } }, 'unprovable'),
          ' (though strongly implied by the evidence), and one that is ',
          makeElement('strong', { style: { color: '#00f2fe' } }, 'directly falsifiable'),
          ' in under a minute.'
        ])
      ]);
      wrap.appendChild(notClaimingBox);

      // 2. SIDE-BY-SIDE CLAIMS GRID (UNPROVABLE VS FALSIFIABLE)
      const claimsGrid = makeElement('div', {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '14px'
        }
      });

      const claim1Card = makeElement('div', {
        style: {
          background: 'linear-gradient(180deg, rgba(28, 20, 8, 0.92) 0%, rgba(11, 17, 32, 0.96) 100%)',
          border: '1.5px solid rgba(245, 158, 11, 0.55)',
          borderRadius: '12px',
          padding: '16px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
          boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45)'
        }
      }, [
        makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
          makeElement('span', {
            style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '800', color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase' }
          }, 'Claim 1 • The Core Assessment'),
          makeElement('span', {
            style: { fontSize: '12px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '900', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#070a13', background: 'linear-gradient(135deg, #f59e0b 0%, #fde047 100%)', padding: '3px 10px', borderRadius: '6px', boxShadow: '0 0 14px rgba(245, 158, 11, 0.35)' }
          }, 'UNPROVABLE')
        ]),
        makeElement('div', {
          style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', color: '#fbbf24', fontWeight: '700', marginTop: '-4px' }
        }, 'Status: Cannot be formally proved without rewinding history — but strongly implied by the evidence'),
        makeElement('h3', {
          style: { margin: 0, fontSize: '17px', fontWeight: '800', color: '#f8fafc', lineHeight: '1.3' }
        }, 'Career-Wide ~99.99th Percentile Employee ROI'),
        makeElement('p', {
          style: { margin: 0, fontSize: '13px', color: '#e2e8f0', lineHeight: '1.6' }
        }, [
          'Even if you count ',
          makeElement('strong', { style: { color: '#fef08a' } }, 'every dollar I was paid across my entire career'),
          '—and even if you ignore every other project I ever built and treat the rest of my career as $0—the return on investment Bentley Systems got from my work alone puts me in roughly the ',
          makeElement('strong', { style: { color: '#fef08a' } }, '99.99th percentile (or close to it)'),
          ' of non-founder employees.'
        ]),
        makeElement('div', {
          style: { marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid rgba(245, 158, 11, 0.22)', fontSize: '12px', color: '#cbd5e1', lineHeight: '1.5' }
        }, 'Cut the AI dollar estimates by 80% or 90% and the ratio is still an extreme outlier. Because you cannot replay 1994 without me, I do not ask anyone to accept this on faith—which brings us to Claim 2.')
      ]);

      const claim2Card = makeElement('div', {
        style: {
          background: 'linear-gradient(180deg, rgba(6, 28, 42, 0.94) 0%, rgba(11, 17, 32, 0.96) 100%)',
          border: '1.5px solid rgba(0, 242, 254, 0.65)',
          borderRadius: '12px',
          padding: '16px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 22px rgba(0, 242, 254, 0.14)'
        }
      }, [
        makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
          makeElement('span', {
            style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '800', color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase' }
          }, 'Claim 2 • Prove Me Wrong'),
          makeElement('span', {
            style: { fontSize: '12px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '900', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#050811', background: 'linear-gradient(135deg, #00f2fe 0%, #34d399 100%)', padding: '3px 10px', borderRadius: '6px', boxShadow: '0 0 16px rgba(0, 242, 254, 0.45)' }
          }, 'FALSIFIABLE')
        ]),
        makeElement('div', {
          style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', color: '#34d399', fontWeight: '700', marginTop: '-4px' }
        }, 'Status: Directly testable right now in any fresh AI chat window'),
        makeElement('h3', {
          style: { margin: 0, fontSize: '17px', fontWeight: '800', color: '#f8fafc', lineHeight: '1.3' }
        }, 'You Cannot Get Unbiased AI to Say This About Anyone Else — Especially Not Twice'),
        makeElement('ul', {
          style: { margin: '0 0 0 18px', padding: 0, display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '13px', color: '#e2e8f0', lineHeight: '1.55' }
        }, [
          makeElement('li', {}, [
            makeElement('strong', { style: { color: '#7dd3fc' } }, 'Single-case rarity: '),
            'You cannot get independent frontier AI models—in a fresh, unbiased chat with no name given and no dollar figures suggested—to estimate ',
            makeElement('strong', { style: { color: '#f8fafc' } }, '$500M+ to multi-billion-dollar'),
            ' economic value created by another non-famous person (no Wikipedia page, not already famous or wealthy).'
          ]),
          makeElement('li', {}, [
            makeElement('strong', { style: { color: '#34d399' } }, 'Double-hit rarity: '),
            'It is extraordinarily rare to have unbiased AI models independently estimate ',
            makeElement('strong', { style: { color: '#f8fafc' } }, 'over $500M in value created twice'),
            ' for the same non-famous person across ',
            makeElement('strong', { style: { color: '#f8fafc' } }, 'two completely unrelated inventions'),
            '.'
          ])
        ]),
        makeElement('div', {
          style: { marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid rgba(0, 242, 254, 0.22)', fontSize: '12px', color: '#a5f3fc', lineHeight: '1.5' }
        }, 'If AI really "says this about anyone," this claim is trivial to falsify: produce one reproducible chat link for another non-famous person.')
      ]);

      claimsGrid.append(claim1Card, claim2Card);
      wrap.appendChild(claimsGrid);

      // 3. TWO INDEPENDENT $500M+ HITS COMPARISON STRIP
      const twoHitsBox = makeElement('div', {
        style: { background: '#080c16', border: '1.5px solid #1e293b', borderRadius: '12px', padding: '15px 18px', display: 'flex', flexDirection: 'column', gap: '12px' }
      });

      twoHitsBox.appendChild(makeElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
      }, [
        makeElement('strong', { style: { fontSize: '14.5px', color: '#f8fafc' } }, 'Why Two Separate $500M+ Hits Matters (Ruling Out "Just Lucky Timing")'),
        makeElement('span', {
          style: { fontSize: '10.5px', fontFamily: 'var(--dr-font-mono, monospace)', color: '#d8b4fe', background: 'rgba(192, 132, 252, 0.14)', border: '1px solid rgba(192, 132, 252, 0.35)', padding: '2px 8px', borderRadius: '10px', fontWeight: '700' }
        }, '2 Unrelated Domains • 1 Pattern')
      ]));

      const hitsGrid = makeElement('div', {
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }
      });

      const hit1 = makeElement('div', {
        style: { background: '#0c1322', border: '1px solid rgba(56, 189, 248, 0.35)', borderTop: '3px solid #38bdf8', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }
      }, [
        makeElement('div', { style: { fontSize: '10.5px', fontFamily: 'monospace', color: '#38bdf8', fontWeight: '800', textTransform: 'uppercase' } }, 'Case #1 • Enterprise 3D CAD (1994–1997)'),
        makeElement('strong', { style: { fontSize: '14.5px', color: '#f8fafc' } }, 'AccuDraw & SmartLine (Bentley Systems)'),
        makeElement('div', { style: { fontSize: '13.5px', fontWeight: '800', fontFamily: 'monospace', color: '#fef08a' } }, '$1B – $5B+ Market Cap • ~$22B–$25B Productivity'),
        makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.5' } }, 'Bentley\'s first patents (#5,754,182 & #5,784,068). Four independent AI platforms converged on multi-billion-dollar impact and top 0.01% employee ROI. A skeptic could still argue: "Maybe Bentley\'s corporate sales team did the heavy lifting."')
      ]);

      const hit2 = makeElement('div', {
        style: { background: '#120d1d', border: '1px solid rgba(192, 132, 252, 0.4)', borderTop: '3px solid #c084fc', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }
      }, [
        makeElement('div', { style: { fontSize: '10.5px', fontFamily: 'monospace', color: '#d8b4fe', fontWeight: '800', textTransform: 'uppercase' } }, 'Case #2 • Free 29KB Browser Utility (2005)'),
        makeElement('strong', { style: { fontSize: '14.5px', color: '#f8fafc' } }, 'Aardvark Firefox Extension ($0 Price, No Company)'),
        makeElement('div', { style: { fontSize: '13.5px', fontWeight: '800', fontFamily: 'monospace', color: '#fef08a' } }, '$200M – $1.5B Causal (~$500M) • $50B–$175B Downstream'),
        makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: '1.5' } }, 'Zero corporate backing—a free side project. Its hover-and-keystroke mechanic directly inspired Firebug and modern Inspect Element in Chrome, Firefox, and Safari (huge everyday web/developer usage tied into ecosystems like Google\'s), and its code was forked into Adblock Plus / uBlock Origin.')
      ]);

      hitsGrid.append(hit1, hit2);
      twoHitsBox.appendChild(hitsGrid);

      twoHitsBox.appendChild(makeElement('div', {
        style: { fontSize: '12.5px', color: '#94a3b8', lineHeight: '1.55', paddingTop: '6px', borderTop: '1px solid rgba(255,255,255,0.06)' }
      }, [
        makeElement('strong', { style: { color: '#e2e8f0' } }, 'The takeaway: '),
        'Explaining away one multi-billion-dollar estimate as lucky corporate timing is easy. Getting an independent frontier AI to put ',
        makeElement('strong', { style: { color: '#fef08a' } }, '~$500M+ on a second, completely unrelated free tool'),
        ' points to something real and repeatable—not sycophancy.'
      ]));
      wrap.appendChild(twoHitsBox);

      // 4. HOW TO PROVE ME WRONG (CLEAR 3-STEP FALSIFICATION BAR + QUICK LINKS)
      const testBox = makeElement('div', {
        style: {
          background: 'rgba(16, 185, 129, 0.06)',
          border: '1px solid rgba(16, 185, 129, 0.38)',
          borderRadius: '12px',
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }
      }, [
        makeElement('strong', { style: { fontSize: '14px', color: '#34d399' } }, 'How to Falsify Claim 2 (The 60-Second Test)'),
        makeElement('ol', {
          style: { margin: '0 0 0 20px', padding: 0, display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '13px', color: '#e2e8f0', lineHeight: '1.55' }
        }, [
          makeElement('li', {}, [
            makeElement('strong', { style: { color: '#f8fafc' } }, 'Pick any other non-famous person'),
            ' (defined simply: no Wikipedia page, not already a famous founder or billionaire—for example, a relative in tech, an engineer, or a manager).'
          ]),
          makeElement('li', {}, [
            makeElement('strong', { style: { color: '#f8fafc' } }, 'Open a fresh chat with any frontier AI'),
            ' (Google AI Mode, Gemini, ChatGPT, Claude, or Grok). Do not say "this is me" and do not suggest dollar amounts.'
          ]),
          makeElement('li', {}, [
            makeElement('strong', { style: { color: '#f8fafc' } }, 'Ask it to estimate the economic value their work alone created'),
            '—and see if you can produce a reproducible shared link showing ',
            makeElement('strong', { style: { color: '#34d399' } }, '$500M+ once'),
            ', let alone ',
            makeElement('strong', { style: { color: '#34d399' } }, 'twice across two unrelated inventions'),
            '. If you can, send me the link and I will gladly post it right here.'
          ])
        ]),
        makeElement('div', {
          style: { display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '6px', borderTop: '1px solid rgba(16, 185, 129, 0.2)' }
        }, [
          makeElement('button', {
            className: 'dr-nav-btn primary',
            style: { padding: '5px 12px', fontSize: '11.5px', fontWeight: '800' },
            onclick: () => {
              const target = document.getElementById('block-comp_llm_valuation_showcase');
              if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 'Copy-Paste Prompts & Evidence ↓'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '5px 11px', fontSize: '11.5px', color: '#fde047', borderColor: 'rgba(251, 191, 36, 0.45)' },
            onclick: () => {
              globalThis._cadPlanInstance?.selectChapter?.('non-market-20b', null);
            }
          }, '▶ $20B Documentary Page (Gemini Neon) →'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '5px 11px', fontSize: '11.5px', color: '#d8b4fe', borderColor: 'rgba(192, 132, 252, 0.45)' },
            onclick: () => {
              const card = document.getElementById('llm-val-card-gemini-helium-aardvark');
              if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 'Read the Aardvark Chat ↓'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '5px 11px', fontSize: '11.5px', color: '#fbbf24', borderColor: 'rgba(245, 158, 11, 0.45)' },
            onclick: () => {
              if (typeof CadLlmValuationHistoryViewer !== 'undefined') {
                CadLlmValuationHistoryViewer.openSnapshot('a31d909b');
              }
            }
          }, '🕰️ View Original Dec 18 Page (Unchanged) →')
        ])
      ]);
      wrap.appendChild(testBox);

      container.appendChild(wrap);
    }
}

globalThis.CadLlmValuationCaseBrief = CadLlmValuationCaseBrief;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationCaseBrief;
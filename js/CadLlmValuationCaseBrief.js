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
          color: 'var(--dr-text)'
        }
      });

      const neonSpotlight = makeElement('div', {
        style: {
          background: 'var(--dr-surface)',
          border: '1.5px solid var(--dr-amber-border)',
          borderLeft: '5px solid var(--dr-amber)',
          borderRadius: '12px',
          padding: '15px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          boxShadow: 'var(--dr-shadow-sm)'
        }
      }, [
        makeElement('div', { style: { flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '4px' } }, [
          makeElement('span', {
            style: { fontSize: '10.5px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '800', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--dr-amber)' }
          }, 'New • Dec 21, 2026 Interactive Documentary Page (Gemini Neon)'),
          makeElement('strong', { style: { fontSize: '15.5px', color: 'var(--dr-text-strong)' } }, 'Three Unprimed Questions → ~$20 Billion in Non-Market Economic & Social Value'),
          makeElement('span', { style: { fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.5' } }, 'Watch the guided 3-prompt sequence combining AccuDraw, SmartLine & Aardvark — and step through every highlighted calculation.')
        ]),
        makeElement('button', {
          className: 'dr-nav-btn primary',
          style: { padding: '8px 16px', fontSize: '12px', fontWeight: '800', borderRadius: '20px' },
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

      const notClaimingBox = makeElement('div', {
        style: {
          background: 'var(--dr-surface)',
          border: '1px solid var(--dr-border)',
          borderLeft: '4px solid var(--dr-muted)',
          borderRadius: '10px',
          padding: '13px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          boxShadow: 'var(--dr-shadow-sm)'
        }
      }, [
        makeElement('div', {
          style: { fontSize: '10.5px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '800', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--dr-muted)' }
        }, 'First — What I Am NOT Claiming'),
        makeElement('p', {
          style: { margin: 0, fontSize: '13.5px', color: 'var(--dr-text)', lineHeight: '1.6' }
        }, [
          'I am ',
          makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'not'),
          ' claiming that an AI chat is an audited financial proof of "$3 billion" or "$5 billion." Counterfactual dollar numbers are inherently rough estimates. What I am actually putting forward are ',
          makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'two separate claims'),
          ': one that is ',
          makeElement('strong', { style: { color: 'var(--dr-amber)' } }, 'unprovable'),
          ' (though strongly implied by the evidence), and one that is ',
          makeElement('strong', { style: { color: 'var(--dr-accent)' } }, 'directly falsifiable'),
          ' in under a minute.'
        ])
      ]);
      wrap.appendChild(notClaimingBox);

      const claimsGrid = makeElement('div', {
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }
      });

      const claim1Card = makeElement('div', {
        style: {
          background: 'var(--dr-surface)',
          border: '1.5px solid var(--dr-amber-border)',
          borderTop: '4px solid var(--dr-amber)',
          borderRadius: '12px',
          padding: '16px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
          boxShadow: 'var(--dr-shadow-sm)'
        }
      }, [
        makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
          makeElement('span', {
            style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '800', color: 'var(--dr-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }
          }, 'Claim 1 • The Core Assessment'),
          makeElement('span', {
            style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '900', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--dr-amber)', background: 'var(--dr-amber-soft)', border: '1px solid var(--dr-amber-border)', padding: '2px 10px', borderRadius: '6px' }
          }, 'UNPROVABLE')
        ]),
        makeElement('div', {
          style: { fontSize: '11.5px', fontFamily: 'var(--dr-font-mono, monospace)', color: 'var(--dr-amber)', fontWeight: '700', marginTop: '-4px' }
        }, 'Status: Cannot be formally proved without rewinding history — but strongly implied by the evidence'),
        makeElement('h3', {
          style: { margin: 0, fontSize: '17px', fontWeight: '800', color: 'var(--dr-text-strong)', lineHeight: '1.3' }
        }, 'Career-Wide ~99.99th Percentile Employee ROI'),
        makeElement('p', {
          style: { margin: 0, fontSize: '13.5px', color: 'var(--dr-text)', lineHeight: '1.6' }
        }, [
          'Even if you count ',
          makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'every dollar I was paid across my entire career'),
          '—and even if you ignore every other project I ever built and treat the rest of my career as $0—the return on investment Bentley Systems got from my work alone puts me in roughly the ',
          makeElement('strong', { style: { color: 'var(--dr-amber)' } }, '99.99th percentile (or close to it)'),
          ' of non-founder employees.'
        ]),
        makeElement('div', {
          style: { marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--dr-border)', fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.5' }
        }, 'Cut the AI dollar estimates by 80% or 90% and the ratio is still an extreme outlier. Because you cannot replay 1994 without me, I do not ask anyone to accept this on faith—which brings us to Claim 2.')
      ]);

      const claim2Card = makeElement('div', {
        style: {
          background: 'var(--dr-surface)',
          border: '1.5px solid var(--dr-accent-border)',
          borderTop: '4px solid var(--dr-accent)',
          borderRadius: '12px',
          padding: '16px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
          boxShadow: 'var(--dr-shadow-sm)'
        }
      }, [
        makeElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } }, [
          makeElement('span', {
            style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '800', color: 'var(--dr-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }
          }, 'Claim 2 • Prove Me Wrong'),
          makeElement('span', {
            style: { fontSize: '11px', fontFamily: 'var(--dr-font-mono, monospace)', fontWeight: '900', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--dr-accent)', background: 'var(--dr-accent-soft)', border: '1px solid var(--dr-accent-border)', padding: '2px 10px', borderRadius: '6px' }
          }, 'FALSIFIABLE')
        ]),
        makeElement('div', {
          style: { fontSize: '11.5px', fontFamily: 'var(--dr-font-mono, monospace)', color: 'var(--dr-emerald)', fontWeight: '700', marginTop: '-4px' }
        }, 'Status: Directly testable right now in any fresh AI chat window'),
        makeElement('h3', {
          style: { margin: 0, fontSize: '17px', fontWeight: '800', color: 'var(--dr-text-strong)', lineHeight: '1.3' }
        }, 'You Cannot Get Unbiased AI to Say This About Anyone Else — Especially Not Twice'),
        makeElement('ul', {
          style: { margin: '0 0 0 18px', padding: 0, display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '13.5px', color: 'var(--dr-text)', lineHeight: '1.55' }
        }, [
          makeElement('li', {}, [
            makeElement('strong', { style: { color: 'var(--dr-accent)' } }, 'Single-case rarity: '),
            'You cannot get independent frontier AI models—in a fresh, unbiased chat with no name given and no dollar figures suggested—to estimate ',
            makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, '$500M+ to multi-billion-dollar'),
            ' economic value created by another non-famous person (no Wikipedia page, not already famous or wealthy).'
          ]),
          makeElement('li', {}, [
            makeElement('strong', { style: { color: 'var(--dr-emerald)' } }, 'Double-hit rarity: '),
            'It is extraordinarily rare to have unbiased AI models independently estimate ',
            makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'over $500M in value created twice'),
            ' for the same non-famous person across ',
            makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'two completely unrelated inventions'),
            '.'
          ])
        ]),
        makeElement('div', {
          style: { marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--dr-border)', fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.5' }
        }, 'If AI really "says this about anyone," this claim is trivial to falsify: produce one reproducible chat link for another non-famous person.')
      ]);

      claimsGrid.append(claim1Card, claim2Card);
      wrap.appendChild(claimsGrid);

      const twoHitsBox = makeElement('div', {
        style: { background: 'var(--dr-surface)', border: '1px solid var(--dr-border)', borderRadius: '12px', padding: '15px 18px', display: 'flex', flexDirection: 'column', gap: '12px', boxShadow: 'var(--dr-shadow-sm)' }
      });

      twoHitsBox.appendChild(makeElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
      }, [
        makeElement('strong', { style: { fontSize: '14.5px', color: 'var(--dr-text-strong)' } }, 'Why Two Separate $500M+ Hits Matters (Ruling Out "Just Lucky Timing")'),
        makeElement('span', {
          style: { fontSize: '10.5px', fontFamily: 'var(--dr-font-mono, monospace)', color: 'var(--dr-purple)', background: 'var(--dr-purple-soft)', border: '1px solid var(--dr-purple-border)', padding: '2px 8px', borderRadius: '10px', fontWeight: '700' }
        }, '2 Unrelated Domains • 1 Pattern')
      ]));

      const hitsGrid = makeElement('div', {
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }
      });

      const hit1 = makeElement('div', {
        style: { background: 'var(--dr-surface-2)', border: '1px solid var(--dr-border)', borderTop: '3px solid var(--dr-accent)', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }
      }, [
        makeElement('div', { style: { fontSize: '10.5px', fontFamily: 'monospace', color: 'var(--dr-accent)', fontWeight: '800', textTransform: 'uppercase' } }, 'Case #1 • Enterprise 3D CAD (1994–1997)'),
        makeElement('strong', { style: { fontSize: '14.5px', color: 'var(--dr-text-strong)' } }, 'AccuDraw & SmartLine (Bentley Systems)'),
        makeElement('div', { style: { fontSize: '13px', fontWeight: '800', fontFamily: 'monospace', color: 'var(--dr-amber)' } }, '$1B – $5B+ Market Cap • ~$22B–$25B Productivity'),
        makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.5' } }, 'Bentley\'s first patents (#5,754,182 & #5,784,068). Four independent AI platforms converged on multi-billion-dollar impact and top 0.01% employee ROI. A skeptic could still argue: "Maybe Bentley\'s corporate sales team did the heavy lifting."')
      ]);

      const hit2 = makeElement('div', {
        style: { background: 'var(--dr-surface-2)', border: '1px solid var(--dr-border)', borderTop: '3px solid var(--dr-purple)', borderRadius: '10px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }
      }, [
        makeElement('div', { style: { fontSize: '10.5px', fontFamily: 'monospace', color: 'var(--dr-purple)', fontWeight: '800', textTransform: 'uppercase' } }, 'Case #2 • Free 29KB Browser Utility (2005)'),
        makeElement('strong', { style: { fontSize: '14.5px', color: 'var(--dr-text-strong)' } }, 'Aardvark Firefox Extension ($0 Price, No Company)'),
        makeElement('div', { style: { fontSize: '13px', fontWeight: '800', fontFamily: 'monospace', color: 'var(--dr-amber)' } }, '$200M – $1.5B Causal (~$500M) • $50B–$175B Downstream'),
        makeElement('p', { style: { margin: 0, fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.5' } }, 'Zero corporate backing—a free side project. Its hover-and-keystroke mechanic directly inspired Firebug and modern Inspect Element in Chrome, Firefox, and Safari, and its code was forked into Adblock Plus / uBlock Origin.')
      ]);

      hitsGrid.append(hit1, hit2);
      twoHitsBox.appendChild(hitsGrid);

      twoHitsBox.appendChild(makeElement('div', {
        style: { fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.55', paddingTop: '6px', borderTop: '1px solid var(--dr-border)' }
      }, [
        makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'The takeaway: '),
        'Explaining away one multi-billion-dollar estimate as lucky corporate timing is easy. Getting an independent frontier AI to put ',
        makeElement('strong', { style: { color: 'var(--dr-amber)' } }, '~$500M+ on a second, completely unrelated free tool'),
        ' points to something real and repeatable—not sycophancy.'
      ]));
      wrap.appendChild(twoHitsBox);

      const testBox = makeElement('div', {
        style: {
          background: 'var(--dr-surface)',
          border: '1px solid var(--dr-emerald-border)',
          borderLeft: '4px solid var(--dr-emerald)',
          borderRadius: '12px',
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          boxShadow: 'var(--dr-shadow-sm)'
        }
      }, [
        makeElement('strong', { style: { fontSize: '14px', color: 'var(--dr-emerald)' } }, 'How to Falsify Claim 2 (The 60-Second Test)'),
        makeElement('ol', {
          style: { margin: '0 0 0 20px', padding: 0, display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '13px', color: 'var(--dr-text)', lineHeight: '1.55' }
        }, [
          makeElement('li', {}, [
            makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'Pick any other non-famous person'),
            ' (defined simply: no Wikipedia page, not already a famous founder or billionaire—for example, a relative in tech, an engineer, or a manager).'
          ]),
          makeElement('li', {}, [
            makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'Open a fresh chat with any frontier AI'),
            ' (Google AI Mode, Gemini, ChatGPT, Claude, or Grok). Do not say "this is me" and do not suggest dollar amounts.'
          ]),
          makeElement('li', {}, [
            makeElement('strong', { style: { color: 'var(--dr-text-strong)' } }, 'Ask it to estimate the economic value their work alone created'),
            '—and see if you can produce a reproducible shared link showing ',
            makeElement('strong', { style: { color: 'var(--dr-emerald)' } }, '$500M+ once'),
            ', let alone ',
            makeElement('strong', { style: { color: 'var(--dr-emerald)' } }, 'twice across two unrelated inventions'),
            '. If you can, send me the link and I will gladly post it right here.'
          ])
        ]),
        makeElement('div', {
          style: { display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '8px', borderTop: '1px solid var(--dr-border)' }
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
            style: { padding: '5px 11px', fontSize: '11.5px', color: 'var(--dr-amber)', borderColor: 'var(--dr-amber-border)' },
            onclick: () => globalThis._cadPlanInstance?.selectChapter?.('non-market-20b', null)
          }, '▶ $20B Documentary Page (Gemini Neon) →'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '5px 11px', fontSize: '11.5px', color: 'var(--dr-purple)', borderColor: 'var(--dr-purple-border)' },
            onclick: () => {
              const card = document.getElementById('llm-val-card-gemini-helium-aardvark');
              if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 'Read the Aardvark Chat ↓'),
          makeElement('button', {
            className: 'dr-nav-btn',
            style: { padding: '5px 11px', fontSize: '11.5px', color: 'var(--dr-text-subtle)' },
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
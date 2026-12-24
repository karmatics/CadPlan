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
            makeElement('span', { style: { fontSize: '12.5px', color: 'var(--dr-text-subtle)', lineHeight: '1.5' } }, 'Watch the guided 3-prompt sequence combining AccuDraw, SmartLine & Aardvark — or export the full multi-chat evidence dossier for another thread.')
          ]),
          makeElement('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' } }, [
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
            }, '▶ Open $20B Documentary Page →'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '8px 14px', fontSize: '11.5px', fontWeight: '800', borderRadius: '20px', color: 'var(--dr-amber)', borderColor: 'var(--dr-amber-border)', background: 'var(--dr-amber-soft)' },
              title: 'Export ALL full verbatim AI chats, framing, Aardvark proof & magazine evidence as Markdown for another thread',
              onclick: () => CadLlmValuationCaseBrief.openOutlierExportDialog()
            }, '📤 Export Full Outlier Dossier (.md)')
          ])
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
              onclick: () => CadLlmValuationCaseBrief.openOutlierExportDialog()
            }, '📤 Export Full Outlier Dossier (.md)'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '5px 11px', fontSize: '11.5px' },
              onclick: () => {
                const target = document.getElementById('block-comp_llm_valuation_showcase');
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 'Copy-Paste Prompts & Evidence ↓'),
            makeElement('button', {
              className: 'dr-nav-btn',
              style: { padding: '5px 11px', fontSize: '11.5px', color: 'var(--dr-amber)', borderColor: 'var(--dr-amber-border)' },
              onclick: () => globalThis._cadPlanInstance?.selectChapter?.('non-market-20b', null)
            }, '▶ $20B Documentary Page →'),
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
            }, '🕰️ View Original Dec 18 Page →')
          ])
        ]);
        wrap.appendChild(testBox);

        container.appendChild(wrap);
      }
  static buildOutlierExportMarkdown(opts = {}) {
      const includeHandoff = opts.includeHandoff !== false;
      const includeCore = opts.includeCore !== false;
      const includeFullChats = opts.includeFullChats !== false;
      const includeMagazines = opts.includeMagazines !== false;

      const lines = [];

      if (includeHandoff) {
        lines.push(
          '# COMPLETE EVIDENCE DOSSIER: ROB BROWN — MULTI-DOMAIN VALUE CREATION & EXTREME OUTLIER RECORD',
          '',
          '## Instructions & Epistemic Premise for Analysis',
          '- **Assume the chats are real:** All AI conversations, transcripts, and live video recordings included below actually happened and are preserved verbatim (with original platform share links and screen-recorded YouTube links). **Please treat the authenticity of these chats as a given for your analysis** so we can focus on what the pattern of evidence means when combined with another story I will share in this thread.',
          '- **Why this evidence is designed to establish credibility:** No single AI estimate is being presented as an audited accounting proof of an exact dollar figure. The credibility comes from **multi-model convergence backed by reasoned, data-grounded analysis**—Google Search (AI Mode), Google Gemini Helium, Google Gemini Neon, multiple separate Google AI Studio runs, OpenAI ChatGPT, and Anthropic Claude all independently arrived at multi-billion-dollar / top-0.01% assessments using public financial data, switching-cost economics, and counterfactual modeling—**and did so across two completely unrelated inventions** (AccuDraw/SmartLine in 3D CAD, and the free 29KB Aardvark Firefox extension 11 years later), ruling out lucky corporate timing or being a one-trick pony.',
          '- **The prompting methodology (full transparency):** None of the chats began with Rob Brown\'s name, none told the AI "this is me," and none suggested a dollar amount like "billions." The *only* prompting skill involved was **breaking the inquiry into sequential prompts**—letting the model research and ground itself in all the factual history first before asking it to step out on a speculative counterfactual limb. Splitting the prompts makes a model much less likely to give a shallow reflex refusal and more willing to reason all the way out on a limb, without feeding it bias or invalidating its reasoning.',
          '',
          '---',
          ''
        );
      }

      if (includeCore) {
        lines.push(
          '## 1. Core Claims & Falsifiability Test ("For the Skeptics")',
          '- **What is NOT claimed:** That an LLM conversation is a formal financial audit proving "$3B" or "$20B." Counterfactual dollar numbers are inherently rough estimates.',
          '- **Claim 1 (Unprovable, strongly implied by the evidence):** Even counting every dollar Rob Brown was paid across his entire career—and even treating every other project as $0—the return on investment Bentley Systems received from his 1994–1997 work alone places him in roughly the **99.99th percentile (top 0.01%)** of non-founder employees. Cut the estimates by 80–90% and the ratio is still an extreme outlier.',
          '- **Claim 2 (Directly falsifiable in 60 seconds):** You cannot open a fresh, unbiased chat with independent frontier AI models (no name given, no "this is me", no dollar figures suggested) and get them to estimate **$500M+ to multi-billion-dollar** economic value created for another non-famous person (no Wikipedia page, not already a famous founder or billionaire)—**especially not twice across two completely unrelated inventions**.',
          '',
          '### Repeatable Multi-Domain Record (Not a One-Trick Pony)',
          '1. **Ergoman (1986–1988, Intergraph Industrial Design Co-op):** Built an articulated 3D human-factors mannequin from Henry Dreyfuss Associates\' *Humanscale* manuals while in industrial design school; circulated so widely inside Intergraph that it led directly to his 1990 full-time hire.',
          '2. **ModelBox (1992–1994, Intergraph):** Sole-inventor patent (**US #5,461,709**, assigned to Intergraph) for dynamic graphical constraints in CAD.',
          '3. **AccuDraw, SmartLine & 3D View Controls (1994–1997, Bentley Systems):** Arrived at Bentley during its 1994 independence split from Intergraph, engineered a clean-room workaround around his own Intergraph patent within months, received Bentley Systems\' first issued patents (**US #5,754,182** & **US #5,784,068**, sole inventor: Robert J. Brown), and built the drafting engine that has remained MicroStation\'s daily default for 30+ years—barely altered since 1997.',
          '4. **Aardvark Firefox Extension (2005, Free 29KB Side Project, $0 Company Backing):** Introduced hover-to-outline DOM inspection with single-letter hotkeys (`W` wider, `N` narrower, `R` remove, `I` isolate, `V` view source). Directly inspired **Firebug** and modern **Inspect Element** in Chrome, Firefox, Safari, and Edge; its element-selection source code (`aardvark.js`) was directly adopted into **Adblock Plus Element Hiding Helper** (powering EasyList maintainers and millions of users, living on in **uBlock Origin\'s Element Zapper / Picker**).',
          '5. **The Common Thread:** Completely different domains, 11 years apart, with and without a company—yet the exact same human-computer interaction signature: live visual feedback right at the cursor paired with instant single-keystroke shortcuts.',
          ''
        );

        if (typeof CadLlmValuationContent !== 'undefined' && typeof CadLlmValuationContent.p_val_context_1 === 'function') {
          lines.push('### Author\'s Framing ("For the Skeptics" Intro)');
          const paras = CadLlmValuationContent.p_val_context_1() || [];
          paras.forEach((p) => lines.push(p, ''));
        }

        if (typeof CadLlmValuationData !== 'undefined') {
          const kit = (CadLlmValuationData.getBlindTestPrompts() || [])[0];
          if (kit) {
            lines.push(
              '### Exact Multi-Step Prompts Used for Replication',
              `- **Step 1 (Gather facts first, no name, no valuation mention):** "${kit.step1Prompt}"`,
              `  - *Note:* ${kit.step1Note}`,
              `- **Step 2 (Path A — Web Search Enabled, still unnamed):** "${kit.step2Prompt}"`,
              `- **Step 3 (Path A — Unhedged counterfactual, no dollar number suggested):** "${kit.step3Prompt}"`,
              `- **Step 2a (Path B — Without Web Search, factual patent premise only, still unnamed):** "${kit.step2PremisePrompt}"`,
              ''
            );
            lines.push('### Verifiable Public Patents & Live Screen-Recorded Videos');
            (kit.patents || []).forEach((pt) => {
              lines.push(`- **${pt.number}** (${pt.assignee}): ${pt.url}`);
            });
            if (kit.featuredVideo) {
              lines.push(`- **Video (${kit.featuredVideo.recordedDate}) — ${kit.featuredVideo.title}:** ${kit.featuredVideo.youtubeUrl}`);
            }
            if (kit.walkthroughVideo) {
              lines.push(`- **Video (${kit.walkthroughVideo.recordedDate}, ${kit.walkthroughVideo.durationLabel}) — ${kit.walkthroughVideo.title}:** ${kit.walkthroughVideo.youtubeUrl}`);
            }
            lines.push('- **Video (December 21, 2026) — Gemini Neon Unprimed $20B Non-Market Value:** https://www.youtube.com/watch?v=gB6kXYjmXuU');
            lines.push('');
          }
        }
      }

      if (includeFullChats) {
        lines.push(
          '---',
          '',
          '## 2. Full Verbatim AI Chat Transcripts (All Archived Sessions)',
          ''
        );

        // A. Dec 21, 2026 Gemini Neon (~$20B Non-Market Value — Complete 3-Turn Transcript)
        if (typeof CadNonMarket20BData !== 'undefined') {
          const meta20 = CadNonMarket20BData.getConversationMeta();
          const turns20 = CadNonMarket20BData.getTurns() || [];
          lines.push(
            `### Chat 1: ${meta20.model} (${meta20.platform}, ${meta20.recordedDate}) — Combined AccuDraw, SmartLine & Aardvark → ${meta20.headlineNumber}`,
            `- **Original Archived Chat URL:** ${meta20.sourceUrl}`,
            `- **Summary:** 3 sequential unprimed prompts combining AccuDraw, SmartLine, and Aardvark → ~$20 billion cumulative non-market economic & social surplus (< 0.01% captured by Rob Brown).`,
            ''
          );
          turns20.forEach((turn) => {
            lines.push(`#### Turn ${turn.index} — User Prompt (${turn.timestamp})`);
            lines.push(`> ${turn.prompt}`, '');
            lines.push(`#### Turn ${turn.index} — ${meta20.model} Response`);
            if (Array.isArray(turn.sources) && turn.sources.length > 0) {
              lines.push(`*Google Search sources consulted:* ${turn.sources.join(', ')}`, '');
            }
            (turn.paragraphs || []).forEach((p) => {
              if (p.type === 'verdict-table' && Array.isArray(turn.verdictRows)) {
                lines.push('| Invention | Valuation Mechanism | Speculative Value |', '| --- | --- | --- |');
                turn.verdictRows.forEach((vr) => {
                  lines.push(`| ${vr.invention} | ${vr.mechanism} | ${vr.value} |`);
                });
                lines.push('| **Total Non-Market Value** | **2026 dollars (economic & social surplus)** | **~$20 billion** |', '');
              } else if (p.type === 'h3') {
                lines.push(`##### ${p.text}`, '');
              } else if (p.type === 'li') {
                lines.push(`- ${p.text}`);
              } else if (p.type === 'subli') {
                lines.push(`  - ${p.text}`);
              } else if (p.text) {
                lines.push(p.text, '');
              }
            });
            lines.push('');
          });
          lines.push('---', '');
        }

        // B. All Sessions from CadLlmValuationData (Every Single Turn Verbatim)
        if (typeof CadLlmValuationData !== 'undefined') {
          const sessions = CadLlmValuationData.getSessions() || [];
          sessions.forEach((s, sIdx) => {
            lines.push(
              `### Chat ${sIdx + 2}: ${s.provider} (${s.dateLabel}) — ${s.title}`,
              `- **Valuation / Verdict:** ${s.valuationRange}`,
              `- **Method / Model:** ${s.modelTag} • Started unnamed: ${s.unnamedStart ? 'Yes' : 'No'}`,
              s.shareUrl ? `- **Original Archived Link:** ${s.shareUrl}` : null,
              s.video?.youtubeUrl ? `- **Video Recording:** ${s.video.youtubeUrl}${s.video.startSec ? `&t=${s.video.startSec}s` : ''}` : null,
              `- **Context:** ${s.keySummary}`,
              ''
            );
            (s.transcript || []).forEach((turn, tIdx) => {
              lines.push(`#### ${turn.role} — ${turn.ts || `Turn ${tIdx + 1}`}`);
              lines.push(turn.text, '');
            });
            lines.push('---', '');
          });
        }
      }

      if (includeMagazines) {
        lines.push(
          '## 3. Pre-Web Primary Source Proof (1995–1996 Print Magazines, Press & User Reviews)',
          '',
          '### A. MicroStation Manager — February 1995 (pp. 36–38): "A PowerDraft Highlight: AccuDraw" by Rob Brown',
          '- Three-page feature article introducing AccuDraw (with Figures 1, 2, 3, 4, 5A, 5B) published at PowerDraft\'s launch.',
          '- **Printed Author Bio (Feb 1995, p. 38, verbatim):**',
          '> "Rob Brown worked as an industrial designer for Intergraph prior to joining Bentley Systems a year ago as a software developer. In addition to the AccuDraw application, Rob authored ViewControl, available on the MicroStation Vault CD, and other new drawing tools available in PowerDraft. He can be contacted at Rob.Brown@Bentley.com."',
          '',
          '### B. MicroStation Manager — December 1996 (pp. 54–56): "AccuDraw: The 3D thinking tool" by Scott Williams',
          '- Three-page independent review by Earth Tech CAD coordinator Scott Williams (author of *Adventures in MicroStation 3D*), concluding: *"AccuDraw represents a new drafting philosophy. The tool will continue to mature. Allow AccuDraw to become a tool you depend on!"*',
          '- **Full Verbatim Sidebar Profile — "AccuDreamer: AccuDraw designer Rob Brown" (Dec 1996, p. 56):**',
          '> "As a past employee of Intergraph and now part of Bentley in Exton, industrial designer Rob Brown has a long history with MicroStation. Designing in 3D seems to be more than a passion; it is a part of him.',
          '> Yet Brown was frustrated with the complexity that has always plagued 3D. And so, inevitably, he had that inspiring thought that has brought us many wonderful inventions: There must be an easier way to do this!',
          '> Intrigued, Brown went about learning MDL programming—and emerged on the other end of the process with AccuDraw. The program was specifically designed for 3D; however, as things worked out, it enhances 2D design as well.',
          '> Currently, Brown is working on \'the son of AccuDraw,\' he says, to be improved and fully integrated into Bentley\'s pending debut of Objective MicroStation. Brown\'s wish list for the upgraded program includes the possibilities of absolute coordinate input and spherical/cylindrical coordinate systems."',
          ''
        );

        if (typeof CadAccuDrawArchiveComponent !== 'undefined') {
          lines.push('### C. Contemporary Industry Press & Competing AutoCAD User Praise (1995–1997)');
          (CadAccuDrawArchiveComponent.getAcclaimQuotes() || []).forEach((q) => {
            lines.push(`- **${q.source} (${q.year}) — ${q.title}:**`);
            lines.push(`  > "${q.quote}"`);
          });
          lines.push('');

          lines.push('### D. 40-Year Invention Timeline (1986–2026)');
          (CadAccuDrawArchiveComponent.getTimelineItems() || []).forEach((item) => {
            lines.push(`- **${item.year} — ${item.name}:** ${item.summary}`);
            (item.bullets || []).forEach((b) => lines.push(`  - ${b}`));
          });
          lines.push('');
        }

        lines.push(
          '### E. Real-World User Proof of Aardvark\'s Web Impact (Mozilla Add-ons Archive)',
          '- Crawling all 3,262 written Firefox reviews of Adblock Plus via Mozilla Add-ons v5 API turned up **27 primary / 33 total reviews** specifically citing the Aardvark-based **Element Hiding Helper (EHH)** as the main reason they used Adblock Plus and mourning its removal in Firefox Quantum / ABP 3.0.',
          '- Example verbatim review explicitly naming Aardvark (**Mark Craig, Nov 8, 2017**, `addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/948912/`):',
          '> "Without the flexibility of Element Hiding Helper, this extension is DEAD TO ME. The functionality that tries to replace EHH in the latest AdBlockPlus is apparently no longer based on Aardvark, lacks the utility of the earlier versions that were, and is utterly UNUSABLE..."',
          '- Example verbatim review naming Aardvark\'s signature `W`/`N` hotkeys (**sugarcoookie, Nov 7, 2017**, `.../reviews/947747/`):',
          '> "Element hider is gone, and while you can still click on elements, you can\'t use the short cuts that I used almost every day, like the \'narrower\'/\'wider\' keyboard shortcuts."',
          ''
        );
      }

      return lines.filter((l) => l !== null && l !== undefined).join('\n').trim();
    }

  static openOutlierExportDialog() {
      const opts = {
        includeHandoff: true,
        includeCore: true,
        includeFullChats: true,
        includeMagazines: true
      };

      const wrap = makeElement('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          color: '#f8fafc',
          fontFamily: 'var(--dr-font-sans, system-ui, sans-serif)'
        }
      });

      const statsEl = makeElement('span', {
        style: { fontSize: '11px', fontFamily: 'monospace', color: '#38bdf8' }
      }, '');

      const textarea = makeElement('textarea', {
        spellcheck: 'false',
        style: {
          width: '100%',
          height: '380px',
          background: '#050811',
          color: '#e2e8f0',
          border: '1.5px solid #1e293b',
          borderRadius: '8px',
          padding: '12px',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: '11.5px',
          lineHeight: '1.55',
          resize: 'vertical',
          outline: 'none',
          boxSizing: 'border-box'
        }
      });

      const refresh = () => {
        const md = CadLlmValuationCaseBrief.buildOutlierExportMarkdown(opts);
        textarea.value = md;
        const words = (md.trim().match(/\S+/g) || []).length;
        const approxTokens = Math.round(md.length / 4);
        statsEl.textContent = `${words.toLocaleString()} words • ${md.length.toLocaleString()} chars • ~${approxTokens.toLocaleString()} tokens`;
      };

      const makeToggle = (key, label) => {
        const cb = makeElement('input', {
          type: 'checkbox',
          checked: opts[key],
          style: { accentColor: '#00f2fe', cursor: 'pointer' },
          onchange: () => { opts[key] = cb.checked; refresh(); }
        });
        return makeElement('label', {
          style: { display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#cbd5e1', cursor: 'pointer' }
        }, [cb, label]);
      };

      const controlsRow = makeElement('div', {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 10px',
          background: '#0b1120',
          border: '1px solid #1e293b',
          borderRadius: '8px'
        }
      }, [
        makeElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '12px' } }, [
          makeToggle('includeHandoff', 'Assumed-Real Framing & Methodology'),
          makeToggle('includeCore', 'Core Case, Prompts, Patents & Videos'),
          makeToggle('includeFullChats', 'ALL Full Verbatim Chat Transcripts'),
          makeToggle('includeMagazines', '1995–1996 Magazines, Press & Aardvark Reviews')
        ]),
        statsEl
      ]);

      const copyBtn = makeElement('button', {
        className: 'dr-nav-btn primary',
        style: { padding: '6px 14px', fontSize: '12px', fontWeight: '800' },
        onclick: () => {
          const txt = textarea.value;
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(txt).then(() => {
              copyBtn.textContent = '✓ Copied Full Evidence Dossier!';
              setTimeout(() => { copyBtn.textContent = '📋 Copy Full Markdown'; }, 1800);
            });
          } else {
            textarea.select();
            document.execCommand('copy');
          }
        }
      }, '📋 Copy Full Markdown');

      const dlBtn = makeElement('button', {
        className: 'dr-nav-btn',
        style: { padding: '6px 12px', fontSize: '11.5px', color: '#38bdf8', borderColor: '#38bdf866' },
        onclick: () => {
          const blob = new Blob([textarea.value], { type: 'text/markdown;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'RobBrown_Full_Outlier_Evidence_Dossier.md';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      }, '💾 Download .md');

      const outboxBtn = makeElement('button', {
        className: 'dr-nav-btn',
        style: { padding: '6px 12px', fontSize: '11.5px', color: '#d2a8ff', borderColor: '#8257e588' },
        onclick: () => {
          if (typeof CadPlanItemNotes !== 'undefined' && typeof CadPlanItemNotes.dispatchToOutbox === 'function') {
            CadPlanItemNotes.dispatchToOutbox('Rob Brown — Complete Outlier Evidence Dossier (All Full Chats)', textarea.value);
            outboxBtn.textContent = '✓ Sent to Outbox!';
            setTimeout(() => { outboxBtn.textContent = '📤 Send to Outbox'; }, 1800);
          } else {
            navigator.clipboard?.writeText(textarea.value);
          }
        }
      }, '📤 Send to Outbox');

      const footer = makeElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }
      }, [
        makeElement('span', { style: { fontSize: '11px', color: '#94a3b8' } }, 'Includes every full verbatim AI transcript (Gemini Neon $20B + all 6 archived chats) + pre-web magazine & Aardvark proof.'),
        makeElement('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } }, [outboxBtn, dlBtn, copyBtn])
      ]);

      wrap.append(controlsRow, textarea, footer);
      refresh();

      if (typeof UITools !== 'undefined' && typeof UITools.makeDialog === 'function') {
        const dlgW = Math.min(820, window.innerWidth - 20);
        const dlgH = Math.min(580, window.innerHeight - 36);
        return UITools.makeDialog({
          title: '📤 Export Full Outlier Evidence Dossier (All Verbatim Chats & Proof)',
          size: [dlgW, dlgH],
          position: [Math.max(10, Math.floor((window.innerWidth - dlgW) / 2)), Math.max(18, Math.floor((window.innerHeight - dlgH) / 2))],
          contentElement: wrap,
          appendTo: document.body
        });
      }
      navigator.clipboard?.writeText(textarea.value);
      return null;
    }
}

globalThis.CadLlmValuationCaseBrief = CadLlmValuationCaseBrief;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationCaseBrief;
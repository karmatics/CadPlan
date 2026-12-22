class CadOriginsContent {
  static getMeta() {
    return {
      kicker: 'Personal Provenance & Strategic Horizon',
      title: 'My Story: AccuDraw, Bentley, and the New Frontier',
      subtitle: 'How inventing AccuDraw in the 1990s shaped CAD history, the subtle parallel to Bentley’s early success, and how agentic AI opens up the next chapter.'
    };
  }

  static manifest() {
      return [
        {
          section: 'provenance',
          partLabel: 'Chapter 1 • Origins',
          title: 'From Ergoman (1986) to AccuDraw & SmartLine (1995)',
          blocks: [
            { id: 'comp_origins_graphic', type: 'component', component: 'CadOriginsGraphicComponent' },
            { id: 'p_rob_ergoman_origin', type: 'p' },
            { id: 'p_rob_intro_1', type: 'p' },
            { id: 'p_rob_intro_2', type: 'p' },
            { id: 'sidebar_patent_milestone', type: 'sidebar', kicker: 'Intellectual Property', title: 'US Patent #5,754,182 & The 30-Year Moat' }
          ]
        },
        {
          section: 'playbook',
          partLabel: 'Chapter 1 • Evolution',
          title: 'A Familiar Playbook: From Workstations to the Open Web',
          blocks: [
            { id: 'p_bentley_playbook_1', type: 'p' },
            { id: 'p_bentley_playbook_2', type: 'p' },
            { id: 'sidebar_bentley_relation', type: 'sidebar', kicker: 'Industry Relationship', title: 'A Constructive Relationship & Strategic Leverage' }
          ]
        },
        {
          section: 'modern_tools',
          partLabel: 'Chapter 1 • Catalysts',
          title: 'Agentic AI, Half a Million Lines of Code & The 40-Year Revival',
          blocks: [
            { id: 'p_agentic_power_1', type: 'p' },
            { id: 'p_agentic_power_2', type: 'p' },
            { id: 'sidebar_40_year_arc', type: 'sidebar', kicker: '40-Year Design Arc', title: '1986 Ergoman (Humanscale) → 1995 AccuDraw → 2026 Luno & Three.js' },
            { id: 'quote_origin_verdict', type: 'quote' }
          ]
        }
      ];
    }
  static p_rob_intro_1() {
    return [
      "I'm Rob Brown. In the mid-1990s, while working as a software interface designer at Bentley Systems in Exton, Pennsylvania, I invented AccuDraw and SmartLine. At the time, working in CAD was an exercise in frustration. If you wanted to draw precisely on a computer, you were forced to type repetitive command-line coordinate codes—like DX=10.5, DL=4.25, or @distance<angle—or construct disposable scratch lines just to snap to an intersection and delete them later. The mouse gave you visual rubber-banding, but was imprecise. The keyboard gave you precision, but typing coordinates wasn't drawing."
    ];
  }

  static p_rob_intro_2() {
            return [
              "I taught myself MDL programming because I knew there had to be a better way: a way to let the keyboard and mouse work together as a seamless team. Prior to joining Bentley in 1994, I invented the concepts behind AccuDraw while working on **Modelbox** at Intergraph, where I was the sole inventor on an earlier dynamic constraint patent (**US Patent #5,461,709**).",
              "When moving to Bentley (where I worked from 1994 to 1997), I had to work around my own Intergraph patent so the new system was completely clean and unencumbered. Rather than relying on passive element inferencing, I built an active, floating compass that stayed right under the cursor, watched mouse movement, and locked onto drawing axes with single keystrokes without needing the Enter key. Alongside AccuDraw, I built **SmartLine** and the dynamic on-canvas **3D view controls** that let drafters reorient construction planes in mid-stroke.",
              "That work became Bentley Systems' earliest patent filings (**US Patent #5,754,182** and **US Patent #5,784,068**, sole inventor: Robert J. Brown). It defined the drafting experience of MicroStation 95, PowerDraft, and every release since—and remarkably, AccuDraw, SmartLine, and the view controls have **hardly been updated since 1997**. What surprised even me recently is what happens when you ask modern AI systems neutrally (without giving my name) how much that work mattered to Bentley Systems—they independently converge on some wild multi-billion-dollar estimates. I'm not claiming any exact dollar figure, just that you can't get them to say anything like that about just anyone; if you're skeptical, see the [~$20B Non-Market Value Documentary (Gemini Neon)](#non-market-20b), [For the Skeptics (Live Google Video & Self-Test)](#llm-valuation), and the original [1995–1996 Magazine Articles](#historical-archive)."
            ];
          }
  static sidebar_patent_milestone() {
          return [
            "Historical Provenance, Modelbox Workaround & Patents:\n" +
            "• US Patent #5,461,709 (Intergraph Corporation — Modelbox):\n" +
            "  - Issued Oct 24, 1995 (conceived while at Intergraph; sole inventor: Robert J. Brown).\n" +
            "  - Originated the Modelbox dynamic constraint and graphical alignment concepts (alongside early curve-drawing ideas that later inspired CurveDraw).\n" +
            "• The 1994–1997 Bentley Workaround & Patents (#5,754,182 & #5,784,068):\n" +
            "  - US Patent #5,754,182 (Filed Jan 19, 1995; Issued May 19, 1998) & US Patent #5,784,068 (Assigned Oct 2, 1996). Sole inventor: Robert J. Brown.\n" +
            "  - When transitioning to Bentley in 1994, Brown designed around his own Intergraph patent by creating an active, kinetic floating orientation frame (AccuDraw), SmartLine, dynamic on-canvas 3D view controls, and single-keystroke shortcuts.\n" +
            "  - Provided Bentley Systems with clean, unencumbered, sole-inventor IP—and the core interaction model has remained virtually untouched for 30+ years.\n" +
            "• Enterprise Value & Independent AI Record:\n" +
            "  - Unprimed AI analyses (Google Search-grounded Gemini & Anthropic Claude) independently estimate **$2B–$8B+** in long-term enterprise value impact.\n" +
            "  - For the full side-by-side record, blind control test, expandable transcripts, and original shared chat links, see [Side Record: Independent AI & Patent Valuation](#llm-valuation).\n" +
            "• Current Status: These foundational patents have completed their 20-year statutory terms, placing the core compass mathematics cleanly into the public domain."
          ];
        }
  static p_bentley_playbook_1() {
    return [
      "There is a fascinating historical parallel to what I am doing today. Back in the 1980s, Intergraph dominated high-end infrastructure CAD on proprietary Unix graphics workstations that cost tens of thousands of dollars. Bentley Systems built its initial success through a brilliant technological transition: they made software that allowed those same Intergraph IGDS workflows and files to run smoothly on standard, inexpensive personal computers. They didn't destroy Intergraph; they expanded the entire market by making powerful CAD accessible on commodity PC hardware."
    ];
  }

  static p_bentley_playbook_2() {
      return [
        "Today, a similar shift is underway, but with a critical distinction: **I am not positioning myself as bringing another AutoCAD clone to market**. Clones already exist (like CADCraft and various DWG viewers). What I am creating is the **superpower plugin layer on top of them** that makes them extraordinarily capable in 3D.",
        "What we are demonstrating is that an everyday drafter can sketch a 2D profile using standard AutoCAD conventions, immediately lift it into 3D with the AccuDraw floating compass, and then save it right back into standard 3D and 2D DXF/DWG format so that standard AutoCAD or MicroStation opens it losslessly. People who already know AutoCAD can use this with zero friction—even though I don't personally know the internal mechanics of AutoCAD, the open-source tools and AI handle the AutoCAD plumbing, while I supply the 3D spatial interaction engine that makes it magical."
      ];
    }
  static sidebar_bentley_relation() {
      return [
        "Industry Leverage & The Audience Capture Strategy:\n" +
        "• Capturing the Migration Wave: Legacy CAD companies live in fear of losing their captive audience. Users are already eager to escape $10,000/seat subscriptions. By offering a familiar AutoCAD-compatible baseline and gifting AccuDraw openly, we capture the audience that was ready to leave anyway.\n" +
        "• The Inventor's Giveaway: This is not just another generic clone; it is an open-source gift from the original inventor of AccuDraw himself, creating immense strategic leverage.\n" +
        "• Constructive Relations: While maintaining respect for Ray Bentley and what Bentley Systems built, this project demonstrates that the AccuDraw paradigm thrives on open web standards. It provides a credible, agile alternative that keeps the entire industry on its toes."
      ];
    }
  static p_agentic_power_1() {
    return [
      "What makes this moment uniquely exciting is agentic AI. In the 1990s, building a new CAD platform required an army of specialized graphics programmers, compilers, and years of manual coding. Today, using modern LLMs and my local Luno workspace environment, I can prototype, refactor, and audit complex mathematical engines at a speed that simply wasn't possible before."
    ];
  }

  static p_agentic_power_2() {
      return [
        "Over the past year alone, using **Luno** and this living documentation architecture, I have produced roughly **half a million lines of code**—not by typing every line by hand, of course, but by directing LLMs through tight architectural specifications, surgical method patches, and interactive 3D feedback.",
        "In a matter of weeks, I built `accuCad`, revived **Ergoman** as a composable Three.js `Human` system with IK and cross-rig animation retargeting, wired freeform Three.js worlds with `.glb` alteration wrappers and gravity seating, and built the drawstring `CurveDraw` engine. The barrier to entry has collapsed: a single industrial designer and spatial UX architect can now build and test an entire ecosystem from first principles."
      ];
    }
  static quote_origin_verdict() {
    return [
      "Bentley broadened the CAD world thirty years ago by bringing workstation power to the PC. Today, expired patents and agentic AI allow me to bring that same drafting freedom to the open web."
    ];
  }

  static p_rob_ergoman_origin() {
      return [
        "My path into CAD ergonomics actually started years before AccuDraw. From **1986 to 1988**, while I was in industrial design school, I worked as a co-op in the Industrial Design Department at **Intergraph** and built **Ergoman**—an articulated 3D human-factors model grounded in **Henry Dreyfuss Associates' *Humanscale*** anthropometric guides. Ergoman circulated so widely around Intergraph that it became my first claim to fame and was the main reason Intergraph hired me full-time in **1990**.",
        "Nearly forty years later, I am picking that human-modeling thread back up in Three.js (`Human`). What is remarkable about combining that industrial-design foundation with modern AI is how far it goes: I can feed external human models and motion clips (like a **Samba dance** animation) into the pipeline and retarget them cleanly onto any of our human rigs—an extraordinary leap from the static anthropometric mannequins of the 1980s."
      ];
    }

  static sidebar_40_year_arc() {
      return [
        "The 40-Year Human-Factors & Spatial UX Continuum:\n" +
        "• 1986–1988 (Intergraph Co-op): Built **Ergoman** from Henry Dreyfuss Associates' *Humanscale* while in industrial design school.\n" +
        "• 1990–1993 (Intergraph Full-Time): Hired largely on Ergoman's circulation; conceived Modelbox dynamic constraints (US Patent #5,371,845) and early curve ideas.\n" +
        "• 1994–1997 (Bentley Systems): Engineered around Intergraph patent to invent **AccuDraw**, **SmartLine**, and **3D View Controls** (US Patents #5,754,182 & #5,784,068)—generating a multi-billion dollar moat barely updated since 1997.\n" +
        "• 2025–2026 (Luno + Three.js + AI): Built Luno (~500,000 lines of LLM-co-authored code in a year), reviving Ergoman (`Human` + Samba/IK retargeting), freeform GLB+code 3D worlds with gravity seating, and drawstring 2D curves."
      ];
    }
}

globalThis.CadOriginsContent = CadOriginsContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadOriginsContent;
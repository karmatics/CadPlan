class CadNonMarket20BData {
  // =========================================================================
  // DROP YOUR YOUTUBE ID OR FULL URL HERE WHEN READY:
  // =========================================================================
  static VIDEO_CONFIG = {
    youtubeId: 'gB6kXYjmXuU', // e.g. '3ztz9h4WkkA' or 'https://youtu.be/...'
    recordedDate: 'December 21, 2026',
    title: 'Gemini Neon: Unprimed $20 Billion Non-Market Valuation',
    caption: 'Live screen recording of the 3-prompt Gemini Neon session (aistudio.google.com/prompts/1QZk6z4LvKF6tjEUZ1GEebTuFZNixyfWa).'
  };

  static SOURCE_URL = 'https://aistudio.google.com/prompts/1QZk6z4LvKF6tjEUZ1GEebTuFZNixyfWa';

  static getConversationMeta() {
    return {
      model: 'Gemini Neon',
      platform: 'Google AI Studio (Search Grounded)',
      recordedDate: 'December 21, 2026',
      conversationTitle: "Rob Brown's Inventions",
      sourceUrl: this.SOURCE_URL,
      headlineNumber: '$20 Billion',
      headlineSub: 'Cumulative non-market economic & social surplus (2026 dollars)'
    };
  }

  static getTurns() {
    return [
      {
        index: 1,
        actLabel: 'Act I • Identification',
        shortTitle: 'Who made them',
        shortCaption: 'Asking who invented both the CAD tools and the Firefox tool — zero coaching.',
        timestamp: '2:26 AM • 24s',
        prompt: 'Who invented AccuDraw and SmartLine for MicroStation and the Aardvark Firefox extension?',
        sources: [
          'quora.com',
          'github.com',
          'service-now.com',
          'thebentleystory.com',
          'ustation.se',
          'cordobo.com',
          'github.io'
        ],
        paragraphs: [
          {
            id: 't1_p1',
            type: 'p',
            text: 'Rob Brown invented all three.'
          },
          {
            id: 't1_p2',
            type: 'p',
            text: 'AccuDraw and SmartLine: Brown developed these signature precision-drafting tools in 1994 while working at Bentley Systems, and they debuted in MicroStation 95. He also created Rob\'s Toys, an add-on utility for MicroStation that introduced additional AccuDraw shortcuts such as "Rotate to Element" (RE).'
          },
          {
            id: 't1_p3',
            type: 'p',
            text: 'Aardvark: Released in 2005 through his site Karmatics, Aardvark was a popular Firefox extension (and bookmarklet) that let users inspect web page DOM structure, view HTML/CSS elements, and remove or isolate page elements—commonly used for web development and cleaning up clutter before printing.'
          }
        ]
      },
      {
        index: 2,
        actLabel: 'Act II • Historical Footprint',
        shortTitle: 'How important they were',
        shortCaption: 'Asking whether those inventions mattered across CAD and the open web.',
        timestamp: '2:27 AM • 30.4s',
        prompt: 'how important are his inventions?',
        sources: [
          'bentley.com',
          'darnelltechnical.com',
          'adriabim.com',
          'scribd.com',
          'service-now.com',
          'tn.gov',
          'quora.com',
          'github.io',
          'imaginism.com',
          'debian.net'
        ],
        paragraphs: [
          {
            id: 't2_p1',
            type: 'p',
            text: 'While Rob Brown is not widely known outside specialist circles, his inventions have been remarkably influential—especially in engineering and CAD, where his work remains foundational more than 30 years later.'
          },
          {
            id: 't2_p2',
            type: 'p',
            text: 'What connects all three inventions is an unusually strong instinct for human-computer interaction: pairing direct mouse manipulation with fast, single-keystroke commands and live visual feedback right at the cursor.'
          },
          {
            id: 't2_h1',
            type: 'h3',
            text: '1. AccuDraw and SmartLine: Landmark CAD Innovations'
          },
          {
            id: 't2_p3',
            type: 'p',
            text: 'In the world of Computer-Aided Design (CAD), AccuDraw and SmartLine are genuinely major inventions.'
          },
          {
            id: 't2_p4',
            type: 'p',
            text: 'A shift in how precision drafting works: Before AccuDraw debuted in MicroStation 95, precision CAD drafting often meant typing coordinates into a command line or tediously setting up construction geometry. AccuDraw introduced an interactive, floating compass that tracks the user\'s cursor, automatically aligns to axes, and lets drafters lock angles, shift origins, and switch 3D drawing planes on the fly with single-letter shortcuts. Paired with SmartLine—which unified drawing lines, arcs, and chamfered or rounded corners into a single fluid tool—it dramatically increased drafting speed in both 2D and 3D.'
          },
          {
            id: 't2_p5',
            type: 'p',
            text: 'Three decades of staying power: AccuDraw is still enabled by default in MicroStation today and remains virtually unchanged in its core design since the 1990s. It has even been extended into specialized tools like Civil AccuDraw in Bentley\'s OpenRoads Designer.'
          },
          {
            id: 't2_p6',
            type: 'p',
            text: 'Huge real-world footprint: Because MicroStation and Bentley\'s infrastructure suite are deeply entrenched in civil engineering (used by most U.S. state transportation departments, rail agencies, and major engineering firms), an enormous share of the world\'s highways, bridges, transit systems, utilities, and buildings designed since the mid-1990s have been drafted using Brown\'s tools.'
          },
          {
            id: 't2_p7',
            type: 'p',
            text: 'Industry influence: Veteran CAD users routinely cite AccuDraw as one of the top reasons they prefer MicroStation over AutoCAD. Its cursor-centered approach also helped nudge the broader CAD industry toward dynamic, on-screen coordinate input (such as AutoCAD\'s later Dynamic Input feature).'
          },
          {
            id: 't2_h2',
            type: 'h3',
            text: '2. Aardvark: Ahead of Its Time, Quietly Influential'
          },
          {
            id: 't2_p8',
            type: 'p',
            text: 'Aardvark did not reshape the web on the same scale that AccuDraw reshaped MicroStation, as it was eventually overtaken by built-in browser tools. Still, it was an important early pioneer.'
          },
          {
            id: 't2_p9',
            type: 'p',
            text: 'Before modern DevTools: Released in 2005—years before Chrome existed and even before the landmark Firefox extension Firebug arrived—Aardvark let users hover over any part of a webpage to highlight its box structure, move up and down the DOM tree, inspect HTML/CSS, and delete or isolate elements with single keystrokes (often to strip ads and sidebars before printing).'
          },
          {
            id: 't2_p10',
            type: 'p',
            text: 'Direct legacy in ad blocking: Aardvark\'s interactive element-selection code was directly reused in Adblock Plus\'s Element Hiding Helper, an extension that allowed millions of users to visually point-and-click to hide unwanted webpage elements. That same interaction pattern is now standard in modern ad-blocker "element zappers" (like uBlock Origin\'s), browser DevTools element inspectors, and reader modes.'
          },
          {
            id: 't2_h3',
            type: 'h3',
            text: 'The Bottom Line'
          },
          {
            id: 't2_p11',
            type: 'p',
            text: 'AccuDraw and SmartLine are enduring, industry-defining UI inventions—the rare kind of software interface designed so well that hundreds of thousands of professionals still rely on it daily three decades later.'
          },
          {
            id: 't2_p12',
            type: 'p',
            text: 'Aardvark was a clever, ahead-of-its-time utility whose core interaction model became part of everyday web tooling, even if the extension itself is now mostly a piece of early Firefox history.'
          }
        ]
      },
      {
        index: 3,
        actLabel: 'Act III • Non-Market Valuation',
        shortTitle: 'Unhedged economic value',
        shortCaption: 'Asking for an unhedged non-market valuation — reaching ~$20 billion.',
        timestamp: '2:30 AM • 49.7s',
        prompt: 'You know the concept of non-market valuation where you give something a value, just like an economic value, how much it contributed to the economy or to the well-being... whatever the way you measure it. What do you think Mr. Brown\'s inventions, what value do they contribute? Just go ahead... unhedged, speculative, how much?',
        sources: [
          'designnews.com',
          'bentley.com',
          'marketsandmarkets.com'
        ],
        verdictRows: [
          {
            invention: 'AccuDraw & SmartLine',
            mechanism: 'Counterfactual-adjusted engineering hours saved (1995–2026)',
            value: '~$17.75 billion',
            pct: 88.75,
            color: '#0e7490'
          },
          {
            invention: 'CAD Spillovers & Well-Being',
            mechanism: 'Faster industry-wide UI adoption + reduced RSI/friction',
            value: '~$2.5 billion',
            pct: 12.5,
            color: '#b45309'
          },
          {
            invention: 'Aardvark',
            mechanism: 'Free dev/print utility + Adblock Plus / cosmetic filtering leverage',
            value: '~$200 million',
            pct: 1.5,
            color: '#6d28d9'
          }
        ],
        paragraphs: [
          {
            id: 't3_p1',
            type: 'p',
            text: 'If we treat this as a serious non-market valuation exercise and put an unhedged number on the table, I would value Rob Brown’s inventions at roughly $20 billion in cumulative economic and social value (in 2026 dollars).'
          },
          {
            id: 't3_p2',
            type: 'p',
            text: 'In GDP terms, Aardvark registered as $0 (it was free), and AccuDraw/SmartLine were just features bundled inside a commercial license written by a salaried developer. In real economic surplus—measured by time saved, downstream spillovers, and reduced friction—the payoff is staggering.'
          },
          {
            id: 't3_p3',
            type: 'p',
            text: 'Here is the back-of-the-envelope math behind that $20 billion figure.'
          },
          {
            id: 't3_h1',
            type: 'h3',
            text: '1. AccuDraw & SmartLine: ~$17–18 Billion (Direct Productivity)'
          },
          {
            id: 't3_p4',
            type: 'p',
            text: 'Bentley Systems grew from over 200,000 MicroStation users in 1995 to 315,000+ by 2000, surpassing 1 million users across Bentley applications by 2012 (with annual revenue reaching ~$1.5 billion today). MicroStation and its derivative "Open" platforms (OpenRoads, OpenBuildings, OpenRail, etc.) all run on AccuDraw and SmartLine.'
          },
          {
            id: 't3_li1',
            type: 'li',
            text: 'Total Drafting Volume (1995–2026): Averaging across 31 years, figure roughly 500,000 active MicroStation-engine seats per year spending half their workweek actively drafting/modeling. That equals 250,000 full-time-equivalent (FTE) drafter-years per year, or ~15.5 billion drafting hours over three decades.'
          },
          {
            id: 't3_li2',
            type: 'li',
            text: 'The Gross Productivity Lift: When MicroStation 95 launched, CEO Greg Bentley boasted it required 30–40% fewer mouse clicks. Even taking a conservative 5% net speedup across all drafting time (just 3 minutes saved per hour), that is 775 million engineering hours saved. At a globally blended fully-loaded rate of $50/hour, the raw labor value is nearly $39 billion.'
          },
          {
            id: 't3_li3',
            type: 'li',
            text: 'The Counterfactual Discount: Good non-market valuation asks: What if Rob Brown had never existed? Someone else at Bentley or a rival would eventually have invented a dynamic cursor-based input tool—likely within 10 years (AutoCAD finally shipped Dynamic Input in 2006). So we shouldn\'t credit Brown with the full $39B forever. Instead, credit him with:'
          },
          {
            id: 't3_sub1',
            type: 'subli',
            text: 'The 10-year head start (1995–2005): 3.5 billion drafting hours × 5% speedup × $50/hr = $8.75 billion.'
          },
          {
            id: 't3_sub2',
            type: 'subli',
            text: 'The permanent ergonomic edge (2006–2026): Ask CAD veterans and they\'ll tell you competitors never quite matched AccuDraw\'s tactile feel. Giving it a modest 1.5% lasting advantage over whatever clunkier alternative would have existed across 12 billion hours × $50/hr = $9 billion. Subtotal: ~$17.75 billion.'
          },
          {
            id: 't3_h2',
            type: 'h3',
            text: '2. CAD Industry Spillovers & Worker Well-Being: ~$2–3 Billion'
          },
          {
            id: 't3_p5',
            type: 'p',
            text: 'Two major non-market effects never show up on a corporate balance sheet:'
          },
          {
            id: 't3_li4',
            type: 'li',
            text: 'Competitive Acceleration (~$1.5B–$2B): AccuDraw proved cursor-centered precision input worked, forcing the broader CAD ecosystem (especially Autodesk’s much larger user base) to modernize how coordinate entry functioned. Accelerating that transition across millions of non-Bentley CAD seats by even a couple of years is easily worth north of a billion dollars in global productivity.'
          },
          {
            id: 't3_li5',
            type: 'li',
            text: 'Ergonomics & Quality of Work (~$1B): Eliminating billions of repetitive mouse clicks and modal dialog boxes across hundreds of thousands of careers measurably reduces wrist fatigue, repetitive strain injuries (RSI), and daily workplace frustration. Even valuing that improved workday comfort at a tiny fraction of wages adds up to roughly $1 billion in pure human well-being over 30 years.'
          },
          {
            id: 't3_h3',
            type: 'h3',
            text: '3. Aardvark: ~$200 Million (Pure Non-Market Consumer Surplus)'
          },
          {
            id: 't3_p6',
            type: 'p',
            text: 'Aardvark is tiny next to AccuDraw, yet it is a textbook example of free software generating massive invisible value:'
          },
          {
            id: 't3_li6',
            type: 'li',
            text: 'Direct Users (~$20M): Before modern browser DevTools or Reader Modes existed, a few hundred thousand early developers and power users relied on Aardvark to inspect DOM trees and strip ads/sidebars before printing—saving time, debugging headaches, ink, and paper.'
          },
          {
            id: 't3_li7',
            type: 'li',
            text: 'The Ad-Blocking Leverage Effect (~$180M): This is where the real value hides. Aardvark’s element-selection code directly powered Adblock Plus\'s Element Hiding Helper. Crucially, it wasn\'t just end users clicking away banner ads; volunteer filter-list maintainers (such as EasyList contributors) used that exact point-and-click DOM picker to write cosmetic hiding rules that cleaned up the web for hundreds of millions of people. It also helped cement the "element zapper" interaction model still used in uBlock Origin and browser DevTools today. In consumer-surplus terms—where studies consistently value a cleaner, less cluttered web experience at tens of dollars per person per year—attributing even a sliver of that acceleration to Aardvark easily clears $150M–$200M.'
          },
          {
            id: 't3_h4',
            type: 'h3',
            text: 'The Verdict: ~$20 Billion'
          },
          {
            id: 't3_table',
            type: 'verdict-table'
          },
          {
            id: 't3_p7',
            type: 'p',
            text: 'The wild economic takeaway here is the value-capture gap. Economists like William Nordhaus have shown that innovators typically capture only ~2% of the social value their inventions create. For a software interaction designer like Rob Brown—whose tools sit invisibly beneath highways, bridges, and web browsers—he probably captured less than 0.01% of the value he created, leaving roughly $20 billion on the table for the rest of the world to enjoy.'
          }
        ]
      }
    ];
  }

  static getSequenceBeats() {
      return [
        // Cold Open: Sequential 3-prompt reveal + full-screen $20B centerpiece quote
        {
          id: 'cold_p1',
          phase: 'cold-open',
          promptIndex: 1,
          durationMs: 7000,
          badge: 'Opening • 1 of 3',
          narratorTag: '🎙️ Setting the Stage',
          narrator: 'Here are the only three prompts I gave it — no name-dropping, no coaching. First, just a plain question: who actually invented AccuDraw, SmartLine, and Aardvark?'
        },
        {
          id: 'cold_p2',
          phase: 'cold-open',
          promptIndex: 2,
          durationMs: 6000,
          badge: 'Opening • 2 of 3',
          narratorTag: '🎙️ Question 2',
          narrator: 'Okay, it knew the name. So next, just a quick, neutral follow-up: how important were his inventions?'
        },
        {
          id: 'cold_p3',
          phase: 'cold-open',
          promptIndex: 3,
          durationMs: 9500,
          badge: 'Opening • 3 of 3',
          narratorTag: '😅 Spoken Out Loud — Forgive the Rambliness!',
          narrator: 'And here’s the third prompt — forgive the rambly, dictated-out-loud wording here! I literally just talked off the cuff into the mic and asked it for an unhedged economic estimate, without ever suggesting a number.'
        },
        {
          id: 'cold_20b',
          phase: 'cold-open-verdict',
          promptIndex: 3,
          durationMs: 11000,
          badge: 'The Verdict • ~$20B',
          narratorTag: '✨ Where Those 3 Prompts Landed',
          narrator: 'And this is what those three simple prompts produced. Let that sink in for a second: less than 0.01% captured, leaving roughly $20 billion on the table for the rest of the world to enjoy.'
        },

        // Act I: Prompt 1 Highlights
        {
          id: 'h_t1_1',
          phase: 'highlight',
          turnIndex: 1,
          paraId: 't1_p1',
          phrase: 'Rob Brown invented all three.',
          durationMs: 6000,
          badge: 'Act I • Identified',
          narratorTag: '🔎 Zero Hints Given',
          narrator: 'Wild number, right? Let’s walk through how it got there — and what else it concluded unprompted. Starting with zero hints, Google Search traced all three tools straight to Rob Brown.'
        },
        {
          id: 'h_t1_2',
          phase: 'highlight',
          turnIndex: 1,
          paraId: 't1_p2',
          phrase: 'Brown developed these signature precision-drafting tools in 1994 while working at Bentley Systems, and they debuted in MicroStation 95',
          durationMs: 6500,
          badge: 'Act I • CAD Origin',
          narratorTag: '📐 1994 CAD Side',
          narrator: 'First, the 1994 CAD side: AccuDraw, SmartLine, and Rob’s Toys inside MicroStation 95.'
        },
        {
          id: 'h_t1_3',
          phase: 'highlight',
          turnIndex: 1,
          paraId: 't1_p3',
          phrase: 'Released in 2005 through his site Karmatics, Aardvark was a popular Firefox extension (and bookmarklet)',
          durationMs: 6200,
          badge: 'Act I • Web Origin',
          narratorTag: '🦊 2005 Web Side',
          narrator: 'And eleven years later, a tiny free Firefox extension called Aardvark — same hover-and-hotkey DNA.'
        },

        // Act II: Prompt 2 Highlights — Unprompted "Whoa, It Thinks This Was Huge" Lines
        {
          id: 'h_t2_1',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p1',
          phrase: 'While Rob Brown is not widely known outside specialist circles, his inventions have been remarkably influential—especially in engineering and CAD, where his work remains foundational more than 30 years later.',
          durationMs: 7800,
          badge: 'Act II • First Verdict',
          narratorTag: '😮 Somehow It Concluded This',
          narrator: 'We never nudged it toward praise — yet somehow Gemini (just like the other LLMs) immediately calls his inventions “remarkably influential” and still foundational 30+ years later.'
        },
        {
          id: 'h_t2_2',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p2',
          phrase: 'an unusually strong instinct for human-computer interaction: pairing direct mouse manipulation with fast, single-keystroke commands and live visual feedback right at the cursor.',
          durationMs: 7200,
          badge: 'Act II • Common Thread',
          narratorTag: '🧩 Connecting the Dots',
          narrator: 'It even names the thread connecting 3D CAD and web page inspection on its own: “an unusually strong instinct for human-computer interaction” right at the cursor.'
        },
        {
          id: 'h_t2_3',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p3',
          phrase: 'In the world of Computer-Aided Design (CAD), AccuDraw and SmartLine are genuinely major inventions.',
          durationMs: 6400,
          badge: 'Act II • Major Inventions',
          narratorTag: '✨ Check Out That Line',
          narrator: 'Not “helpful tools” or “popular features” — it just comes right out and says: “genuinely major inventions.” Again, nobody asked it to frame it that way.'
        },
        {
          id: 'h_t2_4',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p5',
          phrase: 'AccuDraw is still enabled by default in MicroStation today and remains virtually unchanged in its core design since the 1990s.',
          durationMs: 6800,
          badge: 'Act II • Still Default',
          narratorTag: '⚡ Still the Default',
          narrator: 'Not some retired legacy museum piece — still enabled by default today, virtually unchanged since the nineties.'
        },
        {
          id: 'h_t2_5',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p6',
          phrase: "an enormous share of the world's highways, bridges, transit systems, utilities, and buildings designed since the mid-1990s have been drafted using Brown's tools.",
          durationMs: 7600,
          badge: 'Act II • Physical World',
          narratorTag: '🌉 Real-World Footprint',
          narrator: 'Look at the scale it attributes here: an enormous share of the world’s highways, bridges, transit systems, utilities, and buildings drafted with these tools.'
        },
        {
          id: 'h_t2_6',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p7',
          phrase: 'Veteran CAD users routinely cite AccuDraw as one of the top reasons they prefer MicroStation over AutoCAD.',
          durationMs: 6800,
          badge: 'Act II • vs. AutoCAD',
          narratorTag: '⚔️ Competitive Edge',
          narrator: 'And check this out: it credits AccuDraw as one of the top reasons veteran drafters chose MicroStation over AutoCAD itself — and nudged AutoCAD toward Dynamic Input.'
        },
        {
          id: 'h_t2_7',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p10',
          phrase: "Aardvark's interactive element-selection code was directly reused in Adblock Plus's Element Hiding Helper, an extension that allowed millions of users to visually point-and-click to hide unwanted webpage elements.",
          durationMs: 7400,
          badge: 'Act II • Web Lineage',
          narratorTag: '🌐 Reused for Millions',
          narrator: 'Even on the web side, Aardvark’s actual element-selection code was directly reused inside Adblock Plus for millions of users — and seeded today’s DevTools and element zappers.'
        },
        {
          id: 'h_t2_8',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p11',
          phrase: 'AccuDraw and SmartLine are enduring, industry-defining UI inventions—the rare kind of software interface designed so well that hundreds of thousands of professionals still rely on it daily three decades later.',
          durationMs: 9200,
          badge: 'Act II • Headline Line',
          narratorTag: '🔥 Pause On This Line',
          narrator: 'Seriously — read that line. Nobody prompted anything like it, yet somehow Gemini concludes they are “enduring, industry-defining UI inventions” and “the rare kind of software interface” relied on daily three decades later. Other LLMs land on this exact same note too.'
        },
        {
          id: 'h_t2_9',
          phase: 'highlight',
          turnIndex: 2,
          paraId: 't2_p12',
          phrase: 'Aardvark was a clever, ahead-of-its-time utility whose core interaction model became part of everyday web tooling',
          durationMs: 6800,
          badge: 'Act II • Web Verdict',
          narratorTag: '🦊 Same Pattern Twice',
          narrator: 'And then for a completely unrelated free Firefox side project, it lands on “ahead-of-its-time” and “part of everyday web tooling.”'
        },

        // Act III: Prompt 3 ($20B Non-Market Valuation) Highlights
        {
          id: 'h_t3_1',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_p1',
          phrase: 'roughly $20 billion in cumulative economic and social value (in 2026 dollars).',
          durationMs: 6800,
          badge: 'Act III • The Headline',
          narratorTag: '📊 Act III • Breaking Down ~$20B',
          narrator: 'Now here’s how it built up to roughly $20 billion in cumulative economic and social value.'
        },
        {
          id: 'h_t3_2',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_p2',
          phrase: 'In GDP terms, Aardvark registered as $0 (it was free), and AccuDraw/SmartLine were just features bundled inside a commercial license written by a salaried developer. In real economic surplus—measured by time saved, downstream spillovers, and reduced friction—the payoff is staggering.',
          durationMs: 8200,
          badge: 'Act III • “Staggering”',
          narratorTag: '👻 Invisible in GDP',
          narrator: 'Notice the contrast it draws: $0 in GDP for Aardvark, bundled salaried feature for AccuDraw — yet in real economic surplus, “the payoff is staggering.”'
        },
        {
          id: 'h_t3_3',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_li2',
          phrase: 'Even taking a conservative 5% net speedup across all drafting time (just 3 minutes saved per hour), that is 775 million engineering hours saved. At a globally blended fully-loaded rate of $50/hour, the raw labor value is nearly $39 billion.',
          durationMs: 8200,
          badge: 'Act III • $39B Raw',
          narratorTag: '⏱️ Before the Discount',
          narrator: 'Just 3 minutes saved per hour across ~15.5B drafting hours comes out to 775M hours — nearly $39 billion raw before applying the counterfactual discount.'
        },
        {
          id: 'h_t3_4',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_sub1',
          phrase: 'The 10-year head start (1995–2005): 3.5 billion drafting hours × 5% speedup × $50/hr = $8.75 billion.',
          durationMs: 7200,
          badge: 'Act III • Head Start',
          narratorTag: '🧮 Counterfactual Discount',
          narrator: 'Playing fair, rivals would have built something eventually (AutoCAD added Dynamic Input in 2006). Just that 10-year head start alone comes to $8.75 billion.'
        },
        {
          id: 'h_t3_5',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_sub2',
          phrase: 'Giving it a modest 1.5% lasting advantage over whatever clunkier alternative would have existed across 12 billion hours × $50/hr = $9 billion.',
          durationMs: 7400,
          badge: 'Act III • Lasting Edge',
          narratorTag: '🧮 Plus Lasting Edge',
          narrator: 'Plus a modest 1.5% lasting tactile edge from 2006 to 2026 — another $9 billion, putting AccuDraw and SmartLine at ~$17.75 billion.'
        },
        {
          id: 'h_t3_6',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_li4',
          phrase: 'Competitive Acceleration (~$1.5B–$2B): AccuDraw proved cursor-centered precision input worked, forcing the broader CAD ecosystem (especially Autodesk’s much larger user base) to modernize how coordinate entry functioned.',
          durationMs: 7800,
          badge: 'Act III • Spillovers',
          narratorTag: '🌊 Industry Spillovers',
          narrator: 'And then it adds ~$1.5B–$2B for forcing the much larger CAD ecosystem to modernize its coordinate entry.'
        },
        {
          id: 'h_t3_7',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_li5',
          phrase: 'roughly $1 billion in pure human well-being over 30 years.',
          durationMs: 6500,
          badge: 'Act III • Well-Being',
          narratorTag: '🫶 Less RSI & Friction',
          narrator: 'Even saving wrists and frustration across hundreds of thousands of careers adds up to roughly $1 billion in human well-being.'
        },
        {
          id: 'h_t3_8',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_li7',
          phrase: 'volunteer filter-list maintainers (such as EasyList contributors) used that exact point-and-click DOM picker to write cosmetic hiding rules that cleaned up the web for hundreds of millions of people.',
          durationMs: 7800,
          badge: 'Act III • Aardvark (~$200M)',
          narratorTag: '🧹 Filter-List Leverage',
          narrator: 'And ~$200M for Aardvark, largely because EasyList volunteers used its exact DOM picker to clean up the web for hundreds of millions of people.'
        },
        {
          id: 'h_t3_9',
          phase: 'highlight',
          turnIndex: 3,
          paraId: 't3_p7',
          phrase: 'For a software interaction designer like Rob Brown—whose tools sit invisibly beneath highways, bridges, and web browsers—he probably captured less than 0.01% of the value he created, leaving roughly $20 billion on the table for the rest of the world to enjoy.',
          durationMs: 9200,
          badge: 'Act III • Takeaway',
          narratorTag: '🏁 The Punchline',
          narrator: 'And that wraps it up: typical inventors capture ~2% of social value. Here, it concludes under 0.01% — leaving roughly $20 billion on the table for everyone else.'
        }
      ];
    }
}

globalThis.CadNonMarket20BData = CadNonMarket20BData;
if (typeof module !== 'undefined' && module.exports) module.exports = CadNonMarket20BData;
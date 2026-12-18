class CadLlmValuationContent {
  static getMeta() {
    return {
      kicker: 'Side Record',
      title: 'For the Skeptics',
      subtitle: 'No one is claiming an accounting audit proves an exact dollar figure—it\'s just what four different AI systems independently came up with. Here is the one actual claim you can test yourself.'
    };
  }

  static manifest() {
    return [
      {
        section: 'skeptic_challenge',
        partLabel: 'The One Claim',
        title: 'Not Claiming a Dollar Figure—Just This One Test',
        blocks: [
          { id: 'p_val_context_1', type: 'p' }
        ]
      },
      {
        section: 'interactive_evidence_deck',
        partLabel: 'Live Demo, Google Video & Full Archive',
        title: 'Watch It Live, Test It Yourself, and Read All 7 Conversations',
        blocks: [
          { id: 'comp_llm_valuation_showcase', type: 'component', component: 'CadLlmValuationShowcase' }
        ]
      },
      {
        section: 'back_to_story',
        partLabel: 'Navigation',
        title: 'Back to the Main Story',
        blocks: [
          { id: 'p_val_backlink', type: 'p' }
        ]
      }
    ];
  }

  static p_val_context_1() {
    return [
      "First, to be clear: **Rob Brown isn't standing here claiming a specific multi-billion-dollar figure.** Honestly, the numbers surprised him too—it's just what four different AI systems (Google Search AI Mode, Gemini, ChatGPT, and Claude) independently came up with when asked neutrally about AccuDraw and SmartLine, and it's interesting how closely they all agree.",
      "Usually, when someone hears that, the instant reflex is: *'AI just flatters people—you could get it to say that about anyone.'* **That's the one and only claim being made on this page: no, you can't.** None of the chats below started with Rob's name, none told the AI *'this is me,'* and none suggested a big dollar figure like 'billions.' (If you actually tell an AI who you are, it tends to pull back and give a *lower* number, not a higher one.)",
      "So don't get sidetracked arguing about whether a rough counterfactual estimate should be $1.5 billion or $5 billion. **Stick to the original question: can you get an AI to say anything remotely like this about someone else?** Pick any other non-famous person who doesn't have a Wikipedia page—an engineer, a manager, a friend—ask about what they did at their company in a fresh window, and ask the AI to estimate how much value they added. If it only happens for Rob Brown and what he built, and not for other people, that's worth noticing."
    ];
  }

  static p_val_backlink() {
    return [
      "Back to [Chapter 1: My Story & The Playbook](#origins), or jump to the [1995–1996 Magazine Articles & CAD Lore](#historical-archive)."
    ];
  }
}

globalThis.CadLlmValuationContent = CadLlmValuationContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationContent;

globalThis.CadLlmValuationContent = CadLlmValuationContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationContent;

globalThis.CadLlmValuationContent = CadLlmValuationContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationContent;

globalThis.CadLlmValuationContent = CadLlmValuationContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationContent;

globalThis.CadLlmValuationContent = CadLlmValuationContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationContent;

globalThis.CadLlmValuationContent = CadLlmValuationContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationContent;
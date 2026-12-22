class CadLlmValuationContent {

  static getMeta() {
      return {
        kicker: 'Side Record',
        title: 'For the Skeptics',
        subtitle: 'Four AI systems independently estimated $1B–$5B+ in value added from AccuDraw and SmartLine. I am not claiming an exact dollar figure—I am claiming you cannot get them to say this about just anyone.'
      };
    }

  static manifest() {
          return [
            {
              section: 'case_brief_top',
              partLabel: 'Start Here • The Case Upfront',
              title: 'What I Am Claiming, What I Am Not, and How to Prove Me Wrong',
              blocks: [
                { id: 'comp_llm_valuation_case_brief', type: 'component', component: 'CadLlmValuationCaseBrief' }
              ]
            },
            {
              section: 'skeptic_challenge',
              partLabel: 'The Claim (Previous Intro — Kept Below for Comparison)',
              title: 'What the AI Models Said — and the One Thing I Am Actually Claiming',
              blocks: [
                { id: 'comp_llm_valuation_history_banner', type: 'component', component: 'CadLlmValuationHistoryBanner' },
                { id: 'p_val_context_1', type: 'p' }
              ]
            },
            {
              section: 'interactive_evidence_deck',
              partLabel: 'Provided Prompts, Google Video & Archive',
              title: 'The Prompts to Test It Yourself, Google Recording, and All 6 Archived Conversations',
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
            "I have mentioned that four independent AI systems—Gemini (including in plain Google Search), ChatGPT, Claude, and Grok—each estimated that inventing AccuDraw and SmartLine added roughly **$1 billion to $5+ billion** to Bentley Systems' enterprise value and placed my career ROI in the **top 0.01%** of software engineers (roughly 3,000x–4,000x). On **December 19, 2026**, I also recorded a 13-minute walkthrough testing Google's brand-new **Gemini Helium** model live on camera—and running a second, completely separate check on my 2005 **Aardvark Firefox extension**.",
            "To be clear: I am not claiming an LLM audit \"proves\" a multi-billion-dollar figure, and I don't expect anyone to treat an AI estimate as any sort of hard financial proof. What I am claiming is much simpler: **you cannot just get an AI to say anything remotely like this about anyone**, which is something that people have claimed. None of the sessions below started with my name, none told the model \"this is me,\" and none suggested a number like \"billions.\" (In fact, when you tell an AI who you are, it tends to hedge downward, not upward.) They were carefully worded to avoid any sort of bias such as sycophancy.",
            "Oddly enough, the same Gemini Helium model gave my **Aardvark** side project a massive independent estimate too (**$200M–$1.5B** causally attributable, ~$500M central guess, sitting inside a **$50B–$175B** downstream category spanning browser DevTools and visual element-hiding ad blockers)—even though it was a free 29-kilobyte utility completely unrelated to CAD. So I'm not a one-trick pony; the one quiet commonality between them is the same philosophy of hover-and-point with single-keystroke shortcuts.",
            "So rather than debating whether a rough counterfactual estimate should be $1.5 billion or $5 billion (or even as low as $100 million), stick to the one claim you can verify in thirty seconds: **I am an extreme outlier, even measured purely by whether independent AI systems say something like this about my work—let alone twice, for two completely different inventions.** Pick any other non-famous person (let's define that as having no Wikipedia page)—for instance a family member in tech, an engineer, or a manager—and ask a frontier AI in a fresh chat about something that person has done that it might know about, and ask it to estimate how much economic value their work alone added. If you want to show me counter-evidence, I would appreciate it if it was reproducible/provable. See if you can get anything remotely comparable."
          ];
        }

  static p_val_backlink() {
        return [
          "Open the interactive [~$20B Non-Market Value Documentary (Gemini Neon)](#non-market-20b), return to [Chapter 1: My Story & The Playbook](#origins), view the [Original December 18, 2026 Snapshot of This Page](#llm-valuation-dec18), or jump to the [1995–1996 Magazine Articles & CAD Lore](#historical-archive)."
        ];
      }
}

globalThis.CadLlmValuationContent = CadLlmValuationContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadLlmValuationContent;

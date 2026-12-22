class CadNonMarket20BContent {
  static getMeta() {
    return {
      kicker: 'Side Record • Gemini Neon (Dec 21, 2026)',
      title: 'Three Unprimed Questions → $20 Billion Non-Market Value',
      subtitle: 'Interactive documentary walkthrough of the December 21, 2026 Gemini Neon conversation on AccuDraw, SmartLine, and Aardvark.'
    };
  }

  static manifest() {
    return [
      {
        section: 'non_market_20b_stage',
        partLabel: 'Documentary Experience',
        title: 'Three Questions & The $20 Billion Verdict',
        blocks: [
          { id: 'comp_non_market_20b_page', type: 'component', component: 'CadNonMarket20BPage' }
        ]
      }
    ];
  }
}

globalThis.CadNonMarket20BContent = CadNonMarket20BContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadNonMarket20BContent;
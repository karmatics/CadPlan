class CadAccuDrawArchiveContent {
  static getMeta() {
    return {
      kicker: 'Historical Archive • 1995–1996 Primary Publications & CAD Lore',
      title: '1995–1996 Magazine Articles, Press & Invention Archive',
      subtitle: 'Original MicroStation Manager magazine pages (including Rob Brown\'s February 1995 feature and the December 1996 "AccuDreamer" profile), industry press reviews, and the 40-year invention timeline.'
    };
  }

  static manifest() {
    return [
      {
        section: 'archive_intro',
        partLabel: 'Primary Sources',
        title: 'Published Articles, Industry Reviews & Timeline',
        blocks: [
          { id: 'p_archive_intro', type: 'p' },
          { id: 'comp_accudraw_archive', type: 'component', component: 'CadAccuDrawArchiveComponent' }
        ]
      },
      {
        section: 'archive_links',
        partLabel: 'Related Pages',
        title: 'Continue Reading',
        blocks: [
          { id: 'p_archive_links', type: 'p' }
        ]
      }
    ];
  }

  static p_archive_intro() {
    return [
      "Before AI models ever existed, AccuDraw was already written up across CAD magazines, engineering journals, and competing AutoCAD user groups. Below are the original five *MicroStation Manager* magazine pages from February 1995 and December 1996 (including Scott Williams' *\"AccuDreamer\"* profile of Rob Brown on page 56), along with archived industry reviews and the full invention timeline from 1986 to today."
    ];
  }

  static p_archive_links() {
    return [
      "Also see [For the Skeptics (AI Valuation & Test)](#llm-valuation) or jump straight to [Chapter 2: The Squircle Compass](#philosophy) to see AccuDraw running live in 3D."
    ];
  }
}

globalThis.CadAccuDrawArchiveContent = CadAccuDrawArchiveContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadAccuDrawArchiveContent;
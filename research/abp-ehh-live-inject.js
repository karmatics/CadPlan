/* Paste into DevTools Console on https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/ */
(() => {
  if (!document.getElementById("luno-ehh-amo-style")) {
    const st = document.createElement("style");
    st.id = "luno-ehh-amo-style";
    st.textContent = "\n\n  .luno-ehh-bar {\n    display: flex; flex-wrap: wrap; align-items: center; gap: 6px;\n    padding: 8px 12px; margin: 0 0 12px 0;\n    background: #f9f9fb; border: 1px solid #d7d7db; border-radius: 6px;\n    font-family: Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n    font-size: 12px; color: #20123a;\n  }\n  .luno-ehh-bar strong { margin-right: 4px; color: #0c0c0d; }\n  .luno-ehh-pill {\n    background: #fff; border: 1px solid #cfcfd8; border-radius: 999px;\n    padding: 2px 9px; font-size: 11.5px; color: #363959; cursor: pointer;\n    line-height: 1.5;\n  }\n  .luno-ehh-pill:hover { border-color: #0060df; color: #0060df; }\n  .luno-ehh-pill.active { background: #0060df; border-color: #0060df; color: #fff; font-weight: 600; }\n  .luno-ehh-reset {\n    margin-left: auto; background: none; border: none; padding: 2px 6px;\n    font-size: 11.5px; color: #5b5b66; cursor: pointer; text-decoration: underline;\n    display: none;\n  }\n  .luno-ehh-reset:hover { color: #0060df; }\n  .luno-ehh-count { font-size: 11.5px; color: #5b5b66; margin-left: 4px; }\n  .luno-ehh-review-item { position: relative; }\n  .luno-ehh-review-item.is-pinned {\n    box-shadow: inset 3px 0 0 #0060df;\n    background: rgba(0, 96, 223, 0.03);\n  }\n  .luno-ehh-push-top {\n    position: absolute; top: 8px; right: 8px; z-index: 5;\n    width: 22px; height: 22px; padding: 0;\n    border-radius: 4px; border: 1px solid transparent;\n    background: transparent; color: #9c9ca6;\n    font-size: 13px; line-height: 1; cursor: pointer;\n    opacity: 0.42; transition: opacity 120ms ease, color 120ms ease, background 120ms ease, border-color 120ms ease;\n    display: inline-flex; align-items: center; justify-content: center;\n  }\n  .luno-ehh-review-item:hover .luno-ehh-push-top { opacity: 0.85; }\n  .luno-ehh-push-top:hover {\n    opacity: 1 !important; color: #0060df;\n    background: rgba(0, 96, 223, 0.08); border-color: rgba(0, 96, 223, 0.28);\n  }\n  .luno-ehh-review-item.is-pinned .luno-ehh-push-top {\n    color: #0060df; opacity: 0.78;\n  }\n  .luno-ehh-mark {\n    background: #fff3a3; color: #111; padding: 0 2px; border-radius: 2px;\n  }\n  .luno-ehh-aardvark-flag {\n    display: inline-block; margin-left: 6px; padding: 0 6px;\n    border-radius: 999px; font-size: 10.5px; font-weight: 600;\n    background: #fff0c2; color: #7a4b00; border: 1px solid #f0c05a;\n  }\n";
    document.head.appendChild(st);
  }
})();

(() => {
  const DATA = {"addonSlug":"adblock-plus","addonId":1865,"crawledAt":"2026-12-21T06:12:20.504Z","filterUsed":"without_empty_body","apiCount":3267,"pageCount":66,"pageSize":50,"totalReviewsScanned":3267,"nonEmptyScanned":3262,"failedPages":[],"counts":{"allMatched":33,"primary":27,"related":6,"exactHelper":16,"mentionsAardvark":1},"matches":[{"id":2117400,"tier":"related","tags":["related-element-hide"],"user":"Fractal Kaleidoscope Spiral","score":1,"created":"2024-09-21T06:45:14Z","version":"4.7","amoPage25":12,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/2117400/","body":"Until today, I've relied on ABP to hide elements that cause photogenic seizures. Today, ABP seems to have changed & I can no longer choose elements to block for myself. That makes ABP worthless to me, so I guess — after all these years of ABP helping me use the internet safely — I need to find a better option that will protect me. Thanks for selling out, ABP."},{"id":1429880,"tier":"related","tags":["related-element-hide"],"user":"Kastytis Grigonis","score":5,"created":"2019-10-10T15:03:38Z","version":"3.6.3","amoPage25":69,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1429880/","body":"Consistently the most reliable Ad Blocker I have used, made better by quality advanced list support. Easy to use and configure, and the element blocker is a great feature."},{"id":1409670,"tier":"primary","tags":["element-hiding-helper"],"user":"Firefox user 13273786","score":3,"created":"2019-08-29T04:20:51Z","version":"3.6.3","amoPage25":71,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1409670/","body":"Does not block some recent AD. But I deleted this addon because it stopped support of custom element removal feature (Element Hiding Helper for Adblock Plus). Without it I cannot hide blocks on pages anymore (some blocs are not AD but are very annoying too)."},{"id":1276277,"tier":"primary","tags":["element-hiding"],"user":"Wirek","score":1,"created":"2019-01-26T18:56:18Z","version":"3.4.3","amoPage25":86,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1276277/","body":"Missing import/export functionality (present in older versions!)! Copying and pasting rules exported from older version into text-box areas is counter-intuitive (some of elements like prefixes and suffixes must be manually removed!)! A separate text-box area for \"Element Hiding Rules\" is missing (it is joined/merged with \"Custom Filter Rules\" now).\nIt lets through far too many advertisements and \"Adblock Warning and blocking\" screens (even with \"Adblock Warning Removal List\" and \"ABP filters\" added and enabled) - so it doesn't really do what it is supposed to do!\nShame on you, Adblock Plus!\nEdit:\nI have abandoned you after many years together in favour of your rival uBlock Origin - their add-on is far more useful."},{"id":1201999,"tier":"primary","tags":["element-hiding-helper"],"user":"catwomann","score":3,"created":"2018-10-02T09:15:54Z","version":"3.3.1","amoPage25":91,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1201999/","body":"Why can we no longer see or download previous versions?? (This is for ALL extensions now.)\nI'm using Adblock Plus 2.9.1 and Element Hiding Helper 1.4 because I am using a previous version of Firefox.\nI just got a new laptop and want to download the above-mentioned previous versions. Can I do that or are they gone forever? Please reply, Mr. Adblock Developer. :-)"},{"id":1190166,"tier":"primary","tags":["element-hiding-helper","ehh"],"user":"Firefox user 13468130","score":2,"created":"2018-09-11T02:49:58Z","version":"3.3.1","amoPage25":93,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1190166/","body":"I want you to capture and implement the \"element hiding helper (EHH)\" function and UI as it is"},{"id":1160892,"tier":"primary","tags":["element-hiding-helper"],"user":"Firefox user 5665518","score":5,"created":"2018-07-22T08:49:12Z","version":"3.2","amoPage25":97,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1160892/","body":"Well done! But it should have more features like \"Element Hiding Helper\""},{"id":1111615,"tier":"primary","tags":["element-hiding"],"user":"Firefox user 12666811","score":3,"created":"2018-04-29T07:25:49Z","version":"3.0.4","amoPage25":104,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1111615/","body":"Does not block ads on Facebook.\nProblems with manual blocking (element hiding)."},{"id":1106586,"tier":"primary","tags":["element-hiding-helper","element-hide-helper","ehh"],"user":"Firefox user 13486949","score":3,"created":"2018-04-20T16:05:15Z","version":"3.0.3","amoPage25":105,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1106586/","body":"for common people: ABP version 3+\nfor somewhat pro or anyone with some knowledge of web codes: ABP version 2.9.1 + Element Hiding Helper version 1.4\nNot only 98% of ads will be block, but other areas, bloated boxes and other trending bullcraps can kiss me ass!\naddons.mozilla.org/en-US/firefox/addon/adblock-plus/versions/ + addons.mozilla.org/en-US/firefox/addon/elemhidehelper/versions/\ndon't know if the ABP v2.9.1 & EHH v1.4 would work on Firefox that is beyond version 52.0.2 though."},{"id":1106506,"tier":"related","tags":["related-element-hide"],"user":"Firefox user 13956739","score":5,"created":"2018-04-20T13:31:31Z","version":"3.0.3","amoPage25":106,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1106506/","body":"Works well, just disable \"acceptable ads\" and add a bunch of custom lists. Too bad it doesn't let you hide elements on facebook."},{"id":1059699,"tier":"primary","tags":["element-hiding-helper"],"user":"YaShum","score":1,"created":"2018-02-16T22:44:14Z","version":"3.0.2","amoPage25":112,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1059699/","body":"In English using translator:\nStarting with version 3.0, the plug-in menu has changed (it became like on Chrome), the plug-in degraded, started to slow down, the \"visual\" tool for setting the blocking is actually text, without the ability to enable additional settings (then what's the meaning of it?).\nSo download the version of \"Adblock Plus 2.9.1\" from the history of the plug-in, download the \"Element Hiding Helper (for Adblock Plus by Felix Dahlke)\" add-on to it. In the compartment with this addition, the older version is getting better than the modern one.\n\nНа русском языке:\nНачиная с версии 3.0 поменялось меню плагина (стал как на Chrome), плагин деградировал, начал тормозить, \"визуальный\" инструмент для настройки блокирования на самом деле текстовый, без возможности включить дополнительные настройки (тогда какой в нём смысл???).\nПо этому скачивайте из истории плагина версию \"Adblock Plus 2.9.1\", к нему скачивайте дополнение \"Element Hiding Helper (for Adblock Plus by Felix Dahlke)\". В купе с этим дополнением, более старая версия становится лучше, чем современная."},{"id":1023425,"tier":"primary","tags":["element-hiding-helper"],"user":"Compupix","score":4,"created":"2018-01-03T15:37:35Z","version":"3.0.2","amoPage25":116,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1023425/","body":"Good, but... It would be much better if Element Hiding Helper were still working."},{"id":1007251,"tier":"related","tags":["related-element-hide"],"user":"Firefox user 13593990","score":5,"created":"2017-12-13T12:17:02Z","version":"3.0.2","amoPage25":119,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1007251/","body":"Yes!! With the LATEST update (3.0.2 in dec 17) they finally fixed the built-in element blocker (previously an add-on) which was broken for me ever since Quantum FF came a long. Infact it's way way easier to use now as there's no need to enlarge/shrink the blocking area and almost guess if you'd end up blocking many more elements on the page than you mean to!. 5 out of 7!"},{"id":1003607,"tier":"primary","tags":["element-hider"],"user":"Firefox user 13581091","score":1,"created":"2017-12-09T20:20:33Z","version":"3.0.1","amoPage25":120,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1003607/","body":"I don't know what happened but this ADBLOCK plugin JUST SUCKS!\n1) NO LONGER can you use the helper element hider.\n2) NO LONGER can you VIEW BLOCKED ELEMENTS and de-select individual blocked elements for a page.\nIN SHORT - THERE IS NO DIFFERENCE BETWEEN THIS ADBLOCK AND ANY OTHER ONE OUT THERE!!!\nThere is NO BENEFIT in using this add-on over anything else - its now CRAP!"},{"id":1000271,"tier":"primary","tags":["element-hiding"],"user":"Firefox user 13570176","score":5,"created":"2017-12-06T18:36:03Z","version":"3.0.1","amoPage25":120,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/1000271/","body":"I've rated it 5* because I've gone back to  legacy versions of both Firefox and Adblock Plus - now the 'element hiding' option works as it always has done.   Firefox 'nags' me to download the latest version (have disabled the automatic download to get round this) so I can enjoy Firefox as it used to be.   Hopefully the developers of Adblock Plus will eventually work out how to code with the newest versions of Firefox."},{"id":998429,"tier":"primary","tags":["element-hiding"],"user":"Firefox user 13334461","score":2,"created":"2017-12-05T05:33:58Z","version":"3.0.1","amoPage25":120,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/998429/","body":"Block Element does not work anymore. When you click or right click any element , ABP just shows an empty windows. Sadly, \"Element hiding\" addon was removed by firefox and block element is there just for show as it cant even block a youtube video in a blog."},{"id":997369,"tier":"primary","tags":["element-hiding"],"user":"glaaaaaa","score":1,"created":"2017-12-04T09:14:57Z","version":"3.0.1","amoPage25":120,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/997369/","body":"Fuckling deleted all my 2000+ custom filters.\nDoes not support element hiding now.\nNo updates on this for over a month.\nThis extension was the main reason I use Firefox instead of Chrome.\nWAS."},{"id":996223,"tier":"primary","tags":["element-hider"],"user":"Anon","score":1,"created":"2017-12-03T09:10:13Z","version":"3.0.1","amoPage25":121,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/996223/","body":"no way to get the element hider to work in quantum"},{"id":989056,"tier":"primary","tags":["element-hiding-helper"],"user":"Firefox user 13531269","score":1,"created":"2017-11-28T04:57:12Z","version":"3.0.1","amoPage25":122,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/989056/","body":"New version somehow missing to filter lot of ads with the same set of downloaded+custom filters. Seems like all rules added previously with Element Hiding Helper are ignored after upgrade... and no Element Hiding Helper here anymore. :("},{"id":983640,"tier":"related","tags":["related-element-hide"],"user":"Firefox user 13336103","score":1,"created":"2017-11-24T18:20:00Z","version":"3.0.1","amoPage25":123,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/983640/","body":"how can i add script?\nno more work 'hide this element menu'\n\nI will roll back 2.9.1\nhttps://addons.mozilla.org/en-US/firefox/addon/adblock-plus/versions/\n\ntip: \nyou don't need uninstall adblock 3.0.1.\njust install 2.9.1. it will work."},{"id":951950,"tier":"primary","tags":["element-hiding-helper"],"user":"Firefox user 12643345","score":1,"created":"2017-11-11T03:48:55Z","version":"3.0.1","amoPage25":127,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/951950/","body":"About version 3.0 and up - when I had seen that I thought to myself \"what da f.ck?\" It is most horrible interface I have ever seen and most of usable options and features are gone. I understand the fact that You guys had been forced to migrate to WebX but this? What was the problem to recreate old functional ABP popup to looks like old popup?\nElement hiding helper looks like sh1t as well. Or maybe it is not even this addon?\n\nBeside, I have seen changelog - where is the damn fix for 2.9.1 to newly saving format? I have lost whole my filters base once (storage.js). The file was there but APB has been ignoring it. So I am slowly recreating it from scratch."},{"id":951901,"tier":"related","tags":["related-element-hide"],"user":"Kevin Brent","score":5,"created":"2017-11-11T01:31:21Z","version":"3.0.1","amoPage25":127,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/951901/","body":"Since the latest update, Element blocker has ceased functioning on Firefox. I can go through the motions to block an element, however, nothing displays in the text box to block. It does however, still work on Opera. Which is making me believe, this is a Firefox problem, rather than an Adblock problem."},{"id":951782,"tier":"primary","tags":["element-hiding-helper"],"user":"bubba","score":1,"created":"2017-11-10T21:47:06Z","version":"3.0.1","amoPage25":127,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/951782/","body":"Please put the interface and control options back to the way it was, including the element hiding helper.  With this new update it works just like the Chrome version which is HORRIBLE and one of the main reasons I have avoided Chrome all these years.  Put it BACK PLEASE!!\n\nPut it back exactly the way it was before all these people dump it for something else, including myself."},{"id":950810,"tier":"primary","tags":["element-hiding"],"user":"bahha","score":2,"created":"2017-11-09T21:53:52Z","version":"3.0.1","amoPage25":128,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/950810/","body":"ruined my Element-hiding  extension wtf, it's the only reason  I use this extension otherwise there are other ad-blocker out there.\nI've reverted to 2.9.1"},{"id":948968,"tier":"primary","tags":["element-hiding-helper"],"user":"Tárnoki Csaba","score":1,"created":"2017-11-08T06:32:16Z","version":"3.0","amoPage25":129,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/948968/","body":"Hun\nÚj verzio Rossz! Lassít! Element Hiding Helperrel nem kompatibilis, kezelhetősége kezelhetetlen, Szürők nem adnak visszajelzést, blookolási képessége a beépített lehetőségeknek felel meg, beállítani nem lehet! Lemondok róla!!!\nEng (translate)\nNew Version Wrong! Slow down! Element Hiding Helper is not compatible, its handling is unmanageable, the filters do not give feedback, its locking ability corresponds to built-in options, it can not be set! I'll leave it !!!"},{"id":948912,"tier":"primary","tags":["element-hiding-helper","ehh","aardvark"],"user":"Mark Craig","score":2,"created":"2017-11-08T04:53:54Z","version":"3.0","amoPage25":129,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/948912/","body":"Without the flexibility of Element Hiding Helper, this extension is DEAD TO ME.  The functionality that tries to replace EHH in the latest AdBlockPlus is apparently no longer based on Aardvark, lacks the utility of the earlier versions that were, and is utterly UNUSABLE... even after I figured out that some old syntax was no longer recognized and caused ALL the custom filters to be ignored until I removed the offending rules, which had to be done in a separate text editor because the error dialog made LINE references that were not duplicated in the built-in textarea editor.\n\nThe world is soon to gain another Luddite, because I won't want to set foot in the Corporate Web without sufficient tools to combat it.  Adblock Plus alone is a toy for idiots that, much like the Corporate Web itself, leaves all the crucial decisions in the hands of someone other than me."},{"id":948663,"tier":"primary","tags":["element-hiding-helper"],"user":"Firefox user 13417971","score":1,"created":"2017-11-07T21:09:27Z","version":"3.0","amoPage25":129,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/948663/","body":"Too bad that element hiding helper not working anymore."},{"id":948579,"tier":"primary","tags":["element-hider"],"user":"Kris W","score":1,"created":"2017-11-07T19:36:09Z","version":"3.0","amoPage25":129,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/948579/","body":"Version 3.0 seems to have broken the Element hider which is most of the reason I use adblock plus over others. \nAlso it hangs whenever I go to change any of the settings, The page dies with a non responsive javascript desktop-settings.js\n\nIt dissapoints me that this version is dumbed down like adblock was in chrome. The ability to tweak so many aspects was why I continued with adblock plus in firefox in the first place. I might just move to vivaldi if I can find an adblocker similar to adblock plus before 3.0"},{"id":947914,"tier":"primary","tags":["element-hiding-helper"],"user":"Firefox user 13415449","score":1,"created":"2017-11-07T06:40:56Z","version":"3.0","amoPage25":130,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/947914/","body":"Had to downgrade to previous version. No open blockable items menu and incompatible with element hiding helper. If it is not broken then don't fix it."},{"id":947906,"tier":"primary","tags":["element-hiding-helper"],"user":"alkoro","score":3,"created":"2017-11-07T06:25:55Z","version":"3.0","amoPage25":130,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/947906/","body":"I hope, this 57+ update is not completed. Where detailed blocked list on page? Element hiding helper not work anymore, probably cause of WebExtension ADB update."},{"id":947834,"tier":"primary","tags":["element-hiding-helper"],"user":"Firefox user 12924301","score":1,"created":"2017-11-07T04:24:27Z","version":"3.0","amoPage25":131,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/947834/","body":"Without easily usable element hiding helper, the usability of adblock plus has drastically come down."},{"id":947747,"tier":"primary","tags":["element-hider"],"user":"sugarcoookie","score":1,"created":"2017-11-07T01:30:51Z","version":"3.0","amoPage25":131,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/947747/","body":"I've enjoyed adblock for many years, but version 3 is terrible. The new version is so striped down, it's missing every useful tool from the old adblock. Element hider is gone, and while you can still click on elements, you can't use the short cuts that I used almost every day, like the \"narrower\"/\"wider\" keyboard shortcuts. You can no longer see blockable elements on a page. Supposedly there is a way to see them, but it didn't work and it was much more difficult to get to. Don't even bother with this version - look for 2.99."},{"id":947525,"tier":"primary","tags":["element-hiding"],"user":"Firefox user 13414129","score":1,"created":"2017-11-06T20:07:39Z","version":"3.0","amoPage25":131,"reviewUrl":"https://addons.mozilla.org/en-US/firefox/addon/adblock-plus/reviews/947525/","body":"Seriously ? I mean SERIOUSLY ??\n \n*The new UI is a joke and the options are TOO less in this 3.0 version ! \n*Worse thing is the Custom filters were you can't Enable or Disable filters anymore, they are all togheter now enabled...\n*And the NEW Element hiding feature in web pages is stupid AF !! \n \nBack to 2.9.1 ver' ..."}]};
  const HIGHLIGHT_RE = /(element\s*[- ]?\s*(?:hiding|hide|hider)(?:\s*helper)?|hiding\s*helper|hide\s*helper|elemhidehelper|elem\s*hide|\behh\b|\baardvark\b)/gi;

  // Locate the native AMO review list container (works on both real AMO and saved replica)
  const listEl =
    document.querySelector("ul.AddonReviewList-reviews-list") ||
    document.querySelector(".AddonReviewList ul") ||
    document.querySelector("section.AddonReviewList ul") ||
    [...document.querySelectorAll("ul")].find(u => u.querySelector(".AddonReviewCard, .UserReview"));

  if (!listEl) {
    console.warn("[EHH] Could not locate AMO review list container.");
    return;
  }

  // Clone a real native review <li> card as template before clearing
  const nativeLi = listEl.querySelector("li");
  const nativeCardClass = nativeLi?.querySelector(".AddonReviewCard")?.className || "AddonReviewCard";
  const nativeReviewClass = nativeLi?.querySelector(".UserReview")?.className || "UserReview";
  const nativeHeaderClass = nativeLi?.querySelector(".UserReview-header")?.className || "UserReview-header";
  const nativeBylineClass = nativeLi?.querySelector(".UserReview-byline")?.className || "UserReview-byline";
  const nativeBodyClass = nativeLi?.querySelector(".ShowMoreCard-contents")?.className || "ShowMoreCard-contents";
  const nativeRatingClass = nativeLi?.querySelector(".Rating")?.className || "Rating Rating--small";

  const makeEl = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  };

  function appendHighlighted(parent, text) {
    let last = 0;
    HIGHLIGHT_RE.lastIndex = 0;
    let m;
    while ((m = HIGHLIGHT_RE.exec(text)) !== null) {
      if (m.index > last) parent.append(document.createTextNode(text.slice(last, m.index)));
      const mk = makeEl("mark", "luno-ehh-mark", m[0]);
      parent.append(mk);
      last = m.index + m[0].length;
    }
    if (last < text.length) parent.append(document.createTextNode(text.slice(last)));
  }

  function buildNativeStars(score) {
    const wrap = makeEl("div", nativeRatingClass);
    wrap.setAttribute("role", "img");
    wrap.setAttribute("title", "Rated " + score + " out of 5");
    wrap.setAttribute("aria-label", "Rated " + score + " out of 5");
    const stars = makeEl("div", "Rating-star-group");
    for (let i = 1; i <= 5; i++) {
      const s = makeEl("div", "Rating-star" + (i <= score ? " Rating-selected-star" : ""));
      s.textContent = "";
      stars.append(s);
    }
    // Fallback text stars only if Mozilla star CSS isn't present
    if (!document.querySelector('link[href*="addons-frontend"]')) {
      const fb = makeEl("span", "", "★".repeat(score) + "☆".repeat(Math.max(0, 5 - score)));
      fb.style.cssText = "color:#e3a21a;letter-spacing:1px;font-size:13px;";
      return fb;
    }
    wrap.append(stars);
    return wrap;
  }

  // Hide AMO pagination bar since we're displaying all filtered matches on one page
  document.querySelectorAll(".Paginate, .AddonReviewList-paginate").forEach(el => {
    el.style.display = "none";
  });

  // Remove any previous injected bar on re-run
  document.getElementById("luno-ehh-amo-bar")?.remove();

  const bar = makeEl("div", "luno-ehh-bar");
  bar.id = "luno-ehh-amo-bar";

  const title = makeEl("strong", "", "EHH / Aardvark Filter:");
  bar.append(title);

  let filterMode = "primary"; // primary | exact | aardvark | all
  let pinnedIds = []; // ordered list of review IDs pushed to top (most recent push first)

  const pillDefs = [
    ["primary", "All EHH (" + DATA.counts.primary + ")"],
    ["exact", "Exact Helper (" + DATA.counts.exactHelper + ")"],
    ["aardvark", "Aardvark (" + DATA.counts.mentionsAardvark + ")"],
    ["all", "Incl. Broader (" + DATA.counts.allMatched + ")"]
  ];
  const pillBtns = new Map();
  for (const [key, label] of pillDefs) {
    const b = makeEl("button", "luno-ehh-pill" + (key === filterMode ? " active" : ""), label);
    b.type = "button";
    b.onclick = () => {
      filterMode = key;
      pillBtns.forEach((el, k) => el.classList.toggle("active", k === key));
      renderList();
    };
    pillBtns.set(key, b);
    bar.append(b);
  }

  const countSpan = makeEl("span", "luno-ehh-count", "");
  const resetBtn = makeEl("button", "luno-ehh-reset", "Reset order");
  resetBtn.type = "button";
  resetBtn.onclick = () => {
    pinnedIds = [];
    renderList();
  };

  bar.append(countSpan, resetBtn);
  listEl.parentElement.insertBefore(bar, listEl);

  // Subtle push-to-top link to dark viewer if served locally
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    const altLink = makeEl("a", "", "Dark view");
    altLink.href = "/CadPlan/research/abp-ehh-reviews.html";
    altLink.style.cssText = "font-size:11.5px;color:#5b5b66;text-decoration:underline;margin-left:8px;";
    bar.append(altLink);
  }

  function getOrderedReviews() {
    let rows = DATA.matches.slice();
    if (filterMode === "primary") rows = rows.filter(r => r.tier === "primary");
    else if (filterMode === "exact") rows = rows.filter(r => r.tags.includes("element-hiding-helper") || r.tags.includes("element-hide-helper"));
    else if (filterMode === "aardvark") rows = rows.filter(r => r.tags.includes("aardvark"));

    rows.sort((a, b) => String(b.created || "").localeCompare(String(a.created || "")));

    if (pinnedIds.length > 0) {
      const rank = new Map(pinnedIds.map((id, idx) => [id, idx]));
      const pinned = [];
      const rest = [];
      for (const r of rows) {
        if (rank.has(r.id)) pinned.push(r);
        else rest.push(r);
      }
      pinned.sort((a, b) => rank.get(a.id) - rank.get(b.id));
      rows = pinned.concat(rest);
    }
    return rows;
  }

  function renderList(scrollTopAfter = false) {
    const rows = getOrderedReviews();
    const pinnedSet = new Set(pinnedIds);
    countSpan.textContent = "· Showing " + rows.length + " of " + DATA.nonEmptyScanned + " written reviews";
    resetBtn.style.display = pinnedIds.length > 0 ? "inline-block" : "none";

    // Remove all existing comments in place and rebuild with matching reviews
    listEl.textContent = "";

    for (const r of rows) {
      const isPinned = pinnedSet.has(r.id);
      const li = makeEl("li", "luno-ehh-review-item" + (isPinned ? " is-pinned" : ""));
      li.dataset.reviewId = String(r.id);

      const card = makeEl("div", nativeCardClass);
      const ur = makeEl("div", nativeReviewClass);

      // Subtle push-to-top control tucked quietly into the upper-right corner
      const pushBtn = makeEl("button", "luno-ehh-push-top", "↑");
      pushBtn.type = "button";
      pushBtn.title = isPinned ? "At top (click to keep at #1)" : "Push this comment to the top";
      pushBtn.setAttribute("aria-label", "Push this comment to the top");
      pushBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        pinnedIds = [r.id].concat(pinnedIds.filter(id => id !== r.id));
        renderList(true);
      };
      li.append(pushBtn);

      const header = makeEl("div", nativeHeaderClass);
      const byline = makeEl("div", nativeBylineClass);
      const userLine = makeEl("div", "UserReview-byline-rating");
      userLine.append(buildNativeStars(r.score));

      const authorWrap = makeEl("div", "UserReview-byline-opinion");
      const authorEl = makeEl("span", "AddonReviewCard-authorByLine", "by " + r.user + ", ");
      const dateLink = makeEl("a", "AddonReviewCard-authorByLine-date", String(r.created || "").slice(0, 10));
      dateLink.href = r.reviewUrl;
      dateLink.target = "_blank";
      dateLink.rel = "noopener noreferrer";
      authorWrap.append(authorEl, dateLink);

      if (r.version) {
        const verSpan = makeEl("span", "", " · ABP v" + r.version);
        verSpan.style.cssText = "color:#5b5b66;font-size:12px;";
        authorWrap.append(verSpan);
      }
      const pgSpan = makeEl("span", "", " · orig p." + r.amoPage25);
      pgSpan.style.cssText = "color:#80808f;font-size:11.5px;";
      authorWrap.append(pgSpan);

      if (r.tags.includes("aardvark")) {
        authorWrap.append(makeEl("span", "luno-ehh-aardvark-flag", "mentions Aardvark"));
      }

      byline.append(userLine, authorWrap);
      header.append(byline);

      const bodyWrap = makeEl("div", "UserReview-body");
      const bodyInner = makeEl("div", nativeBodyClass);
      const pWrap = makeEl("div", "");
      pWrap.style.whiteSpace = "pre-wrap";
      appendHighlighted(pWrap, r.body);
      bodyInner.append(pWrap);
      bodyWrap.append(bodyInner);

      ur.append(header, bodyWrap);
      card.append(ur);
      li.append(card);
      listEl.append(li);
    }

    if (scrollTopAfter) {
      bar.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  renderList(false);
})();

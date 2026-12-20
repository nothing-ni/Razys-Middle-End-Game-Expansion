window.JRM_EGE_Modules = window.JRM_EGE_Modules || {};
//suddenly, most of the achievements disappeared, im looking to adding them back, so stay tuned

(function () {
  const STORAGE_KEY = 'JRM_EGE_Achievements_Backup';

  function makeJrmAchievement(name, desc, icon = [0, 0], pool = "", order = 0, link = "") {
    if (Game.Achievements[name]) {
      Game.Achievements[name].isJrm = true;
      return Game.Achievements[name];
    }
    const ach = new Game.Achievement(name, desc, icon);
    ach.baseDesc = desc;
    ach.ddesc = desc;
    ach.isJrm = true;
    if (pool) ach.pool = pool;
    if (order) ach.order = order;
    if (link) ach.icon.push(link);
    return ach;
  }

  function getSavedMap() {
    const saved = {};
    for (const key in Game.Achievements) {
      const ach = Game.Achievements[key];
      if (ach && ach.isJrm && ach.won) {
        saved[ach.name] = 1;
      }
    }
    return saved;
  }

  function clearBackup() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  // Only returns the map for Cookie Clicker's own mod save string
  window.JRM_EGE_Modules.saveAchievements = function () {
    return getSavedMap();
  };

  // Strict per-save load: never pulls from global localStorage
  window.JRM_EGE_Modules.loadAchievements = function (saved) {
    const data = saved && typeof saved === 'object' ? saved : {};
    for (const key in Game.Achievements) {
      const ach = Game.Achievements[key];
      if (ach && ach.isJrm) {
        ach.won = data[ach.name] ? 1 : 0;
      }
    }
    Game.recalculateGains = 1;
  };

  // Clear any legacy backup left behind in localStorage
  clearBackup();

  window.JRM_EGE_Modules.initAchievements = function () {
    let ccSheet = JRM_EGE.ssVersion

    //normal achievements
    //with ccSheet
    makeJrmAchievement(
      "Oddly Specific",
      "Have <b>437 or more cookies</b> in your bank.<q>Really? This mod likes the number 437?</q>",
      [2, 0],
      "normal",
      500000.640,
      ccSheet
    )

    makeJrmAchievement(
      "Cursed Fever",
      "Get a <b>Cursed Finger</b> effect. <q>If ya' symptoms persist, consult your doctor.</q>",
      [1, 2],
      "normal",
      19990.596,
      ccSheet
    )

    makeJrmAchievement(
      "Tabloid Addiction+",
      "Click the <b>news ticker 100 times.</b><q>Page 10: Local baker describes news ticker as YouTube, scientists agree, YouTube disagrees.</q>",
      [1, 1],
      "normal",
      11000.244,
      ccSheet
    )

    makeJrmAchievement(
      "Doomscroller",
      "Click the <b>news ticker 200 tiems.</b><q>I dont even think theres a scrolling mechanic, maybe its more like click-clicking?</q>",
      [2, 1],
      "normal",
      11000.245,
      ccSheet
    )

    makeJrmAchievement(
      "Click Maniac",
      "Click the <b>big cookie 50000 times.</b><q>Really? Give that cursor some rest, you maniac.</q>",
      [0, 1],
      "normal",
      1050.033,
      ccSheet
    )

    //without ccSheet
    makeJrmAchievement(
      "Breaking News!",
      "Read a news ticker message from <b>Razy's Middle/End Game Expansion.</b><q>I dont really know if your here because of the News Expansion mod or just for the Middle/End Game expansions.</q>",
      [27, 7],
      "normal,"
      11000.539,
    )

    //shadow achievements
    //with ccSheet
    makeJrmAchievement(
      "A Really Good Reader",
      "Click the <b>news ticker 500 times.</b><q>youtube forever, youtube now, youtube then, youtube you</q>",
      [0, 2],
      "shadow",
      61615.464,
      ccSheet
    )

    makeJrmAchievement(
      "Speed Baking IV",
      "Bake <b>1 million cookies</b> in <b>6m 50s.</b><q>By the way, this is the time of the <b>world record</b> of <b>Speed Baking, Golden Cookies & No Auto Clicking</b>.</q>",
      [0, 1],
      "shadow",
      30600.096,
      ccSheet
    )

    makeJrmAchievement(
      "Speed Baking V",
      "Bake <b>1 million cookies</b> in <b>4m 05s.</b><q>Literally the <b>World Record</b> for <b>Golden Cookies & Auto Clickers.</b></q>",
      [1, 0],
      "shadow",
      30600.097,
      ccSheet
    )

    // Also wipe custom achievements when the player does a Hard Reset (Wipe Save)
    if (!Game._jrmHardResetHooked && typeof Game.HardReset === 'function') {
      Game._jrmHardResetHooked = true;
      const origHardReset = Game.HardReset;
      Game.HardReset = function (bypass) {
        const res = origHardReset.apply(this, arguments);
        // Only clear on actual wipe (bypass == 2 or confirmed reset)
        if (bypass === 2) {
          window.JRM_EGE_Modules.loadAchievements({});
          clearBackup();
        }
        return res;
      };
    }

    // Restore strictly from the pending mod save (or empty {} on a fresh save)
    window.JRM_EGE_Modules.loadAchievements(window._jrmPendingAchSave || {});
  };
})();

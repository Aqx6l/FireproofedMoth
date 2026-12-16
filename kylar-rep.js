/*
 * Kylar school reputation — MapleBirch consumer mod.
 *
 * Settlement runs once per game day at 00:00. The settled "accepted" state
 * decides whether Kylar interactions can lower the player's school Status.
 * While settled as accepted, every patched Kylar penalty (and its stat-change
 * indicator) is skipped.
 *
 * Notices are queued by the settlement and printed at the top of the next
 * wake-up scene:
 *   1. reputation rose (also always used the first time this save enters)
 *   2. jealousy rose above 60
 *   3. jealousy fell back to <= 60
 *   4. reputation fell below 240
 *
 * If both values recover on the same day, the notice follows the value that
 * caused the previous fall into the losing state (jealousy -> 3, reputation -> 1).
 */
(function () {
  'use strict';

  const REP_MIN = 240;
  const RAGE_MAX = 60;
  const PATH = 'kylarReputation';

  function ensureState(vars) {
    vars[PATH] ??= {};
    const st = vars[PATH];
    st.accepted ??= false;
    st.seen ??= false;
    st.failing ??= [];
    st.lastBadCause ??= '';
    st.pending ??= 0;
    st.repMin ??= REP_MIN;
    st.rageMax ??= RAGE_MAX;
    if (!Array.isArray(st.failing)) st.failing = [];
    if (Array.isArray(st.pending)) st.pending = st.pending.length ? st.pending[st.pending.length - 1] : 0;
    return st;
  }

  function clampNumber(value, min, max, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
  }

  function kylarRage() {
    try {
      const value = Number(C.npc.Kylar.rage);
      return Number.isFinite(value) ? value : 100;
    } catch (error) {
      return 100;
    }
  }

  function accepted() {
    return ensureState(V).accepted === true;
  }

  function kylarStockholm() {
    try {
      if (V.kylar && V.kylar.stockholm) return true;
      return Number(V.syndromekylar) >= 1;
    } catch (error) {
      return false;
    }
  }

  function isChinese() {
    try {
      const manager = window.modSC2DataManager;
      const language = manager && manager.getLanguageManager && manager.getLanguageManager();
      const main = language && language.mainLanguage;
      if (typeof main === 'string' && main) return main.toLowerCase().indexOf('zh') === 0;
    } catch (error) {
      // fall through to the framework language
    }
    try {
      return maplebirch.Language !== 'EN';
    } catch (error) {
      return true;
    }
  }

  function noticeText(message) {
    if (!message) return '';
    let male = false;
    try {
      male = C.npc.Kylar.pronoun === 'm';
    } catch (error) {
      male = false;
    }
    const cn = isChinese();
    const he = cn ? (male ? '他' : '她') : male ? 'him' : 'her';
    switch (Number(message)) {
      case 1:
        return cn
          ? `你在学校的好声望或多或少地影响了同学们如何看待凯拉尔，他们对${he}似乎也有了点小改观。`
          : `Your good reputation at school has coloured how your classmates see Kylar. They seem to think a little better of ${he} now.`;
      case 2:
        return cn
          ? `凯拉尔的行为逐渐偏激，同学们又开始远离${he}。`
          : `Kylar's behaviour is growing more extreme. The other students are starting to keep their distance from ${he} again.`;
      case 3:
        return cn
          ? '凯拉尔不再那么令人恐惧了，至少不至于被所有人排斥。'
          : 'Kylar is no longer so frightening — at least not enough to be shunned by everyone.';
      case 4:
        return cn
          ? '你的声望掉到了一个只能影响自身的程度，或许再掉一些你也会自身不保。'
          : 'Your status has fallen to the point where it can only affect you. Let it fall further and you may not be able to keep yourself safe.';
      default:
        return '';
    }
  }

  function settle() {
    const st = ensureState(V);
    const repMin = clampNumber(st.repMin, 0, 400, REP_MIN);
    const rageMax = clampNumber(st.rageMax, 0, 100, RAGE_MAX);
    const repOK = Number(V.cool) >= repMin;
    const jealousyOK = kylarRage() <= rageMax;
    const traitOK = kylarStockholm();
    const good = traitOK && repOK && jealousyOK;
    const prev = st.failing;

    if (good && !st.accepted) {
      let message = 1;
      if (st.seen) {
        const repWas = prev.includes('rep');
        const jealousyWas = prev.includes('jealousy');
        let by;
        if (repWas && jealousyWas) by = st.lastBadCause === 'jealousy' ? 'jealousy' : 'rep';
        else if (jealousyWas) by = 'jealousy';
        else if (repWas) by = 'rep';
        else by = st.lastBadCause === 'jealousy' ? 'jealousy' : 'rep';
        message = by === 'jealousy' ? 3 : 1;
      }
      st.accepted = true;
      st.seen = true;
      st.pending = message;
    } else if (!good && st.accepted) {
      let cause;
      if (!jealousyOK && !repOK) {
        const repNew = !prev.includes('rep');
        const jealousyNew = !prev.includes('jealousy');
        cause = repNew && !jealousyNew ? 'rep' : 'jealousy';
      } else {
        cause = !jealousyOK ? 'jealousy' : 'rep';
      }
      st.lastBadCause = cause;
      st.accepted = false;
      st.pending = cause === 'jealousy' ? 2 : 4;
    }

    st.failing = [];
    if (!repOK) st.failing.push('rep');
    if (!jealousyOK) st.failing.push('jealousy');
  }

  maplebirch.tool.patch.traits.add({
    title: 'NPC Traits',
    name: () => (isChinese() ? '防火飞蛾' : 'Fireproofed Moth'),
    colour: 'teal',
    has: () => ensureState(V).accepted === true,
    text: () => (isChinese() ? '和凯拉尔互动不再降低你的声望。' : 'Kylar interactions no longer lower your status.')
  });

  maplebirch.tool.inject(window.KylarRepPatches);
  maplebirch.tool.addTo('Header', 'kylarRepNotice');
  maplebirch.tool.addTo('Options', 'kylarRepOptions');

  maplebirch.tool.onInit(() => {
    ensureState(V);
    setup.kylarNoLoss = accepted;
    setup.kylarRepSettle = settle;
    setup.kylarRepText = noticeText;
  });

  maplebirch.on(':onLoad', (save) => {
    ensureState(save.V);
  });

  maplebirch.dynamic.regTimeEvent('onDay', 'kylarRep:settle', {
    action: settle,
    exact: true
  });
})();

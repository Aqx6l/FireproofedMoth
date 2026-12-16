/*
 * Kylar reputation — source patches (framework `inject` format).
 *
 * Only the SugarCube markup around Kylar's school-Status penalties is wrapped;
 * narration is untouched. While the player is in the "accepted" state
 * (school status >= 240, Kylar jealousy <= 60, Stockholm Syndrome: Kylar),
 * both the penalty and its stat-change indicator are skipped.
 *
 * Anchors are pure macro text so they survive the Chinese I18N pass.
 */
(function () {
  const guard = '<<if !setup.kylarNoLoss()>>';
  const close = '<</if>>';

  window.KylarRepPatches = {
    locationPassage: {
      'Sleep': [
        {
          src: '<<sleep>>',
          applyafter: '\n<<kylarRepNotice>>',
          expected: 1
        },
        {
          src: '<<npcincr Kylar love 1>><</link>><<llcool>>',
          to: '<<npcincr Kylar love 1>><</link>>' + guard + '<<llcool>>' + close,
          expected: 1
        },
        {
          srcmatch: new RegExp('(<<(?:set \\$kylarbed to 0|unset \\$kylarbed|unset \\$kylar\\.orphanage\\.inPcBedTonight)>>)<<status -10>>'),
          to: '$1' + guard + '<<status -10>>' + close,
          expected: 1
        }
      ],

      'English Read Passage': [
        {
          src: '<<status -10>><<llcool>>',
          to: '<<status -10>>' + guard + '<<llcool>>' + close,
          expected: 1
        },
        {
          src: '<<status -10>>',
          to: guard + '<<status -10>>' + close,
          expected: 1
        }
      ],

      'English Exam': [
        {
          src: '<<status -3>><<lcool>>',
          to: '<<status -3>>' + guard + '<<lcool>>' + close,
          expected: 1
        },
        {
          src: '<<status -3>>',
          to: guard + '<<status -3>>' + close,
          expected: 1
        }
      ],

      'English Play Rehearse Both 3': [
        {
          srcmatch: new RegExp('<</link>><<lcool>><<glove "Kylar">><<glove "Sydney">>', 'g'),
          to: '<</link>>' + guard + '<<lcool>>' + close + '<<glove "Kylar">><<glove "Sydney">>',
          expected: 1
        },
        {
          srcmatch: new RegExp('<</link>><<lcool>><<glove "Kylar">>', 'g'),
          to: '<</link>>' + guard + '<<lcool>>' + close + '<<glove "Kylar">>',
          expected: 2
        },
        {
          src: '<<status -5>><<npcincr Kylar love 2>><<npcincr Sydney love 2>>',
          to: guard + '<<status -5>>' + close + '<<npcincr Kylar love 2>><<npcincr Sydney love 2>>',
          expected: 1
        },
        {
          srcmatch: new RegExp('<<status -5>><<npcincr Kylar love 2>>', 'g'),
          to: guard + '<<status -5>>' + close + '<<npcincr Kylar love 2>>',
          expected: 2
        }
      ],

      'Kylar Invite': [
        {
          src: '<<npcincr Kylar love 1>><</link>><<llcool>><<glove>>',
          to: '<<npcincr Kylar love 1>><</link>>' + guard + '<<llcool>>' + close + '<<glove>>',
          expected: 1
        },
        {
          src: '<<npcincr Kylar love 3>><</link>><<llcool>><<gglove>>',
          to: '<<npcincr Kylar love 3>><</link>>' + guard + '<<llcool>>' + close + '<<gglove>>',
          expected: 1
        },
        {
          src: '<<status -10>><<npcincr Kylar love 1>>',
          to: guard + '<<status -10>>' + close + '<<npcincr Kylar love 1>>',
          expected: 1
        },
        {
          src: '<<status -10>><<npcincr Kylar love 3>>',
          to: guard + '<<status -10>>' + close + '<<npcincr Kylar love 3>>',
          expected: 1
        }
      ],

      'Kylar Orphanage Sleep Berate': [
        {
          src: '<<status -10>><<llcool>>',
          to: guard + '<<status -10>><<llcool>>' + close,
          expected: 1
        }
      ],

      'Kylar Game': [
        {
          src: '<<npcincr Kylar love 3>><</link>><<llcool>><<gglove>>',
          to: '<<npcincr Kylar love 3>><</link>>' + guard + '<<llcool>>' + close + '<<gglove>>',
          expected: 1
        },
        {
          src: '<<status -10>><<npcincr Kylar love 3>>',
          to: guard + '<<status -10>>' + close + '<<npcincr Kylar love 3>>',
          expected: 1
        }
      ],

      'Kylar Cupboard Kiss': [
        {
          src: '<<llcool>><<status -10>>',
          to: guard + '<<llcool>><<status -10>>' + close,
          expected: 1
        }
      ],

      'Kylar Cupboard Knee': [
        {
          src: '<<llcool>><<status -10>>',
          to: guard + '<<llcool>><<status -10>>' + close,
          expected: 1
        }
      ],

      'Kylar Canteen Stay': [
        {
          src: '<<status -10>><</link>><<llcool>><<kissvirginitywarning>>',
          to: '<<status -10>><</link>>' + guard + '<<llcool>>' + close + '<<kissvirginitywarning>>',
          expected: 1
        },
        {
          src: '<<npcincr Kylar rage -5>><<status -10>>',
          to: '<<npcincr Kylar rage -5>>' + guard + '<<status -10>>' + close,
          expected: 1
        }
      ],

      'Canteen Kylar Whitney Confrontation': [
        {
          src: '<<ldom "Whitney">><<llcool>>',
          to: '<<ldom "Whitney">>' + guard + '<<llcool>>' + close,
          expected: 1
        },
        {
          src: '<<status -10>><<endevent>>',
          to: guard + '<<status -10>>' + close + '<<endevent>>',
          expected: 1
        }
      ],

      'Canteen Kylar Whitney Intervene Finish': [
        {
          srcmatch: new RegExp('<<llcool>><<status -10>>', 'g'),
          to: guard + '<<llcool>><<status -10>>' + close,
          expected: 2
        }
      ],

      'Canteen Kylar Whitney Fight 2': [
        {
          src: '<</link>><<llcool>><<llksuspicion>><<glove>>',
          to: '<</link>>' + guard + '<<llcool>>' + close + '<<llksuspicion>><<glove>>',
          expected: 1
        },
        {
          src: '<<status -10>><<npcincr Kylar rage -10>>',
          to: guard + '<<status -10>>' + close + '<<npcincr Kylar rage -10>>',
          expected: 1
        }
      ],

      'Kylar Return 1': [
        {
          src: '<<if $location is "school">><<status -10>>',
          to: '<<if $location is "school">>' + guard + '<<status -10>>' + close,
          expected: 1
        }
      ],

      'Kylar Abduction Stockholm Agree': [
        {
          src: '<<status -10>><</link>><<llcool>><<glove>>',
          to: '<<status -10>><</link>>' + guard + '<<llcool>>' + close + '<<glove>>',
          expected: 1
        },
        {
          src: '<<kissvirginitywarning>><<ggglove>><<lllcool>>',
          to: '<<kissvirginitywarning>><<ggglove>>' + guard + '<<lllcool>>' + close,
          expected: 1
        },
        {
          src: '<<npcincr Kylar love 1>><<status -10>>',
          to: '<<npcincr Kylar love 1>>' + guard + '<<status -10>>' + close,
          expected: 1
        },
        {
          src: '<<npcincr Kylar love 15>><<status -20>>',
          to: '<<npcincr Kylar love 15>>' + guard + '<<status -20>>' + close,
          expected: 1
        }
      ]
    },

    widgetPassage: {
      'Widgets School Events': [
        {
          src: '<<npcincr Kylar love 1>><</link>><<glove>><<llcool>>',
          to: '<<npcincr Kylar love 1>><</link>><<glove>>' + guard + '<<llcool>>' + close,
          expected: 1
        },
        {
          srcmatch: new RegExp('<<status -10>><</link>><<llcool>><<gglove>>', 'g'),
          to: '<<status -10>><</link>>' + guard + '<<llcool>>' + close + '<<gglove>>',
          expected: 3
        },
        {
          src: '<<status -10>><<llcool>>',
          to: guard + '<<status -10>><<llcool>>' + close,
          expected: 1
        },
        {
          src: '<<npcset Kylar state "active">><<status -10>>',
          to: '<<npcset Kylar state "active">>' + guard + '<<status -10>>' + close,
          expected: 1
        },
        {
          src: '<<kissvirginitywarning>><<lllcool>><<ggglove>>',
          to: '<<kissvirginitywarning>>' + guard + '<<lllcool>>' + close + '<<ggglove>>',
          expected: 1
        },
        {
          src: '<<npcincr Kylar love 5>><<npcincr Kylar rage -5>><<status -10>>',
          to: '<<npcincr Kylar love 5>><<npcincr Kylar rage -5>>' + guard + '<<status -10>>' + close,
          expected: 1
        },
        {
          src: '<<npcincr Kylar love 10>><<npcincr Kylar rage -10>><<status -20>>',
          to: '<<npcincr Kylar love 10>><<npcincr Kylar rage -10>>' + guard + '<<status -20>>' + close,
          expected: 1
        },
        {
          srcmatch: new RegExp('<<npcincr Kylar love 5>><<status -10>>', 'g'),
          to: '<<npcincr Kylar love 5>>' + guard + '<<status -10>>' + close,
          expected: 2
        },
        {
          src: '<<if $location is "school">><<status -5>><<lcool>><</if>>',
          to: '<<if $location is "school">>' + guard + '<<status -5>><<lcool>>' + close + close,
          expected: 1
        }
      ],

      'Widgets Events English': [
        {
          src: '<<status -10>><<llcool>>',
          to: guard + '<<status -10>><<llcool>>' + close,
          expected: 1
        }
      ]
    }
  };

  // The vanilla English Exam scene uses the generic scene pronoun for Kylar
  // ("Kylar walks tentatively towards ... <<his>> exam result" and
  // "What about you ... <<He>> takes a peek at yours"). When the scene's
  // pronoun belongs to Doren (female in some saves), Kylar is described as
  // 她/her. Use Kylar-specific pronouns instead. I18N translates the passage
  // before this patch runs, so there is one variant per language.
  function isChineseGame() {
    try {
      const manager = window.modSC2DataManager;
      const language = manager && manager.getLanguageManager && manager.getLanguageManager();
      const main = language && language.mainLanguage;
      if (typeof main === 'string' && main) return main.toLowerCase().indexOf('zh') === 0;
      const utils = manager && manager.getModUtils && manager.getModUtils();
      const mods = utils && utils.getModListNameNoAlias && utils.getModListNameNoAlias();
      if (Array.isArray(mods)) return mods.includes('ModI18N');
    } catch (error) {
      // fall through
    }
    return false;
  }

  function getPassageBody(name) {
    try {
      const manager = window.modSC2DataManager;
      const info = manager && manager.getSC2DataInfoAfterPatch && manager.getSC2DataInfoAfterPatch();
      const item = info && info.passageDataItems && info.passageDataItems.map && info.passageDataItems.map.get(name);
      if (item && typeof item.content === 'string') return item.content;
    } catch (error) {
      // fall through
    }
    return undefined;
  }

  const exam = window.KylarRepPatches.locationPassage['English Exam'];
  const examBody = getPassageBody('English Exam');
  if (isChineseGame()) {
    if (examBody === undefined || examBody.includes('<<his>>试探性地走向<<his>>的考试成绩')) {
      exam.push({
        src: '<<his>>试探性地走向<<his>>的考试成绩',
        to: '<<set $pronoun to C.npc.Kylar.pronoun>><<his>>试探性地走向<<his>>的考试成绩',
        expected: 1
      });
    }
  } else if (examBody === undefined || examBody.includes('Kylar walks tentatively towards with <<his>> exam result, then')) {
    exam.push({
      src: 'Kylar walks tentatively towards with <<his>> exam result, then',
      to: '<<set $pronoun to C.npc.Kylar.pronoun>>Kylar walks tentatively towards <<his>> exam result, then',
      expected: 1
    });
  }

  // 0.5.13.8 Halloween pumpkin carving contest: when Kylar announces the PC as
  // their partner the audience whispers and the PC loses 3 Status. Suppress the
  // penalty and its indicator as well. The passage does not exist before
  // 0.5.13.8, so only register the patch when it is present.
  function passageExists(name) {
    try {
      const manager = window.modSC2DataManager;
      const info = manager && manager.getSC2DataInfoAfterPatch && manager.getSC2DataInfoAfterPatch();
      const map = info && info.passageDataItems && info.passageDataItems.map;
      if (map && typeof map.has === 'function') return map.has(name);
    } catch (error) {
      // fall through
    }
    return true;
  }

  if (passageExists('Park Pumpkin Competition Kylar 3')) {
    window.KylarRepPatches.locationPassage['Park Pumpkin Competition Kylar 3'] = [
      {
        src: '<<llcool>><<ggstress>><<status -3>>',
        to: guard + '<<llcool>>' + close + '<<ggstress>>' + guard + '<<status -3>>' + close,
        expected: 1
      }
    ];
  }
})();

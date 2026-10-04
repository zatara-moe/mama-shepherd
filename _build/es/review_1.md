# Review log, es_topics_1.json

Method: blind back-translation (see backtranslation_1.md) of safety, safetyTop, short and know for all 10 topics, then compared to en_topics_1.json; the rest of each page was read for register, naturalness and guide rules.

## Changes

| Topic | Field | Before | After | Reason |
|---|---|---|---|---|
| sleep-newborn | safety | le cuesta mucho despertarse | le cuesta despertarse | EN 'hard to wake'. 'cuesta mucho' raises the threshold, so a parent might wait if baby is only somewhat hard to wake. |
| is-this-normal | safety | le cuesta mucho despertarse | le cuesta despertarse | EN 'hard to wake'. 'cuesta mucho' raises the threshold, so a parent might wait if baby is only somewhat hard to wake. |
| is-this-normal | safetyTop | le cuesta mucho despertarse | le cuesta despertarse | EN 'hard to wake'. 'cuesta mucho' raises the threshold, so a parent might wait if baby is only somewhat hard to wake. |
| recovery | know.1.b | los cólicos cuando le das de comer al bebé | los cólicos en el vientre cuando das de comer | Ambiguous: 'los cólicos ... al bebé' can read as the baby's colic. EN means the mother's uterine cramping while feeding. |
| is-this-normal | card | Casi todo lo es. | Casi todo es normal. | 'Casi todo lo es' has no clear referent in Spanish; the card reads as broken. |
| money-and-mental-load | reassure | las cuentas de fondo casi nunca | las cuentas, por debajo de todo, casi nunca | 'cuentas de fondo' is unnatural and reads like 'background accounts' or 'funds'. |
| finding-your-people | know.2.b | ya es todo. | ya es lo que cuenta. | 'ya es todo' is unnatural and can read as 'that's all'; EN 'is the whole thing' means it fully counts. |

No dropped or added warning signs, thresholds, time frames or phone numbers were found. All safety blocks keep the English urgency ("ahora", "de inmediato", "el mismo día", "llama ya"). 988, the Maternal Mental Health Hotline and 911 lines follow the guide's special forms.

## Checks re-run after edits

- Valid JSON; same keys, order and array lengths as English; URLs unchanged.
- No em/en dashes outside `ref`; no "Jehov"/"Yahv".
- Every 3+ digit run, 988 and 911 from each English field is present in the matching Spanish field.
- No banned phrases or Spain-only forms ("vale" occurs only in "vale la pena").

## Needs human judgment

1. **feeding / sleep-newborn / is-this-normal safety: "no quiere comer" for "will not feed".** This is the natural Spanish and I kept it. A clinician might prefer "no come" or "no quiere comer o no puede comer", so that a baby too weak to feed is clearly covered too. I did not change it, because the English does not say "cannot".
2. **recovery safety: "más de una toalla sanitaria en una hora".** This is faithful to "more than one pad an hour". A tired reader may still take it as one single hour rather than hour after hour. The English has the same ambiguity, so I left it.
3. **how-are-you-doing safety: the hotline parenthetical now reads "(llamada o texto, gratis, a cualquier hora; atienden en español)".** It merges the English "(call or text) (free, day or night)" with the guide's line. It is accurate, but someone should confirm that "atienden en español" is still true for the hotline at launch.
4. **your-body-long-term know[2]: "un bordo" for "ridge".** This is common Mexican usage, but readers from the Caribbean or South America may not know it. "una línea abultada" is an option. I left it as stylistic.
5. **is-this-normal know[2]: "una sola tarde de mucho llanto" for "a single fussy evening".** "tarde" covers the late afternoon and early evening in most of Latin America, so I kept it.

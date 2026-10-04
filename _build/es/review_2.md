# Review log: es_topics_2.json

Method: blind back-translation (see backtranslation_2.md), then compared with en_topics_2.json; full-page read for register, glossary and hard rules. Original saved before edits.

Overall: the translation is accurate. All warning signs, numbers, hotlines, safe-sleep, honey (12 months), whole-milk (until age 2), choking, and domestic-violence guidance carried over correctly. Changes below fix threshold wording and ambiguity that a tired reader could misread, plus a few naturalness and glossary items.

## Changes

| Topic | Field | Before | After | Reason |
|---|---|---|---|---|
| sleep-2-to-4-months | know[2].b | sigue acostándolo boca arriba **al principio** y mantén el espacio vacío | sigue acostándolo boca arriba **cada vez que lo acuestes**, y mantén el espacio vacío | Safe sleep. EN "keep placing them on their back to start" means at the start of every sleep. "al principio" can read as "only at first / early on", which suggests back-sleeping stops later. |
| moving-around | short[2] | Llama si tu bebé no se mueve para nada **alrededor de** los 9 meses | Llama si tu bebé **todavía** no se mueve para nada **a los 9 meses, más o menos** | EN "by about 9 months" is a deadline. "alrededor de" softened it into "around then". |
| moving-around | safety | si tu bebé no se mueve para nada **alrededor de** los 9 meses | si tu bebé **todavía** no se mueve para nada **a los 9 meses, más o menos** | Same threshold fix in the safety box. |
| wondering | safety | o no balbucea, no señala ni usa gestos alrededor de su primer cumpleaños. | o si para su primer cumpleaños, más o menos, no balbucea, no señala o no usa gestos. | "no… ni…" can read as "only if none of the three" (all absent). EN means any one of them. Also "by around" deadline. Matches the almost-one wording. |
| brain-works-differently | safety | bloqueos o crisis (desbordes) **casi todos los días** | bloqueos o crisis (desbordes) **la mayoría de los días** | EN "most days". "almost every day" raises the threshold for seeking help today. |
| moving-around | desc | Lo normal es muy amplio al gatear y moverse, cómo hacer… | Qué tan amplio es lo normal al gatear y moverse, cómo hacer… | First item was a full sentence inside a list of topics; ungrammatical. |
| moving-around | outlinks[2].title | Hitos importantes: tu bebé a los nueve meses | Etapas importantes del desarrollo: tu bebé a los nueve meses | Glossary: milestones → etapas del desarrollo. |
| older-kids | verse.label | Para los días en que no te alcanzas | Para los días en que no te das abasto | "no te alcanzas" is unclear or regional; "no dar abasto" is neutral and clear for "stretched thin". |
| touched-out | verse.text | Vámonos a solas a un lugar apartado, y descansemos un rato. | Vengan conmigo a solas a un lugar tranquilo, y descansemos un rato. | Restores "Come with Me" (Jesus inviting), which had been dropped. |

## Checked, no change needed
- Partner page: DV hotline 1-800-799-7233 and START to 88788 in guide form; 911; "confidential, any hour"; "reaching out is never an overreaction" all intact. Control of money/movement, threats, hurt, and "not sure if it counts" all present.
- Older kids: "never alone with baby, even for a minute, until you are sure" intact; all red flags (withdrawn, stops eating or sleeping, talks about hurting self or baby) present.
- Solids: honey before 12 months, upright never reclined, stay with them, all four choking examples, stop + call for rash, vomiting, diarrhea.
- Almost one: whole milk not low-fat until age 2, "unless your doctor says otherwise" kept in all three places.
- brain-works-differently and touched-out: 988 and maternal hotline in exact guide forms; "today"; "never shake a baby"; back-to-sleep in crib.
- Automated checks: valid JSON, identical keys, order and array lengths; no em or en dashes outside `ref`; no "Jehov"; every 3+ digit run plus 988/911 present; URLs unchanged.

## Needs human judgment
1. **starting-solids know[0]:** EN "Starting much before 4 months is too early" (ES faithfully "mucho antes de los 4 meses"). Both languages imply that starting slightly before 4 months might be fine. Current AAP guidance is not before 4 months. Suggest fixing the English to "before 4 months is too early", then the Spanish to "antes de los 4 meses es demasiado pronto".
2. **Maternal hotline parenthetical:** the guide-mandated form adds "a cualquier hora; atienden en español" on pages where EN says only "(call or text)" (older-kids). This is accurate for the hotline but goes beyond the English text. It is left as the guide specifies.
3. **wondering short[0] / know[0]:** "half of babies reach each milestone later than the listed age" is in the English source. CDC checklists since 2022 use the age most children (75%) reach a milestone, so this claim may be outdated. It is translated faithfully; the source content needs a decision.
4. **touched-out know[1]:** "audífonos" means earbuds or headphones in most of Latin America but can mean hearing aids in some regions. It is clear in context, but "audífonos o auriculares" is an option if you want it unambiguous.

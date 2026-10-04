# Review log, batch 3 (es_topics_3.json)

Method: blind back-translation of safety, safetyTop, short and know (see backtranslation_3.md), compared to English; full read of remaining fields for register, glossary and hard rules.

## Changes

| # | Topic | Field | Before | After | Reason |
|---|---|---|---|---|---|
| 1 | after-the-diagnosis | know.0.b | Casi siempre se suaviza | Por lo general se suaviza | "usually" was overstated as "almost always" |
| 2 | school | know.0.b | terminar la evaluación en 60 días, o en el plazo que fije tu estado | terminar la evaluación dentro de 60 días, o dentro del plazo que fije tu estado | "en 60 días" can read as "on day 60"; legal deadline is "within 60 days" |
| 3 | school | know.5.b | casi siempre quieren decir | por lo general quieren decir | "usually" overstated as "almost always" |
| 4 | adhd | know.0.b | casi siempre quieren hacerlo bien | por lo general quieren hacerlo bien | "usually" overstated as "almost always" |
| 5 | dyslexia | know.2.b | hacen pruebas de detección a los lectores pequeños | hacen pruebas de detección de dislexia a los lectores pequeños | dropped "for it" (screening for dyslexia specifically) |
| 6 | holding-everything | know.0.b | sentirte vacía o sin esperanza | sentirte como anestesiada (sin sentir nada) o sin esperanza | "numb" rendered as "empty"; burnout warning sign drifted |
| 7 | nicu | safety | Si te sientes entumecida, con pánico | Si te sientes como anestesiada (sin sentir nada), con pánico | "entumecida" reads as physical numbness (a different, possibly urgent symptom); English means emotional numbness |
| 8 | nicu | reassure | Lo que sientas, miedo, entumecimiento, culpa o un amor tan grande que duele, tiene sentido. | Lo que sientas (miedo, no sentir nada, culpa o un amor tan grande que duele) tiene sentido. | "entumecimiento" is physical numbness; comma list was hard to parse |
| 9 | hard-birth | know.1.b | sentirte en alerta o entumecida | sentirte en alerta o como anestesiada (sin sentir nada) | "entumecida" reads as physical numbness; PTSD sign is emotional numbing |

## Checked and left as is

- All safety fields: every warning sign, 988 (with Spanish option), 911, 1-833-852-6262, and 211 present; urgency ("ahora", "a cualquier hora", "pronto") matches English.
- loss: "No es tu culpa" intact in short and know; "Muchas mamás buscan algo que hicieron mal" is gentle and non-blaming. Bleeding threshold "empapas una toalla sanitaria en una hora" matches "soaking a pad an hour".
- school: IDEA, IEP (Programa de Educación Individualizado), plan 504, consentimiento, evaluación, 60 days all correct. "(for any age)" on 988 kept as "a cualquier edad".
- nicu: title uses "la UCIN" before the expansion, which appears in desc and reassure. Acceptable for a short title.
- Tú voice throughout; usted only in the school email script. No Spain-only forms, no banned phrases, no clinician-review claims.

## Needs human judgment

- after-the-diagnosis know[3]: family script says “nuestro hijo es autista … le ayuda” (masculine). English is gender-neutral (“our child … they”). Natural in Spanish and a mother would adapt it, but a site that elsewhere writes “hijo o hija” may want “nuestro hijo (o hija)”.
- Emotional "numb" now rendered "como anestesiada (sin sentir nada)" across nicu, hard-birth and holding-everything. A native-speaker check that this reads naturally across regions would be good.
- Masculine agreement after “hijo o hija” in a few labels (“no se puede quedar quieto”, dyslexia reassure “Inteligente, curioso…”, “Cuida cómo se ve a sí mismo”). Grammatically acceptable generic masculine; not changed.
- loss kw adds “angelito” and “bebe arcoiris” (rainbow baby). Search-only, but “rainbow baby” is not in the English kw; editor may drop it if the page does not address subsequent pregnancy.
- church kw includes “misa” (Catholic term). Useful for search; editorial call for a Lutheran site.

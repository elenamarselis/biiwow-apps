# CILS C2 (QUATTRO-C2) preparation app — content brief

You write exercises for a biiwow app that prepares learners for the **CILS C2** exam (Università per Stranieri di Siena). The level must be **truly C2**: authentic-sounding Italian of quality journalism, essays, academic lectures, radio debates, literary prose and institutional texts; rich vocabulary (literary, idiomatic, formal and colloquial registers), complex syntax (subordination, nominal style, congiuntivo/condizionale in all tenses, passato remoto, gerundio/participio assoluto, dislocations), and questions that test inference, implicit meaning, tone, irony and the author's stance — not just surface details. Distractors must be plausible. Never copy existing published texts: write original texts in the style of those genres.

The interface is in English or Russian: every explanation exists in English (`_en`, no Cyrillic, and never referring to Russian) and in Russian (`_ru`). Exercise material (texts, questions, options) is in Italian, as in the real exam.

## Tool
From /home/user/biiwow-apps: `node cils-c2/tool.js add <module> <file.json>` adds a JSON **array** of exercises to a module (validates; rejected items are listed with reasons — fix and re-add only those). Mock exams: `node cils-c2/tool.js addmock <1-4> <module> <file.json>`. `node cils-c2/tool.js check` shows totals. Write your files in a unique subfolder of your scratchpad (random suffix). Add in small batches (2–5 exercises) so nothing is lost.

## Fields of every exercise
`type`, `title_it`, `title_en`, `title_ru` (short titles), `instr_it` (the instruction exactly in the style of the CILS paper, e.g. "Ascolti il testo. Poi scelga l'alternativa corretta tra quelle proposte."), `instr_en`, `instr_ru`, `gloss` (list of the most difficult words/expressions **as they appear in the exercise**: `{"w":"form in the text","lemma":"base form","en":"English meaning in context","ru":"русский перевод"}` — at least 8 for text-based exercises, at least 3 otherwise; choose genuinely hard C2 items: rare words, idioms, collocations, formal/literary terms).

## Types per module
- **ascolto** (listening; the app reads `text` aloud with an Italian voice, the learner does not see it until the end): `text` = transcript of a radio programme, lecture, interview, debate or news feature (250–450 words; speaker turns may be marked "— " or "Giornalista:", "Ospite:"). Types:
  - `mc`: `items:[{q, options:[4], answer:0-3, explain_en, explain_ru}]`, 6–8 items.
  - `tfn`: vero / falso / non detto: `items:[{s, answer:"V"|"F"|"ND", explain_en, explain_ru}]`, 6–8 items, include ND.
  - `presence`: "Individui le informazioni presenti nel testo": `items:[{s, present:true|false, explain_en, explain_ru}]`, 8–12 statements, ≥3 present and ≥3 absent; absent ones must be plausible.
- **lettura** (reading): texts 400–700 words (essays, editorials, cultural criticism, science popularisation, legal/administrative texts, literary prose). Types `mc`, `tfn`, `presence` (as above, with `text`), plus:
  - `match`: `paragraphs:[5–7 paragraphs]`, `headings:[one more than paragraphs]`, `items:[{p:paragraphIndex, answer:headingIndex, explain_en, explain_ru}]` one per paragraph.
  - `order` (ricostruzione del testo): `segments:[6–9 segments in the CORRECT order]` (the app shuffles them), plus exercise-level `explain_en`, `explain_ru` describing the cohesive clues (connectives, pronouns, anaphora).
- **strutture** (analisi delle strutture di comunicazione):
  - `cloze`: `text` with gaps `{1}`, `{2}`… (8–14 gaps, 150–300 words), free typing: `items:[{n, answers:[all accepted spellings], explain_en, explain_ru}]`. Gaps test prepositions, articles, pronouns (clitics, combined, relative), conjunctions, verb forms (congiuntivo, condizionale, passato remoto, concordanza dei tempi), connectives.
  - `cloze_mc`: same text format, `items:[{n, options:[4], answer, explain_en, explain_ru}]` — lexis, collocations, idioms, register, connectives.
  - `transform` (riformulazione): `items:[{source, task, start (optional: the given beginning), answers:[every accepted complete answer, or completions after start], explain_en, explain_ru}]`, 6–10 items: implicit↔explicit clauses, active→passive / si passivante, direct→indirect speech with concordanza, nominalisation, register shifts, synonymous constructions (nonostante/benché/per quanto, qualora/nel caso in cui…).
  - `error`: `items:[{sentence, wrong:"exact wrong substring", correct:["correction(s) of that substring"], explain_en, explain_ru}]`, 6–10 sentences each with exactly one error typical at C2 (concordanza, congiuntivo, preposition regime, false friends, register, ci/ne, agreement).
  - `wordform` (formazione delle parole): `items:[{sentence with ___, base:"base word", answers:[forms], explain_en, explain_ru}]`, 8–12 items (derivation, nominalisation, prefixes, adjectives from nouns, alterations).
- **scritta** (writing) `type:"writing"`: `task_it` (CILS-style task with situation and requirements), `task_en`, `task_ru`, `genre` (e.g. "testo argomentativo", "lettera formale", "recensione", "relazione", "articolo"), `min_words`, `max_words` (C2: argumentative 250–300 / letter 150–200), `checklist_en[]`, `checklist_ru[]` (what an examiner checks: task fulfilment, coherence, range of lexis, accuracy, register), `model_it` (a model answer at C2, at least min_words), `phrases:[{it,en,ru}]` ≥8 useful C2 phrases for this task, `gloss`.
- **orale** (speaking) `type:"speaking"`: `kind:"monologo"` or `"interazione"`, `task_it`, `task_en`, `task_ru`, `prep_sec` (e.g. 120), `speak_sec` (e.g. 180), `prompts_it:[≥3 follow-up questions an examiner may ask]`, `model_it` (a model spoken answer), `phrases:[{it,en,ru}]` ≥8, `gloss`.

Every item needs `explain_en` and `explain_ru`: say why the answer is right and, for wrong options, why they are wrong (briefly), quoting the text where useful.

Make topics varied and contemporary (society, environment, technology, law, economy, arts, literature, history, science, language, education, health, media, philosophy, urban life, migration, work, Italian regions and traditions). Avoid repeating topics within your batch. Report the final `check` lines for your module and how many exercises you added.

# Extra content for a Steps app: Colloquial level and "Say it better"

Two extras per language app (`<lang>-steps/`). The Italian app has both already; use it as the model:
`italian-steps/packs/colloquial.json`, `colloquial-cats.json`, `upgrade-C1.json`, `upgrade-C2.json`.

Everything goes through the validator; never edit the pack files by hand:

    node steps-core/xtra-tool.js add cats       <appdir> <file.json>   # topic texts of the Colloquial level (write this first)
    node steps-core/xtra-tool.js add colloquial <appdir> <file.json>   # JSON array, add in batches of 15-25
    node steps-core/xtra-tool.js add upgrade-C1 <appdir> <file.json>   # or upgrade-C2
    node steps-core/xtra-tool.js list  <appdir>                        # what is already there (avoid repeats)
    node steps-core/xtra-tool.js check <appdir>                        # counts

Several agents write to the same app at the same time; the tool takes a lock. Keep your batch files in your own scratch folder.

## Languages of the fields
- `it`, `full`, `ex`, `base`, `base_ex`, option `it` and option `ex` are in the TARGET language (the field is called `it` for historical reasons).
- `*_en` and `en` fields: English. Never mention Russian or Russian speakers in English fields; compare with English when you compare.
- `*_ru` and `ru` fields: Russian (Cyrillic). No English meta-text in Russian fields.
- No swearing, vulgar or crude words anywhere, not even in explanations ("we don't say X" is also not allowed). Mild, family-friendly colloquial only.
- Only things that are really commonly used today. No invented, rare or dated items. If unsure, leave it out.
- History/origin (`origin_en` + `origin_ru`) only where it is well documented; say "according to a popular explanation" when it is only a story.

## Colloquial level: packs/colloquial-cats.json
Object with these 11 keys, in this order: short, texting, people, fillers, verbs, phrases, bar, social, gestures, habits, regional.
Each: `{en, ru, sum_en, sum_ru, rt_en, rt_ru, rb_en, rb_ru}`:
- `en`/`ru`: topic name (you may adapt it to the language, e.g. French "Shortened words and verlan", Spanish "At the bar and tapas", Dutch "Borrel, koffie and gezelligheid").
- `sum_*`: one or two sentences shown under the topic title.
- `rt_*` + `rb_*`: title and body (3-4 sentences) of a short rule card explaining how this part of the colloquial language works, with real examples. Must be accurate.
See `italian-steps/packs/colloquial-cats.json` for the style.

## Colloquial entries: packs/colloquial.json
    {"it":"…", "full":"(optional full/standard form)", "cat":"short", "type":"shortening", "register":"informal",
     "en":"meaning in English", "ru":"значение по-русски",
     "lit_en":"optional literal translation", "lit_ru":"…" (both or neither),
     "use_en":"how to use it, when, with whom, grammar notes (2-3 sentences)", "use_ru":"…",
     "ex":"natural example sentence in the target language that CONTAINS the expression exactly as written in it (used for fill-the-gap)",
     "ex_en":"…", "ex_ru":"…",
     "origin_en":"optional history", "origin_ru":"…", "region":"optional, e.g. Bavaria / Latin America / Flanders"}
- cat: short, texting, people, fillers, verbs, phrases, bar, social, gestures, habits, regional
- type: shortening, texting, word, expression, filler, verb, greeting, habit, gesture, regional
- register: neutral, informal, very informal
- Put the expression in `ex` in the same form as in `it` whenever possible (for verbs, use the infinitive form in a sentence like "Je vais me casser" only if natural; otherwise pick an example where the exact `it` string appears). Entries whose `it` appears in `ex` give the fill-the-gap game and the tests more material.
- For alternatives use " / " in `it` ("salut / slt"); each alternative is accepted when typing.
- Habits and gestures: describe what people typically do or say in a situation (the way Italians say "sto arrivando" before leaving the house).

## Say it better: packs/upgrade-C1.json and upgrade-C2.json
A common B1/B2 word or phrase, with 2-3 colloquial ways and 2-3 elegant, professional (C1 or C2) ways to say the same thing:
    {"base":"…", "base_level":"A2|B1|B2", "pos":"verb|adjective|noun|adverb|connector|phrase",
     "topic":"English topic name", "topic_ru":"…", "en":"meaning", "ru":"значение",
     "base_ex":"…", "base_ex_en":"…", "base_ex_ru":"…",
     "colloquial":[{"it":"…","en":"…","ru":"…","note_en":"register, construction, nuance","note_ru":"…","ex":"…","ex_en":"…","ex_ru":"…"}, …2-3],
     "elegant":[ …same shape, 2-3 ]}
- Use the same 6 topics in C1 and C2 as the Italian app, or close ones: C1 "Everyday verbs", "Describing things", "Feelings", "Linking ideas", "Opinions", "Quantities and time"; C2 "Arguing and discussing", "Work and problems", "Nuanced adjectives", "Discourse markers", "Emotions and attitudes", "Common phrases".
- A base word appears only once across C1 and C2 (the tool rejects repeats).
- Notes point out false friends, constructions (which case, preposition, mood) and register.

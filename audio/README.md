# Speech packs

Hoi ships one speech pack: `public/voice/en-de/` for the language course *Swiss German & German*, read by the German Piper voice Thorsten. It works without an installed voice or a speech service. Only the MP3 files and their index ship to learners. Normal builds need neither Python nor the voice model.

Not everything is spoken:

- **Guide courses** (`kind: 'guide'`, such as `en-ch`) teach facts in English and have no audio at all. `audio/phrases.mjs` skips them, and the check fails if one has a pack.
- **Text-only lines.** A language course lists them in its `silent` field: in `en-de`, the Swiss German lines, which no available voice reads correctly. They get no clip, and their tips say how they sound. Standard German sentences that merely contain *Grüezi*, *Hoi* or *Merci* stay audible.

## Playback

- Call `selectVoice(course.id, locales[course.to], course.kind === 'guide', course.silent)` when a course becomes active, before speaking its phrases. It switches to `/voice/<course>/`, stops speech and releases the clips cached for the previous course. The third argument silences a guide course; the fourth lists text-only lines. Repeating the current selection does nothing. Until the first call, nothing is spoken.
- Call `speak(line.phrase)` or `speak(line.phrase, true)` from a listen button. The second form requests 0.7× playback with pitch preservation. A new request replaces the previous one. For a silent course or a text-only line, `speak()` does nothing: no request, no fallback voice, no error.
- `stopSpeech()` cancels downloads, playback and pending voice discovery. Call it before starting microphone input or changing exercises.
- `hasSpeech()` indicates MP3 playback support or an available local voice for the selected locale. It cannot guarantee that a specific asset is cached, autoplay is allowed or speakers are unmuted.

The player loads the course's `index.json` and the relevant same-origin pack on demand. Each entry maps the exact, trimmed, NFC-normalized text to `[file stem, start byte, exclusive end byte]` in the same directory, optionally followed by a fingerprint that the player ignores (see [Regenerate](#regenerate-after-content-changes)). Each slice is an independent 48 kbit/s mono MP3 at 22,050 Hz. Byte offsets avoid seek drift and work without HTTP range support. Deploy each index together with its packs. The service worker caches each course's audio on first use, separately from the app.

Unlisted phrases or playback failures fall back to a browser voice marked `localService: true` for the selected locale. The voice must speak the same language. A voice from the same region (de-DE rather than de-AT) is preferred, then enhanced and default voices. No phrase text is sent to a speech service. If both paths fail, `window` receives `hoi:speech-error` with `detail: { text, reason }`. Reveal the transcript and keep manual replay available: a browser may block autoplay until a user gesture. Intentional stops and replays do not report errors.

## Voice

The voice follows the language being learned. Hoi only teaches German, so it only uses [`de_DE-thorsten-medium`](https://huggingface.co/rhasspy/piper-voices/blob/614fc090ceb399b07c52e6c9e4c8cc6523a44b9f/de/de_DE/thorsten/medium/MODEL_CARD) from [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/614fc090ceb399b07c52e6c9e4c8cc6523a44b9f) at revision `614fc090ceb399b07c52e6c9e4c8cc6523a44b9f`, at `length_scale` 1.15 (15% slower than its natural pace, for learners). `generate.py` pins the SHA-256 of each `.onnx` and `.onnx.json` file.

`generate.py` also keeps the Italian, English and Spanish voices and fixes of [Parlino](https://github.com/valentinorusconi/parlino), which Hoi is built on. Hoi does not use them. Before a course in another language gets audio, add its voice's credit to `offline.mjs` and to [Source and licensing](#source-and-licensing).

## Regenerate after content changes

`audio/phrases.mjs` loads every course module `src/course/<from>-<subject>/index.ts` with Vite, so no build is needed. For each language course, it collects unit words, exercise phrases, transcript lines, the answers of dialogue scenes, conversation turns, replies and closing lines, Murmi's sayings and the words of the day, minus the `silent` lines. They form one `mascot` group, one group per unit and one `talk-<scenario>` group per conversation. Each phrase is rendered once per course, in the first group that uses it. The pack covers authored lines in the language being learned, not arbitrary learner input or all accepted spelling variants.

Check coverage and clip boundaries without Python:

```sh
node audio/phrases.mjs --check                    # every course; fails if a language course has no pack
node audio/phrases.mjs --check en-de              # one course
node audio/phrases.mjs --check --allow-missing    # what npm test runs
```

The check fails if a phrase has no clip, a clip is unused or stored in another group's file, a slice is not a complete MP3 stream in the format above, a file has stray bytes, a pack exceeds 10 MB including its index, a guide course has a pack, or `public/voice/` contains files outside the course directories. `--allow-missing` only skips courses without a pack directory. Use it while a course is being written, and generate the pack before release. Without `--check`, the script prints the groups as JSON for `generate.py`.

To regenerate, use a disposable virtual environment **outside the project** with Python 3.11 or newer. The example pins the versions that produced the current pack (tested with Python 3.14); it needs about 190 MB for the environment and 60 MB for the voice. `generate.py` downloads missing model files from the pinned revision into `--models DIR` (default `~/.cache/hoi-voices`, which must be outside the project) and verifies both against their hashes. Downloads are only for developer setup; synthesis and encoding run locally.

```sh
work=$(mktemp -d)
python3 -m venv "$work/venv"
"$work/venv/bin/python" -m pip install --no-cache-dir 'piper-tts==1.9.2' 'lameenc==1.9.0' 'onnxruntime==1.32.0' 'numpy==2.5.5'
"$work/venv/bin/python" audio/generate.py --course en-de --models "$work/models"
rm -rf "$work"
```

Run it again whenever the course text or the pronunciation fixes change. Only the clips that need it are rendered. Each index entry carries a fingerprint of the voice files, the voice settings, the encoder settings and the text the voice reads. Clips with an unchanged fingerprint are copied byte for byte from the existing pack, so an edit changes only the clips and group files it affects. New phrases are rendered, and clips and packs of removed phrases, units or conversations are dropped. A whole course takes about a minute on a recent laptop. `--fresh` renders every clip, for example after changing how `encode()` works, which the fingerprint does not cover. The script builds the complete pack before replacing any file and finishes with the check. With the same library versions, a fresh run is byte-identical.

Review the generated files together. Keep the models and the virtual environment out of the repository. Speech is synthetic; listen to new names, Swiss words, abbreviations and unusual punctuation before release.

### Pronunciation fixes

espeak, which turns text into the sounds a Piper voice reads, gets some words wrong, and it knows only the German of Germany. `PRONUNCIATIONS` in `generate.py` fixes words per language being learned. It maps a whole word, as written in the course (including a typographic or straight apostrophe), either to a respelling or to phonemes `[[…]]` in the voice's espeak notation. Only the audio changes: course text, index keys and the transcript stay as written.

Swiss Standard German, as Swiss people speak it:

| Words | Read as | Why |
| --- | --- | --- |
| Grüezi, Rüebli | `[[ɡrˈyːətsi]]`, `[[rˈyːəbli]]` | *üe* is one syllable gliding to a schwa, as in *Mühe*; espeak said "Grü-ee-zi", "rü-EB-li". |
| Hoi | `Heu` | One diphthong, like English *boy*; espeak said "Ho-ii". |
| Merci | `Merssi` | *MER-si*; espeak said "Merki". |
| Billett | `[[bˈɪlət]]` | Swiss stress on the first syllable. *Billette* is already right. |
| Perron, Trottoir, Coiffeur, Poulet | `[[pˈɛrɔ̃]]`, `[[trˈɔtwaɾ]]`, `[[kwˈaføːɾ]]`, `[[pˈʊleː]]` | French loans with Swiss first-syllable stress; espeak read *oi* as "o-i". |
| Glace, Migros | `Glasse`, `Migro` | *GLA-sse*, not "Glaake"; silent *s*. |
| retour, Retour, Parterre, Lausanne, Bellevue | `[[rətˈuːɾ]]`, `[[paɾtˈɛɾ]]`, `[[loːzˈan]]`, `[[bˈɛlvy]]` | French stress and sounds. |
| Luzern, Basel | `[[luːtsˈɛɾn]]`, `[[bˈɑːsəl]]` | *lu-ZERN*; long *a* and Swiss voiceless *s*. |
| Gipfeli, Buttergipfeli, Laugengipfeli, Weggli | `[[ɡˈɪpfəli]]`, … `[[vˈɛkli]]` | Swiss *-li* is short and unstressed; *gg* is a *k*. |
| Murmeli, Murmi, Murmis | `[[mˈʊɾməli]]`, `[[mˈʊɾmi]]`, `[[mˈʊɾmɪs]]` | Swiss consonantal *r*, not "Muami". |
| Znüni | `[[tsnˈyːni]]` | espeak spelled out the *Z*. |
| Fuss, Strasse, grossen, grosser | `Fuß`, `Straße`, `großen`, `großer` | Swiss spelling writes *ss* for *ß*, which espeak reads as a short vowel. |
| Halbtax, Tram | `[[hˈalptaks]]`, `[[trˈam]]` | Short *a*. |
| Peperoni | `[[pˌeːpeːrˈoːni]]` | Stress on *-ro-*. |
| Kehrichtsack, Estrich | `[[kˈeːrɪçtsˌak]]`, `[[ˈɛstrɪç]]` | Voiceless *s*; *st*, not *scht*. |
| Ingenieurin | `[[ˌɪnʒeːnjˈøːrɪn]]` | *Inschenjörin*, not "Indschenjörin". |
| Sam | `[[sˈɛm]]` | The English name. |

Standard German fixes used in Hoi:
- *Altstadt* `[[ˈaltʃtˌat]]` and *Altpapier* `[[ˈaltpapˌiːɾ]]` are stressed on *Alt-*.
- *Appetit* `[[ˌapeːtˈiːt]]` has a long *i*.
- *geradeaus* and *Geradeaus* are stressed on *-aus*.
- *Haltestelle* is *Halte-stelle*, not "Halt-estelle".
- *Bäckerei* has a schwa.
- *Sprichst* is read `Sprichßt`, for the *ich* sound.

The table also fixes words from Parlino's courses that Hoi doesn't use, such as *Hotel*, *WLAN* and *Erdbeere*.

Already right without a fix: *Velo* (with *v*), *Billette*, *Veloparkplatz*, *Apéro*, *Büro* (first-syllable stress), *Spital*, *grillieren*, *parkieren*, *Priya*. *Tumbler* ends in a German vocalized *r*, like every *-er* word, because the voice has a German, not a Swiss, accent overall.

Prefer a respelling when one produces exactly the right sounds. Otherwise, write phonemes in the notation espeak uses for words it gets right: *Mühe* is `mˈyːə`, *Saison* `zɛːzˈɔ̃`, *Website* `wˈɛbsaɪt`, with the stress mark right before the stressed vowel. Use only sounds espeak produces for German, so the voice has heard them. For phonemes, espeak still reads the whole sentence with the original word, so the words around it keep their normal stress and punctuation. Only that word's phonemes are then swapped, matched regardless of stress marks. If espeak reads the word differently in some sentence, `generate.py` stops and names it. To see what the voice will read, call `PiperVoice.load(model).phonemize(text)` in the virtual environment. Longer entries win over shorter ones; list other inflected forms separately. The pack check cannot see this table, so rerun `generate.py` after editing it; only clips containing the word change.

### Very short phrases

Some voices squeeze a phrase of one or two syllables into a blip. `PHRASES` in `generate.py` maps a whole phrase to the same words with other punctuation, plus a pace for that phrase alone; a pause mark (`,` `:`) lets the voice lengthen the last syllable. `generate.py` rejects entries that change anything but punctuation, and the fingerprint includes the pace. Hoi's German pack needs none: its shortest clip, *Prost!*, lasts 0.76 s. The Spanish entries come from Parlino.

## Source and licensing

The recordings are synthesized from Hoi's course text with the Piper voice Thorsten. No system-voice recordings are included. The [voice repository](https://huggingface.co/rhasspy/piper-voices/tree/614fc090ceb399b07c52e6c9e4c8cc6523a44b9f) is marked MIT. The [model card](https://huggingface.co/rhasspy/piper-voices/blob/614fc090ceb399b07c52e6c9e4c8cc6523a44b9f/de/de_DE/thorsten/medium/MODEL_CARD) names these sources:

- Thorsten is trained on [Thorsten-Voice](https://github.com/thorstenMueller/Thorsten-Voice) by Thorsten Müller under [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- It is fine-tuned from the [`rdh` base model](https://huggingface.co/rhasspy/piper-voices/blob/614fc090ceb399b07c52e6c9e4c8cc6523a44b9f/nl/nl_BE/rdh/medium/MODEL_CARD), trained on [dutch-vl-tts](https://github.com/r-dh/dutch-vl-tts) under CC0.

CC0 does not require attribution; the production build credits the voice in `/licenses.txt` (written by `offline.mjs`) anyway.

[Piper](https://github.com/OHF-Voice/piper1-gpl) (GPL-3.0-or-later), [ONNX Runtime](https://github.com/microsoft/onnxruntime) (MIT) and [lameenc](https://github.com/chrisstaite/lameenc) (LGPL-3.0-or-later) are development tools. Neither those libraries nor the voice model are redistributed in the app.

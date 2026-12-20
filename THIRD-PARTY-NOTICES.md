# Third-party credits and licences

Several skills in `skills/` were adapted from open-source work by other authors. Their credits and licences are reproduced below.

## Matt Pocock's skills

Several MarsAI skills were adapted from Matt Pocock's skills (<https://github.com/mattpocock/skills>, including commit `49dd158d1076134a641b33efb035946536778336`) and adjusted to this workflow: issue-tracker specs, work across multiple repositories, team standards and review dimensions.

Derived skills:

- `skills/grill-with-docs/` (from `grilling`, `grill-with-docs` and `domain-modeling`)
- `skills/handoff/` (from `handoff`)
- `skills/wayfinder/` (from `wayfinder`, adapted to keep the decision map and open questions in the issue tracker)
- `skills/retro/` (from `retro`)
- `skills/open-pr/BODY.md`, only the "Other views" section (from `pr`, which in turn credits the `show-me` skill by Dex Horthy, HumanLayer)
- `skills/using-marsai/` (the flow-map format, from `ask-matt`)
- `skills/prototype/` (from `prototype`, extended for cross-service flows and Phase 1 ultra-realistic interactive prototypes)
- `skills/to-spec/` and `skills/to-tickets/` (from `to-spec` and `to-tickets`, extended with structured product discovery)
- `skills/implement/` (from `implement`)
- `skills/implement-spec/` (from `implement-spec`)
- `skills/tdd/` (from `tdd`)
- `skills/branch-review/` (from `code-review`, extended with multi-dimensional automated review criteria)
- `skills/teach/`, `skills/research/`, `skills/grill-me/` and `skills/writing-for-agents/` (from the upstream skills of the same names; the upstream grilling interview is bundled as `GRILLING.md` within `grill-me`)

`skills/home-repo/` adapts the setup prompt of Matt Pocock's article "The Home Repo Pattern" (<https://www.aihero.dev/the-home-repo-pattern>): its four steps, its rounds of questions and its buckets, reworded for this flow. The article is credited here and is not covered by the licence below.

The original text is distributed under the MIT licence, reproduced below.

```text
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## pstack (Lauren Tan)

- `skills/marsai-mode/` takes its shape from `poteto-mode` in pstack by Lauren Tan, version 0.15.24, source commit `1e5c90a4b6f249917bd21fe361b3a2a7deb741b8`: <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/poteto-mode>. The ideas taken are one front door for any work, the matched playbook copied into a visible task list, a skipped step kept with its reason, finding out a fact instead of asking for it, and labelling where each claim comes from. The text was written here for the MarsAI paths and gates.
- `skills/in-your-own-words/` adapts the skill of the same name in pstack, version 0.15.23, source commit `dbf49813a39c1a5389c5e28cb8e4c1c2379e2454`: <https://github.com/cursor/plugins/tree/dbf49813a39c1a5389c5e28cb8e4c1c2379e2454/pstack/skills/in-your-own-words>. Its full license is included below and in `skills/in-your-own-words/LICENSE.txt`.

```text
MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Diagram Design (Cathryn Lavery)

`skills/marsai-diagram/` adapts Diagram Design by Cathryn Lavery, version 2.6.76, source commit `fda20afe92c69ba5f02fe1dee48c7b2502f004fe`: <https://github.com/cathrynlavery/diagram-design/tree/fda20afe92c69ba5f02fe1dee48c7b2502f004fe>. Its full license is included below and in `skills/marsai-diagram/LICENSE.txt`. Modification details: `skills/marsai-diagram/NOTICE.md`.

```text
MIT License

Copyright (c) 2025 Cathryn Lavery

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## tstack (Theo Browne)

`skills/sol-loop/`, `skills/full-send/` and `skills/full-stop/` adapt the skills of the same names in tstack by Theo Browne, commit `1085050f3baed1ac724caa4a8166145fb2ac88af`: <https://github.com/t3dotgg/tstack/tree/1085050f3baed1ac724caa4a8166145fb2ac88af/skills>. The reviewer of `sol-loop` can be another model from another provider; `full-send` merges by itself only a two-way door that cannot weaken its own judge ([ADR 0018](docs/adr/0018-full-send-merges-a-two-way-door-alone.md)) and goes through `open-pr` and `babysit-pr`. Its full license is included below and in each skill's `LICENSE.txt`.

```text
MIT License

Copyright (c) 2026 Theo Browne

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

# Velmora Triad

### A design skill for landing pages with a point of view.

Velmora Triad gives an AI a practical visual system for turning a business brief into a responsive, animated landing page. It covers typography, color, spacing, composition, original icons, favicons, product demonstrations, motion, accessibility and responsive behavior.

**[View the three examples →](examples/index.html)** · **[Read the skill](SKILL.md)**

| Direction | Character | Best fit |
| --- | --- | --- |
| **Silken Flow** | Calm editorial rhythm, expressive serif and roomy soft surfaces | Thoughtful SaaS, premium services and knowledge products |
| **Volt Canvas** | Condensed type, hard edges, visible borders and kinetic energy | Creative studios, events and maker tools |
| **Loom Fusion** | Editorial warmth with a framed, tactile graphic layer | Products that need confidence with a memorable point of view |

The skill helps an AI create a new identity for each business: a matching font pairing, semantic palette, original logo, favicon, icon family, visual metaphor, page hierarchy and motion language.

## Included

```text
velmora-triad/
├── SKILL.md                    # Skill entrypoint
├── references/                 # Design systems, theme rules and QA guidance
├── examples/                   # Three themes plus Fieldnote
├── agents/openai.yaml          # Skill discovery metadata
├── scripts/check-examples.cjs  # Browser verification script
├── VERSION                     # Current release
├── CHANGELOG.md                # Release history
└── LICENSE                     # MIT license
```

## Install as a Codex skill

```bash
git clone https://github.com/psyche-silent/velmora-triad.git ~/.codex/skills/velmora-triad
```

Then ask your AI:

```text
Use $velmora-triad to build a responsive landing page for my business.
Ask which direction fits, create original business-specific branding,
and include purposeful scroll motion with a reduced-motion alternative.
```

The skill is plain Markdown with local references. It needs no API key, account, tracking script or build framework.

## Preview examples

```bash
python3 -m http.server 8768
```

Open [http://127.0.0.1:8768/examples/](http://127.0.0.1:8768/examples/). The examples use relative paths and bundled font files.

## Versioning

Velmora Triad follows semantic versioning. Patch releases contain fixes, minor releases add backwards-compatible guidance or examples, and major releases may change the workflow. The current release is in [`VERSION`](VERSION), with notes in [`CHANGELOG.md`](CHANGELOG.md).

```bash
cd ~/.codex/skills/velmora-triad
git pull --ff-only
```

## License

MIT. See [`LICENSE`](LICENSE).

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Keep additions focused, accessible, responsive and useful to another AI model.

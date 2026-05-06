# Pitch Deck Usage

The deck is authored in Marp markdown:

- `Hisba-12-slide-deck.md`

## Option A: Marp VSCode Extension

1. Install **Marp for VS Code**
2. Open `Hisba-12-slide-deck.md`
3. Use `Marp: Export Slide Deck` to export PDF/PPTX

## Option B: Marp CLI

```bash
npm i -g @marp-team/marp-cli
marp Hisba-12-slide-deck.md --pdf --allow-local-files
```

For PowerPoint export:

```bash
marp Hisba-12-slide-deck.md --pptx --allow-local-files
```


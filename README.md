# Bug Sensei

[Try the interactive preview](https://dheerajschauhan.github.io/bug-sensei/) · [Download the VSIX](https://github.com/DheerajSChauhan/bug-sensei/releases/latest)

Bug Sensei turns VS Code diagnostics into plain English with a suggested next step. Try the preview to browse eight reactions and compare sample errors across 11 programming languages.

## Install

1. Download the VSIX from Releases. In VS Code 1.95 or newer, run **Extensions: Install from VSIX** from the Command Palette.
2. Expand **Bug Sensei** in Explorer. Open a TypeScript file and try entering `const score: number = 'five';`.
3. Use the arrows to browse diagnostics or jump to the affected line. For terminal output, run **Bug Sensei: Explain Error Text** and paste one message.

## Coverage

The 27 offline rules recognize selected English messages from JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust, PHP and Ruby. See [tested examples](examples.json). Matching is heuristic. Live errors come from your installed language services. Runtime errors and warnings can be pasted manually.

## Reactions

Remix cycles through the current images and changes the caption. The 16 bundled stills cover idle, clean, known and unfamiliar errors, combos (3–5), boss fights (6+), progress and victory. Falling error counts trigger encouragement. Reaching zero triggers victory. A language service restart can also change the count.

**Manage images** accepts PNG, JPEG, WebP and GIF files up to 10 MB each. The extension copies them to local extension storage. Restoring defaults removes those copies and keeps the original files. The bundled artwork and memes belong to their respective owners. No redistribution license for third-party artwork is granted here.

## Privacy

Offline by default. Ask AI lets you review and redact a message before choosing a VS Code chat model. The extension sends the reviewed message and a fixed prompt to that provider. It attaches no source files. Provider quotas may apply.

## Development

Run `node --test test.js` with Node 20 or newer. Open index.html to try the demo locally. Launch an extension development host with `code --extensionDevelopmentPath=.`. Package with `npx @vscode/vsce package --no-dependencies`.

Inspired by [Anime Error Translator](https://github.com/Nao-Senpaii/anime-error-translator).

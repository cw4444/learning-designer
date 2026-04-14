# Learning Designer Automation

An AI-powered local web app that automates the core tasks of a university Learning Designer role. Paste a course brief (or upload a Word document), choose your AI provider, and four specialist agents produce professional reports in seconds.

## What it does

| Agent | Output |
|---|---|
| **Course Builder** | Course overview, learning objectives (Bloom's), module structure, scaffolded activities, assessments |
| **Media Advisor** | Module-by-module media recommendations, accessibility checklist, tools and production priority matrix |
| **Faculty Advisor** | Design consultation notes, adult learning theory guidance, constructive alignment analysis, faculty development resources |
| **Project Manager** | Week-by-week project plan, stakeholder email templates, risk register, pre-launch sign-off checklist |

All outputs can be exported as a single formatted Word document (`.docx`).

---

## Quick Start — Windows

1. **Install Node.js** from [nodejs.org](https://nodejs.org) — choose the **LTS** version. Run the installer with default settings.
2. **Download this project** — click the green "Code" button on GitHub and choose "Download ZIP". Extract it anywhere.
3. **Double-click `start.bat`** in the extracted folder.
4. The first run installs dependencies and builds the app (takes about a minute). After that it starts instantly.
5. Your browser will open automatically at `http://localhost:3000`.

To stop the app, close the black command window.

---

## Quick Start — Mac / Linux

```bash
# Make the script executable (once)
chmod +x start.sh

# Run it
./start.sh
```

---

## Usage

1. **Choose an AI provider** — Anthropic, OpenAI, Google Gemini, or xAI.
2. **Confirm the model name** — a sensible default is pre-filled, edit if needed.
3. **Paste your API key** — see below for where to get one. The key is held in memory only and cleared when you click Start Over.
4. **Enter the course brief** — paste text directly, or click "Upload Word doc" to upload a `.docx` file.
5. **Click Generate All Reports** — four agents run in sequence, streaming results in real time.
6. **Review the reports** in the tabbed view.
7. **Export to Word** — click the green button to download a formatted `.docx` report.

---

## Supported AI Providers

| Provider | Default Model | Get an API Key |
|---|---|---|
| Anthropic | `claude-opus-4-5` | [console.anthropic.com](https://console.anthropic.com) |
| OpenAI | `gpt-4o` | [platform.openai.com](https://platform.openai.com) |
| Google Gemini | `gemini-2.0-flash` | [aistudio.google.com](https://aistudio.google.com) |
| xAI | `grok-3` | [console.x.ai](https://console.x.ai) |

You can type any valid model name into the model field — the default is just a suggestion.

---

## API Key Security

- Your key is stored **only in browser memory** for the duration of your session.
- It is **never written to disk**, never logged, and never sent anywhere except the AI provider you select.
- Clicking **Start Over** clears the key from memory immediately.
- This app runs entirely on your own machine — no data is sent to any third party other than your chosen AI provider.

---

## Development

For contributors and developers who want hot-reload while editing:

**Windows:**
```
dev.bat
```

**Mac / Linux:**
```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000` and reloads automatically when you save files.

---

## Tech Stack

- [Next.js 14](https://nextjs.org) — framework (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) — styling
- [mammoth](https://github.com/mwilliamson/mammoth.js) — Word document parsing
- [docx](https://docx.js.org) — Word document generation
- [Anthropic SDK](https://github.com/anthropics/anthropic-sdk-typescript), [OpenAI SDK](https://github.com/openai/openai-node), [Google Generative AI SDK](https://github.com/google/generative-ai-js)

---

## Contributing

Pull requests are welcome. Please open an issue first to discuss significant changes.

## License

[MIT](LICENSE)

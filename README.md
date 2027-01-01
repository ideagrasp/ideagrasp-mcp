# ideagrasp-mcp

[![License: MIT](https://img.shields.io/badge/License-MIT-sky.svg)](./LICENSE)
[![npm](https://img.shields.io/npm/v/ideagrasp-mcp?color=cb3837&logo=npm)](https://www.npmjs.com/package/ideagrasp-mcp)
[![PyPI](https://img.shields.io/pypi/v/ideagrasp-mcp?color=3775a9&logo=pypi)](https://pypi.org/project/ideagrasp-mcp/)
[![Docker Hub](https://img.shields.io/badge/docker-ideagrasp%2Fideagrasp--mcp-2496ed?logo=docker)](https://hub.docker.com/r/ideagrasp/ideagrasp-mcp)
[![ideagrasp/ideagrasp-mcp MCP server](https://glama.ai/mcp/servers/ideagrasp/ideagrasp-mcp/badges/score.svg)](https://glama.ai/mcp/servers/ideagrasp/ideagrasp-mcp)

Zero-dependency **stdio-to-Streamable-HTTP MCP bridge** for [**Idea Grasp**](https://ideagrasp.io) — connect **83 AI video, image, voice, music, caption, and 3D creative tools** inside any MCP client (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Zed, Roo Code, Codex, Antigravity, or custom stdio agents).

> **Tip:** Clients that natively support Remote Streamable-HTTP MCP (Claude Web/Desktop, ChatGPT, Cursor, Antigravity, Codex) can connect directly to `https://app.ideagrasp.io/mcp` with OAuth 2.1 — see [ideagrasp.io/connect](https://ideagrasp.io/connect). Use `ideagrasp-mcp` when your MCP host expects a local `npx` / `stdio` command or you want simple Bearer API key setup.

---

## What You Can Generate Inside Your AI Chat

| Category | Models & Capabilities |
| :--- | :--- |
| **AI Video (5s–45s)** | **Kling 4.5**, **Seedance 2.6 & Flash**, **Google Veo 3.1**, **HappyWan**, **Wan 3.0**, **MiniMax H3** — text-to-video, keyframe-to-video, video extension, character/object swap, lip sync |
| **Studio Images (2K–8K)** | **Nano Banana 3** (up to 8K & transparent PNG), **GPT Image 2**, **Seedream 5.5 / 5 Pro**, **Nano Banana Pro**, background removal, upscaling |
| **Voice, Music & Audio** | **ElevenLabs v4** voiceovers & consented voice cloning, **Google Lyria 3.5**, **Mureka v9.5**, sound effects, stem separation, Whisper transcription |
| **Editing, Captions & 3D** | Trim, stitch, reframe, animated word-by-word captions, HTML motion graphics, and **Tripo3D / Meshy** textured `.GLB` 3D meshes |
| **Built-In Cost Safety** | Pre-run `estimate_generation` quotes, automatic credit refunds on failed renders, scoped agent sub-keys, and `$0/mo` pay-as-you-go (up to **100 free starter credits**, paid credits never expire) |

---

## Quick Start (30 Seconds)

### 1. Get Your Free API Key
Sign in at [**ideagrasp.io/connect**](https://ideagrasp.io/connect) (up to **100 free starter credits**, no card required) and copy a personal API key (`igk_...`) from Studio → **API Keys**.

### 2. Test Connectivity
```bash
IDEAGRASP_API_KEY=igk_your_key npx -y ideagrasp-mcp --check
```

### 3. Add to Your MCP Client (`mcp.json` / `claude_desktop_config.json`)
```json
{
  "mcpServers": {
    "idea-grasp": {
      "command": "npx",
      "args": ["-y", "ideagrasp-mcp"],
      "env": {
        "IDEAGRASP_API_KEY": "igk_your_key_here"
      }
    }
  }
}
```

Or pass the key directly as a CLI flag:
```bash
npx -y ideagrasp-mcp --api-key igk_your_key_here
```

### Alternative Installers (PyPI & Docker Hub)
- **Python (`uvx` / `pip`, zero dependencies):**
  ```bash
  IDEAGRASP_API_KEY=igk_your_key uvx ideagrasp-mcp --check
  ```
- **Docker Hub (`ideagrasp/ideagrasp-mcp`):**
  ```bash
  docker run -i --rm -e IDEAGRASP_API_KEY=igk_your_key ideagrasp/ideagrasp-mcp
  ```
- **Autonomous AI Agent Setup (Cline / Roo Code):** see [`llms-install.md`](./llms-install.md).

---

## CLI Options & Environment Variables

| Option | Env Variable | Default | Description |
| :--- | :--- | :--- | :--- |
| `--api-key <key>` | `IDEAGRASP_API_KEY` | — | Bearer API key from [ideagrasp.io/connect](https://ideagrasp.io/connect) |
| `--endpoint <url>` | `IDEAGRASP_MCP_URL` | `https://app.ideagrasp.io/mcp` | Remote Streamable-HTTP MCP endpoint |
| `--chatgpt` | — | `false` | Route to ChatGPT-compatible endpoint (`/mcp/chatgpt`) |
| `--timeout <ms>` | `IDEAGRASP_TIMEOUT_MS` | `120000` | Per-request HTTP timeout in milliseconds |
| `--check` | — | — | Run live `initialize` handshake check and exit |
| `-v, --version` | — | — | Print package version |
| `-h, --help` | — | — | Show CLI help |

---

## Workflow Templates (n8n)

Ready-to-import automation workflow calling Idea Grasp MCP directly over HTTPS with a single Bearer Auth node:

- [**Product Photo to Vertical Short Video with Multilingual Voiceover (n8n)**](./examples/n8n/) — turns a seller product photo and short narration script (any language) into a `9:16` vertical product video with optional studio reframing, auto-duration sync, audio mixing, optional burned-in subtitles, and itemized credit tracking.

---

## Inspect Online on Glama

You can inspect all 83 tools, verify OAuth 2.1 metadata, and test Idea Grasp online via our [**Glama MCP Server listing**](https://glama.ai/mcp/servers/ideagrasp/ideagrasp-mcp) (and hosted [**Glama MCP Connector**](https://glama.ai/mcp/connectors/io.github.ideagrasp/idea-grasp)):

- Browse every tool schema and check its quality score on [Glama MCP Servers](https://glama.ai/mcp/servers/ideagrasp/ideagrasp-mcp)
- Test live MCP handshakes online using [Glama MCP Inspector](https://glama.ai/mcp/inspector)

---

## Links & Documentation

- **Website:** https://ideagrasp.io
- **Setup & Host Guides:** https://ideagrasp.io/connect
- **Prompt Examples & Real Costs:** https://ideagrasp.io/examples
- **Pay-As-You-Go Pricing:** https://ideagrasp.io/pricing
- **npm Package:** https://www.npmjs.com/package/ideagrasp-mcp
- **PyPI Package:** https://pypi.org/project/ideagrasp-mcp/
- **Docker Hub Image:** https://hub.docker.com/r/ideagrasp/ideagrasp-mcp
- **Open-Source Plugin & 30 Thin Skills:** https://github.com/ideagrasp/idea-grasp-marketplace
- **Official MCP Registry ID:** `io.github.ideagrasp/idea-grasp`

## License

MIT © [Idea Grasp](https://ideagrasp.io)

# Idea Grasp MCP (`ideagrasp-mcp`)

Zero-dependency **stdio-to-Streamable-HTTP MCP bridge** for [**Idea Grasp**](https://ideagrasp.io) — connect **83 AI video, image, voiceover, music, caption, and 3D creative tools** inside Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Zed, Roo Code, OpenAI Codex, OpenCode, and custom MCP agents.

!!! tip "Native Remote MCP Endpoint"
    MCP clients that support Remote Streamable-HTTP directly (Claude Web/Desktop, ChatGPT, Cursor, Codex, Antigravity) can connect directly to `https://app.ideagrasp.io/mcp` with OAuth 2.1 — see [**ideagrasp.io/connect**](https://ideagrasp.io/connect). Use `ideagrasp-mcp` whenever your client expects a local `stdio` command or Bearer API key setup.

---

## Quick Start (30 Seconds)

### 1. Get Your Free Starter API Key
Sign in at [**ideagrasp.io/connect**](https://ideagrasp.io/connect) (up to **100 free starter credits**, no credit card required) and generate an API key (`igk_...`) in Studio → **API Keys**.

### 2. Verify Connectivity
```bash
IDEAGRASP_API_KEY=igk_your_key npx -y ideagrasp-mcp --check
```

### 3. Add to Your MCP Config (`mcp.json`)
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

### Alternative Installers
- **Python (`uvx` / PyPI):** `IDEAGRASP_API_KEY=igk_your_key uvx ideagrasp-mcp --check`
- **Docker Hub (`ideagrasp/ideagrasp-mcp`):**
  ```bash
  docker run -i --rm -e IDEAGRASP_API_KEY=igk_your_key ideagrasp/ideagrasp-mcp
  ```

---

## CLI Options & Environment Variables

| Option | Env Variable | Default | Description |
| :--- | :--- | :--- | :--- |
| `--api-key <key>` | `IDEAGRASP_API_KEY` | — | Bearer API key from [ideagrasp.io/connect](https://ideagrasp.io/connect) |
| `--endpoint <url>` | `IDEAGRASP_MCP_URL` | `https://app.ideagrasp.io/mcp` | Remote Streamable-HTTP MCP endpoint |
| `--chatgpt` | — | `false` | Route to ChatGPT-compatible endpoint (`/mcp/chatgpt`) |
| `--timeout <ms>` | `IDEAGRASP_TIMEOUT_MS` | `120000` | Per-request HTTP timeout in milliseconds |
| `--check` | — | — | Run live `initialize` handshake check and exit |

---

## Official Links

- **Website:** [https://ideagrasp.io](https://ideagrasp.io)
- **Setup & Host Guides:** [https://ideagrasp.io/connect](https://ideagrasp.io/connect)
- **Prompt Examples & Verified Outputs:** [https://ideagrasp.io/examples](https://ideagrasp.io/examples)
- **Pay-As-You-Go Pricing:** [https://ideagrasp.io/pricing](https://ideagrasp.io/pricing)
- **GitHub Bridge Repo:** [github.com/ideagrasp/ideagrasp-mcp](https://github.com/ideagrasp/ideagrasp-mcp)
- **30 Creative Skills Marketplace:** [github.com/ideagrasp/idea-grasp-marketplace](https://github.com/ideagrasp/idea-grasp-marketplace)
- **npm:** [npmjs.com/package/ideagrasp-mcp](https://www.npmjs.com/package/ideagrasp-mcp) · **PyPI:** [pypi.org/project/ideagrasp-mcp](https://pypi.org/project/ideagrasp-mcp/) · **Docker Hub:** [hub.docker.com/r/ideagrasp/ideagrasp-mcp](https://hub.docker.com/r/ideagrasp/ideagrasp-mcp)

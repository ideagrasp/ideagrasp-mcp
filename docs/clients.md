# Client Setup Guides

Connect all **83 Idea Grasp creative MCP tools** to your preferred AI assistant or coding IDE. Full interactive host tabs are also available at [**ideagrasp.io/connect**](https://ideagrasp.io/connect).

---

## Claude Desktop (`claude_desktop_config.json`)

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

## Claude Code CLI

```bash
claude mcp add --transport http idea-grasp https://app.ideagrasp.io/mcp
```

Or via stdio bridge with an API key:
```bash
claude mcp add idea-grasp --env IDEAGRASP_API_KEY=igk_your_key -- npx -y ideagrasp-mcp
```

## Cursor, Windsurf, Cline & Roo Code

Add to `.cursor/mcp.json`, Windsurf MCP settings, or Cline `cline_mcp_settings.json`:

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

## Python (`uvx`) Setup (No Node.js Required)

```json
{
  "mcpServers": {
    "idea-grasp": {
      "command": "uvx",
      "args": ["ideagrasp-mcp"],
      "env": {
        "IDEAGRASP_API_KEY": "igk_your_key_here"
      }
    }
  }
}
```

## First Verification Prompt

Once connected, restart or open a new chat and ask:

> *"Estimate the credit cost of generating a 5-second Kling 4.5 video with native audio using Idea Grasp."*

Because `estimate_generation` is read-only and free, this confirms the MCP handshake without spending any credits.

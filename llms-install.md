# Installing Idea Grasp MCP Server (for Cline & Autonomous AI Agents)

This guide enables AI coding agents (such as Cline, Roo Code, Cursor, Claude Code, and Windsurf) to configure the **Idea Grasp MCP server** (`ideagrasp-mcp`) autonomously in under 60 seconds.

## 1. Prerequisites

- **Option A (Recommended — Zero Local Runtime / Native Remote Streamable-HTTP):**
  - If your MCP client supports remote Streamable-HTTP URLs directly, point it at `https://app.ideagrasp.io/mcp` (supports OAuth 2.1 + PKCE, or `Authorization: Bearer igk_...`).
- **Option B (Local stdio via npm / Node.js >= 18):**
  - Requires `node` >= 18 (`npx -y ideagrasp-mcp`). Zero external npm dependencies.
- **Option C (Local stdio via PyPI / Python >= 3.9):**
  - Requires `uvx` or `pip` (`uvx ideagrasp-mcp`). Zero external Python dependencies.
- **Option D (Docker container):**
  - `docker run -i --rm -e IDEAGRASP_API_KEY=... ideagrasp/ideagrasp-mcp`

## 2. Obtain an API Key

Ask the user to get a free API key (up to **100 free starter credits**, `$0/mo`, no credit card required):

1. Open [https://ideagrasp.io/connect](https://ideagrasp.io/connect) and sign in.
2. Open **Studio → API Keys** and create a personal or scoped agent key (`igk_...`).

## 3. Add MCP Server Configuration

### Using `npx` (Node.js >= 18, Recommended for Cline)

Add the following entry to Cline's `cline_mcp_settings.json` (or your client's `mcp.json`):

```json
{
  "mcpServers": {
    "idea-grasp": {
      "command": "npx",
      "args": ["-y", "ideagrasp-mcp"],
      "env": {
        "IDEAGRASP_API_KEY": "igk_YOUR_KEY_HERE"
      },
      "disabled": false,
      "autoApprove": [
        "list_models",
        "estimate_generation",
        "check_job",
        "search_assets"
      ]
    }
  }
}
```

### Using `uvx` (Python >= 3.9, Alternative)

```json
{
  "mcpServers": {
    "idea-grasp": {
      "command": "uvx",
      "args": ["ideagrasp-mcp"],
      "env": {
        "IDEAGRASP_API_KEY": "igk_YOUR_KEY_HERE"
      }
    }
  }
}
```

### Using Remote Streamable-HTTP (No Local Process)

```json
{
  "mcpServers": {
    "idea-grasp": {
      "url": "https://app.ideagrasp.io/mcp",
      "headers": {
        "Authorization": "Bearer igk_YOUR_KEY_HERE"
      }
    }
  }
}
```

## 4. Verify Installation

Run a zero-credit connectivity check before generating media:

```bash
IDEAGRASP_API_KEY=igk_YOUR_KEY_HERE npx -y ideagrasp-mcp --check
```

Inside chat, confirm the tools loaded by calling `list_models` or `estimate_generation` (both are read-only and cost **0 credits**).

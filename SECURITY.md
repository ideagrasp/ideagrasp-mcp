# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 1.x     | Yes       |

## Reporting a Vulnerability

If you discover a security vulnerability in `ideagrasp-mcp` or the hosted Idea Grasp MCP gateway, please report it privately rather than opening a public issue:

- **Email**: [support@ideagrasp.io](mailto:support@ideagrasp.io)
- **Expected response**: Within 24 business hours

Please include reproduction steps, affected versions, and any relevant logs or payload details. We do not collect or log user API keys in this bridge (`IDEAGRASP_API_KEY` is only sent as a Bearer header over HTTPS to the configured MCP endpoint).

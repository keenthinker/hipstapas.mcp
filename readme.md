# hipstapas.mcp

![GitHub release (latest SemVer)](https://img.shields.io/github/v/release/keenthinker/hipstapas.mcp?sort=semver)
[![npm version](https://img.shields.io/npm/v/hipstapas.mcp)](https://www.npmjs.com/package/hipstapas.mcp)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)

## Hipster `********` as a service

Generate passwords, UUIDs, EFF passphrases, and random numbers from your AI assistant or editor.

## What is hipstapas.mcp?

The Model Context Protocol (MCP) companion to [hipstapas.dev](https://hipstapas.dev), the Hipster Password Software as a Service. It runs [hipstapas.core](https://github.com/keenthinker/hipstapas.core) locally and connects to your MCP client over standard input and output (`stdio`). Generation does not call the hosted API.

## Quick Start

You'll need Node.js 22 or newer, npm (which includes `npx`), and a client that supports local MCP servers.

Your MCP client uses `npx` to run the [hipstapas.mcp npm package](https://www.npmjs.com/package/hipstapas.mcp) and fetches it if needed. No global installation or checkout is required. The package name is `hipstapas.mcp`; the executable is `hipstapas-mcp`.

### VS Code

Add this to your workspace's `.vscode/mcp.json`:

```json
{
    "servers": {
        "hipstapas": {
            "type": "stdio",
            "command": "npx",
            "args": ["--yes", "--package=hipstapas.mcp", "hipstapas-mcp"]
        }
    }
}
```

### Claude Desktop and Cursor

In Claude Desktop, use **Settings > Developer > Edit Config**. For a Cursor project, use `.cursor/mcp.json`. Add `hipstapas` to the existing `mcpServers` object, or use this configuration if the file is empty:

```json
{
    "mcpServers": {
        "hipstapas": {
            "command": "npx",
            "args": ["--yes", "--package=hipstapas.mcp", "hipstapas-mcp"]
        }
    }
}
```

Once the server is connected, try asking: "Generate two six-word passphrases with hipstapas."

## Tools

| Tool | What it generates | Options |
| --- | --- | --- |
| `generate_password` | Passwords, 16 to 32 characters by default | `lengthMin`, `lengthMax`, `alphabetSmall`, `alphabetCapital`, `alphabetNumber`, `alphabetSpecial`, `resultsCount` |
| `generate_uuid` | Version 4 UUIDs | `resultsCount` |
| `generate_passphrase` | Passphrases from an [EFF wordlist](https://www.eff.org/dice), six words by default | `words`, `resultsCount` |
| `generate_random_numbers` | Cryptographically secure random integers | `min`, `max`, `sort`, `noDuplicates`, `resultsCount` |

Each tool returns one result by default. Multiple results are returned as newline-separated text. Special characters in passwords, sorting, and duplicate removal are opt-in.

Local generation doesn't keep the returned value out of your client's chat history or model context. For credentials that shouldn't appear in a chat, use [hipstapas.core](https://github.com/keenthinker/hipstapas.core) directly.

## Development

From a local checkout, install dependencies and run MCP Inspector:

```sh
npm ci
npx @modelcontextprotocol/inspector node ./bin/index.js
```

To connect your MCP client to the checkout instead of the npm package, set `command` to `node` and `args` to an array containing the absolute path to your checkout's `bin/index.js`.

## Related Projects

- [hipstapas.dev](https://hipstapas.dev): Web app and hosted REST API. See the [source](https://github.com/keenthinker/hipstapas) or [API documentation](https://hipstapas.dev/docs).
- [hipstapas.core](https://github.com/keenthinker/hipstapas.core): The Node.js library that powers both the hosted service and this MCP server.
- [hipstapas.cli](https://github.com/keenthinker/hipstapas.cli): The Hipstapas terminal companion.

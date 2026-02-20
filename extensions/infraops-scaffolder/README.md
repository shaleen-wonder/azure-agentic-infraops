# InfraOps Scaffolder

Scaffold the [Agentic InfraOps](https://github.com/jonathan-vella/azure-agentic-infraops)
agent system into any VS Code workspace — no repo clone required.

## Features

- **One-click initialization** — copies agents, skills, instructions,
  and MCP configuration into your workspace
- **Update agents** — pull the latest bundled agent definitions without
  touching your project files
- **Workflow status** — track 7-step InfraOps progress per project
- **Artifact explorer** — browse generated artifacts from the activity bar
- **File watcher** — tree views refresh automatically as artifacts appear

## Quick Start

1. Install the extension from the Marketplace (or a `.vsix` file).
2. Open the Command Palette (`Ctrl+Shift+P`) and run
   **InfraOps: Initialize Workspace**.
3. The extension copies `.github/agents`, `.github/skills`,
   `.github/instructions`, and `.github/copilot-instructions.md` into
   your workspace.
4. Open Copilot Chat, select an InfraOps agent (e.g. **InfraOps
   Conductor**), and describe your project.

## Commands

| Command | Description |
|---------|-------------|
| `InfraOps: Initialize Workspace` | Scaffold agent files into the current workspace |
| `InfraOps: Update Agents & Skills` | Overwrite agents/skills with the latest bundled version |
| `InfraOps: Show Workflow Status` | Display 7-step progress for a project |

## Activity Bar

The **InfraOps** icon in the activity bar provides two panels:

- **Artifacts** — browse `agent-output/` files grouped by project
- **Workflow Steps** — see which of the 7 steps are complete

## Configuration

| Setting | Default | Description |
|---------|---------|-------------|
| `infraops.defaultRegion` | `swedencentral` | Default Azure region for new projects |
| `infraops.autoUpdate` | `false` | Check for agent updates on activation |

## Requirements

- VS Code 1.100 or later
- GitHub Copilot extension (for agent chat)

## Development

```bash
cd extensions/infraops-scaffolder
npm install
npm run compile   # tsc build
npm run watch     # incremental rebuild
```

Package a `.vsix`:

```bash
npx @vscode/vsce package
```

## License

MIT — see the repository root for details.

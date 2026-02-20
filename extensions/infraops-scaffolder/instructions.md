# InfraOps Scaffolder — Installation and Usage Guide

End-to-end instructions: download, install, initialize, and start
using the Agentic InfraOps agent system in your VS Code workspace.

## Prerequisites

Before you begin, ensure the following are installed and configured:

| Requirement | Minimum Version | Purpose |
|---|---|---|
| VS Code | 1.100+ | Extension host |
| GitHub Copilot | Latest | LLM-powered agent chat |
| GitHub Copilot Chat | Latest | Chat panel for agent interaction |
| Azure subscription | — | Target for infrastructure deployments |
| Azure CLI (`az`) | 2.60+ | Used by deploy and governance agents |

> **Copilot license**: You need an active GitHub Copilot Individual,
> Business, or Enterprise subscription. The agents run on the Copilot
> LLM — there is no separate API key or model to configure.

## Step 1 — Download the Extension

### Option A: Install from a `.vsix` File

If you received a `.vsix` package (e.g. `infraops-scaffolder-0.1.0.vsix`):

1. Download the `.vsix` file to a local folder.
2. Continue to **Step 2**.

### Option B: Build from Source

If you have the repository cloned:

```text
cd extensions/infraops-scaffolder
npm install
npm run compile
npx @vscode/vsce package
```

This produces `infraops-scaffolder-0.1.0.vsix` in the same folder.

### Option C: VS Code Marketplace (Future)

Once published, search for **Agentic InfraOps Scaffolder** in the
Extensions view (`Ctrl+Shift+X`) and click **Install**. Skip to
**Step 3** if installed this way.

## Step 2 — Install the Extension

1. Open VS Code.
2. Open the Command Palette: `Ctrl+Shift+P` (Windows/Linux) or
   `Cmd+Shift+P` (macOS).
3. Type **Extensions: Install from VSIX...** and select it.
4. Browse to the `.vsix` file and click **Install**.
5. VS Code prompts you to reload — click **Reload Now**.

After reload you will see:
- A new **InfraOps** icon in the Activity Bar (left sidebar).
- A status bar item at the bottom showing
  `$(rocket) InfraOps: Not initialized`.

## Step 3 — Enable Custom Agents in Sub-Agents (Recommended)

The InfraOps workflow uses sub-agents that hand off between steps.
Enable this VS Code setting to allow sub-agent invocations:

1. Open Settings (`Ctrl+,`).
2. Search for `customAgentInSubagent`.
3. Enable **GitHub > Copilot > Chat: Custom Agent In Subagent > Enabled**.

Or add this to your `settings.json`:

```json
{
  "github.copilot.chat": {
    "customAgentInSubagent": {
      "enabled": true
    }
  }
}
```

## Step 4 — Initialize Your Workspace

1. Open the folder where you want to scaffold infrastructure
   (this can be any project — it does not have to be the InfraOps
   repo).
2. Open the Command Palette: `Ctrl+Shift+P`.
3. Run **InfraOps: Initialize Workspace**.

The extension copies the following into your workspace:

| What | Destination | Contents |
|---|---|---|
| Agent definitions | `.github/agents/` | 10 agents + 5 sub-agents |
| Skills | `.github/skills/` | 9 reusable knowledge packs |
| Instructions | `.github/instructions/` | 20 file-type coding rules |
| Copilot instructions | `.github/copilot-instructions.md` | Global agent context |
| MCP config | `.vscode/mcp.json` | MCP server wiring |
| Output folder | `agent-output/` | Empty folder for artifacts |

After initialization:
- The status bar updates to `$(rocket) InfraOps`.
- The Activity Bar panels **Artifacts** and **Workflow Steps** become
  visible.
- A notification appears with a link to open Copilot Chat.

## Step 5 — Start Using the Agents

### 5.1 Open Copilot Chat

Press `Ctrl+Shift+I` (or click the Copilot Chat icon) to open the
chat panel.

### 5.2 Select an Agent

At the top of the chat panel, click the agent selector dropdown. You
will see the InfraOps agents:

| Agent | Purpose |
|---|---|
| **InfraOps Conductor** | Orchestrates the full 7-step workflow |
| **Requirements** | Captures project requirements (Step 1) |
| **Architect** | Architecture assessment and WAF review (Step 2) |
| **Design** | Cost estimates, ADRs, diagrams (Step 3) |
| **Bicep Plan** | Implementation plan and governance (Step 4) |
| **Bicep Code** | Generate Bicep templates (Step 5) |
| **Deploy** | Execute Azure deployment (Step 6) |
| **As-Built** | Generate documentation suite (Step 7) |
| **WAF Assessment** | Well-Architected Framework audit |
| **Diagnose** | Troubleshoot existing resources |

### 5.3 Describe Your Project

Start with the **InfraOps Conductor** agent. Type a natural-language
description of your infrastructure project. For example:

> _I need a static web app with a CDN, Azure SQL backend, and
> managed identity authentication. The environment is production,
> deployed to Sweden Central._

The Conductor guides you through all 7 steps with approval gates
between each.

### 5.4 Follow the Workflow

The 7-step workflow produces artifacts in `agent-output/{project}/`:

| Step | Agent | Output |
|---|---|---|
| 1 | Requirements | `01-requirements.md` |
| 2 | Architect | `02-architecture-assessment.md` |
| 3 | Design | `03-des-*.md`, diagrams, cost estimate |
| 4 | Bicep Plan | `04-implementation-plan.md`, governance |
| 5 | Bicep Code | `infra/bicep/{project}/` templates |
| 6 | Deploy | `06-deployment-summary.md` |
| 7 | As-Built | `07-*.md` documentation suite |

Each step requires your approval before proceeding to the next.

## Step 6 — Track Progress

### Activity Bar: Workflow Steps

Click the **InfraOps** icon in the Activity Bar to see two panels:

- **Workflow Steps** — shows which of the 7 steps are complete
  (checkmark) or pending (circle) for the currently selected project.
- **Artifacts** — browse all generated files grouped by project.
  Click any file to open it.

### Command: Show Workflow Status

Run `Ctrl+Shift+P` → **InfraOps: Show Workflow Status** to see a
summary of all projects and their step completion as a markdown
preview.

## Step 7 — Keep Agents Updated

When a new version of the extension is released with updated agent
definitions:

1. Update the extension (Marketplace auto-update or install a new
   `.vsix`).
2. Run `Ctrl+Shift+P` → **InfraOps: Update Agents & Skills**.
3. Confirm the overwrite when prompted.

This replaces `.github/agents/`, `.github/skills/`,
`.github/instructions/`, and `.github/copilot-instructions.md` with
the latest bundled versions. Your `agent-output/` artifacts and
`infra/bicep/` templates are not touched.

## Configuration

Two optional settings are available under **Agentic InfraOps** in
VS Code Settings:

| Setting | Default | Description |
|---|---|---|
| `infraops.defaultRegion` | `swedencentral` | Default Azure region for new projects |
| `infraops.autoUpdate` | `false` | Auto-update agents on extension activation |

## Troubleshooting

### Agents do not appear in the chat selector

- Confirm the extension is installed: look for the **InfraOps** icon
  in the Activity Bar.
- Ensure you ran **InfraOps: Initialize Workspace** — agents are only
  available after `.github/agents/` exists in the workspace.
- Reload VS Code (`Ctrl+Shift+P` → **Developer: Reload Window**).

### Sub-agent handoff fails

- Verify the `customAgentInSubagent` setting is enabled (see Step 3).
- Ensure all agent `.agent.md` files exist under `.github/agents/`.

### Azure CLI commands fail

- Run `az login` in a terminal to authenticate.
- Verify your subscription: `az account show`.
- The deploy agent requires Contributor or Owner role on the target
  resource group.

### MCP pricing server not available

The local Azure Pricing MCP server is excluded during scaffolding
because it requires a Python virtual environment from the full repo.
If you need pricing estimates, clone the
[full repo](https://github.com/jonathan-vella/azure-agentic-infraops)
and follow the MCP setup instructions in `mcp/azure-pricing-mcp/`.

### Extension not activating

- Check the VS Code version: the extension requires **1.100** or
  later.
- Open the Output panel (`Ctrl+Shift+U`) and select
  **Agentic InfraOps Scaffolder** from the dropdown to see logs.

## Uninstall

1. Open Extensions view (`Ctrl+Shift+X`).
2. Find **Agentic InfraOps Scaffolder** and click **Uninstall**.
3. The scaffolded files (`.github/agents/`, `.github/skills/`, etc.)
   remain in your workspace. Delete them manually if no longer needed.

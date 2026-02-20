# Azure Resource Health Report

**Generated**: 2026-02-20
**Scope**: Subscription `95ad0027-ffa7-4f15-8a92-76112d0073d9`, Resource Group `llm-app-rg`
**Assessment Window**: 7 days

## Executive Summary

| Metric | Previous Assessment | Re-run Result | Status |
| ------ | ------------------- | ------------- | ------ |
| Resource count | 4 | 4 | Unchanged |
| Required tag gaps | 4 resources | 4 resources | Unchanged |
| App Service HTTPS | Enabled | Enabled | Unchanged |
| App Service TLS | 1.2 | 1.2 | Unchanged |
| App Service managed identity | Not enabled | Not enabled | Unchanged |
| App Service public access | Enabled | Enabled | Unchanged |
| ACR admin user | Enabled | Enabled | Unchanged |
| ACR public access | Enabled | Enabled | Unchanged |
| Diagnostic settings (app/plan/acr/law) | 0/0/0/0 | 0/0/0/0 | Unchanged |
| Metric alerts | 0 | 0 | Unchanged |
| Activity log alerts | 0 | 0 | Unchanged |
| App metric `Http5xx` (latest) | 0 | 0 | Unchanged |
| App metric `AverageResponseTime` (latest) | ~16.15 s (earlier sample) | ~0.025 s | Improved |

## Resource Details

| Resource | Type | Key Health Notes |
| -------- | ---- | ---------------- |
| `llm-orchestration-app` | `Microsoft.Web/sites` | Running, `httpsOnly=true`, `minTlsVersion=1.2`, `publicNetworkAccess=Enabled`, no MI |
| `llm-app-plan` | `Microsoft.Web/serverfarms` | SKU `B1`, 1 worker, `zoneRedundant=false` |
| `llmorchestratorregistry` | `Microsoft.ContainerRegistry/registries` | SKU `Basic`, `adminUserEnabled=true`, `publicNetworkAccess=Enabled` |
| `workspace-llmapprgpKWH` | `Microsoft.OperationalInsights/workspaces` | `retentionInDays=30`, ingestion/query public access enabled |

## Issues Identified (by severity)

### Critical

- No new critical status regressions detected in this re-run.

### High

- App Service still has public network access enabled and no managed identity.
- ACR still has admin user enabled and public network access enabled.
- Diagnostic settings are still not configured for app, plan, registry, or workspace.

### Medium

- No metric alerts or activity log alerts are configured.
- Required governance tags are still missing on all discovered resources.
- Plan remains `B1` single worker and non-zone-redundant.

### Low

- No material inventory drift detected.

## Remediation Actions Taken

No direct remediation actions were executed by this assessment run.
This run was read-only and intended to validate post-remediation state.

## Monitoring Recommendations

- Enable diagnostic settings on App Service, App Service Plan, ACR, and Log Analytics workspace.
- Configure baseline alerts for HTTP 5xx, response time, CPU, and failed control-plane operations.
- Add an action group and notification routing for incident response.

## Prevention Recommendations

- Enforce managed identity and network restrictions through IaC policy guardrails.
- Disable ACR admin user and move to RBAC-based pull authentication.
- Enforce required tags using policy or deployment pipelines.

## Next Steps

1. Apply the pending security and observability remediations from `02-architecture-assessment.md`.
2. Re-run this same health assessment after changes are deployed.
3. If desired, produce an updated WAF scorecard to quantify pillar improvements.

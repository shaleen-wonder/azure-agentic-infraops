---
name: azure-waf-assessment
description: WAF assessment criteria, ARG queries, and per-resource configuration checks for evaluating existing Azure workloads. Use when assessing existing resources against Well-Architected Framework pillars, auditing Azure configurations, discovering security gaps, or generating WAF compliance reports. Provides ready-to-use KQL queries and CLI commands for resource discovery and configuration auditing.
---

# Azure WAF Assessment Skill

Assessment criteria and query patterns for evaluating existing Azure workloads
against the Well-Architected Framework.

## When to Use This Skill

- Assessing an existing Azure workload against WAF
- Auditing resource configurations for security, reliability, or cost gaps
- Generating WAF compliance reports for deployed infrastructure
- Identifying quick wins and remediation priorities

## Prerequisites

- Azure CLI authenticated (`az login`)
- Reader access to target subscription/resource group
- Azure Resource Graph access

## Resource Discovery Queries

### Full Inventory

```kusto
Resources
| where resourceGroup =~ '{rg-name}'
| project name, type, location,
  sku=tostring(sku.name),
  kind, tags,
  provisioningState=tostring(properties.provisioningState),
  id
| order by type asc
```

### Resource Count by Type

```kusto
Resources
| where resourceGroup =~ '{rg-name}'
| summarize count() by type
| order by count_ desc
```

### Tag Compliance

```kusto
Resources
| where resourceGroup =~ '{rg-name}'
| where isempty(tags.Environment)
    or isempty(tags.ManagedBy)
    or isempty(tags.Project)
    or isempty(tags.Owner)
| project name, type,
  hasEnv=isnotempty(tags.Environment),
  hasManagedBy=isnotempty(tags.ManagedBy),
  hasProject=isnotempty(tags.Project),
  hasOwner=isnotempty(tags.Owner)
```

---

## Security Checks

### Storage Accounts

```kusto
Resources
| where type == 'microsoft.storage/storageaccounts'
| where resourceGroup =~ '{rg-name}'
| project name,
  httpsOnly=tostring(properties.supportsHttpsTrafficOnly),
  minTls=tostring(properties.minimumTlsVersion),
  publicBlob=tostring(properties.allowBlobPublicAccess),
  publicNetwork=tostring(properties.publicNetworkAccess),
  sharedKey=tostring(properties.allowSharedKeyAccess)
```

| Check | Pass Criteria | Severity |
| ----- | ------------- | -------- |
| HTTPS only | `supportsHttpsTrafficOnly == true` | Critical |
| TLS 1.2+ | `minimumTlsVersion == 'TLS1_2'` | High |
| No public blob | `allowBlobPublicAccess == false` | Critical |
| No public network | `publicNetworkAccess == 'Disabled'` (prod) | High |
| No shared key | `allowSharedKeyAccess == false` | Medium |

### Key Vaults

```kusto
Resources
| where type == 'microsoft.keyvault/vaults'
| where resourceGroup =~ '{rg-name}'
| project name,
  rbacAuth=tostring(properties.enableRbacAuthorization),
  purgeProtect=tostring(properties.enablePurgeProtection),
  softDelete=tostring(properties.enableSoftDelete),
  publicNetwork=tostring(properties.publicNetworkAccess)
```

| Check | Pass Criteria | Severity |
| ----- | ------------- | -------- |
| RBAC authorization | `enableRbacAuthorization == true` | High |
| Purge protection | `enablePurgeProtection == true` | High |
| Soft delete | `enableSoftDelete == true` | Critical |
| Network restricted | `publicNetworkAccess == 'Disabled'` | Medium |

### SQL Servers

```kusto
Resources
| where type == 'microsoft.sql/servers'
| where resourceGroup =~ '{rg-name}'
| project name,
  aadOnly=tostring(properties.administrators.azureADOnlyAuthentication),
  minTls=tostring(properties.minimalTlsVersion),
  publicNetwork=tostring(properties.publicNetworkAccess)
```

| Check | Pass Criteria | Severity |
| ----- | ------------- | -------- |
| AAD-only auth | `azureADOnlyAuthentication == true` | Critical |
| TLS 1.2+ | `minimalTlsVersion == '1.2'` | High |
| No public access | `publicNetworkAccess == 'Disabled'` | High |

### App Services / Function Apps

```kusto
Resources
| where type in ('microsoft.web/sites', 'microsoft.web/sites/slots')
| where resourceGroup =~ '{rg-name}'
| project name, kind,
  httpsOnly=tostring(properties.httpsOnly),
  minTls=tostring(properties.siteConfig.minTlsVersion),
  ftps=tostring(properties.siteConfig.ftpsState),
  managedId=tostring(identity.type),
  publicNetwork=tostring(properties.publicNetworkAccess)
```

| Check | Pass Criteria | Severity |
| ----- | ------------- | -------- |
| HTTPS only | `httpsOnly == true` | Critical |
| TLS 1.2+ | `minTlsVersion == '1.2'` | High |
| FTPS disabled | `ftpsState == 'Disabled'` | Medium |
| Managed identity | `identity.type` is set | High |

### Public IP Exposure

```kusto
Resources
| where type == 'microsoft.network/publicipaddresses'
| where resourceGroup =~ '{rg-name}'
| project name,
  ip=tostring(properties.ipAddress),
  allocation=tostring(properties.publicIPAllocationMethod),
  associatedTo=tostring(properties.ipConfiguration.id)
```

### Network Security Groups — Inbound Any

```kusto
Resources
| where type == 'microsoft.network/networksecuritygroups'
| where resourceGroup =~ '{rg-name}'
| mv-expand rule = properties.securityRules
| where rule.properties.direction == 'Inbound'
  and rule.properties.access == 'Allow'
  and rule.properties.sourceAddressPrefix == '*'
| project nsgName=name,
  ruleName=tostring(rule.name),
  destPort=tostring(rule.properties.destinationPortRange),
  priority=toint(rule.properties.priority)
```

---

## Reliability Checks

### Backup Vaults

```bash
az backup vault list -g {rg-name} --query "[].{name:name, location:location}" -o table
az backup item list --vault-name {vault} -g {rg-name} --query "[].{name:name, type:properties.workloadType, status:properties.protectionState}" -o table
```

### Availability Zone Support

```kusto
Resources
| where resourceGroup =~ '{rg-name}'
| where isnotempty(zones)
| project name, type, zones
```

### Resources Without AZ

```kusto
Resources
| where resourceGroup =~ '{rg-name}'
| where type in (
  'microsoft.compute/virtualmachines',
  'microsoft.sql/servers/databases',
  'microsoft.cache/redis')
| where isempty(zones)
| project name, type, sku=tostring(sku.name)
```

### Storage Redundancy

```kusto
Resources
| where type == 'microsoft.storage/storageaccounts'
| where resourceGroup =~ '{rg-name}'
| project name,
  redundancy=tostring(sku.name),
  isLRS=sku.name has 'LRS'
```

| Check | Pass Criteria | Severity |
| ----- | ------------- | -------- |
| Not LRS in production | SKU contains GRS/ZRS/GZRS | High |
| Geo-redundant backups | GRS or RA-GRS | Medium |

---

## Performance Checks

### App Service Plan Density

```bash
az appservice plan list -g {rg-name} \
  --query "[].{name:name, sku:sku.name, workers:sku.capacity, apps:numberOfSites}" -o table
```

### Autoscale Rules

```bash
az monitor autoscale list -g {rg-name} \
  --query "[].{name:name, target:targetResourceUri, min:profiles[0].capacity.minimum, max:profiles[0].capacity.maximum}" -o table
```

### CDN / Front Door Presence

```kusto
Resources
| where resourceGroup =~ '{rg-name}'
| where type in (
  'microsoft.cdn/profiles',
  'microsoft.network/frontdoors',
  'microsoft.cdn/profiles/afdendpoints')
| project name, type, sku=tostring(sku.name)
```

---

## Operational Checks

### Diagnostic Settings

```bash
# Check for each resource
az monitor diagnostic-settings list --resource {resource-id} \
  --query "[].{name:name, workspace:workspaceId, storage:storageAccountId}" -o table
```

### Alert Rules

```bash
az monitor metrics alert list -g {rg-name} \
  --query "[].{name:name, severity:severity, enabled:enabled, target:scopes[0]}" -o table
```

### Activity Log — Recent Failures

```bash
az monitor activity-log list -g {rg-name} \
  --status Failed --offset 7d \
  --query "[].{time:eventTimestamp, operation:operationName.value, status:status.value, message:properties.statusMessage}" \
  -o table
```

---

## Cost Checks

### Orphaned Resources

```kusto
Resources
| where type == 'microsoft.network/publicipaddresses'
| where isempty(properties.ipConfiguration)
| project name, type, location
```

```kusto
Resources
| where type == 'microsoft.compute/disks'
| where managedBy == ''
| project name, diskSizeGb=tostring(properties.diskSizeGB), sku=tostring(sku.name)
```

### Over-Provisioned VMs

```bash
# Check CPU utilization over last 7 days
az monitor metrics list --resource {vm-id} \
  --metric "Percentage CPU" --aggregation Average \
  --interval PT1H --start-time {7-days-ago} \
  --query "value[0].timeseries[0].data[].average" -o tsv
```

Rule: Average CPU < 10% over 7 days indicates over-provisioning.

---

## WAF Scoring Guide

Score each pillar 1-10 based on the proportion of checks that pass.

### Calculation Method

For each pillar, categorize findings by severity:

| Finding Severity | Score Penalty |
| ---------------- | ------------- |
| Critical (🔴)   | -2.0 per finding |
| High (🟠)       | -1.0 per finding |
| Medium (🟡)     | -0.5 per finding |
| Low (🟢)        | -0.25 per finding |

Start from 10.0, subtract penalties, floor at 1.0.

### Confidence Levels

| Level  | When to Use |
| ------ | ----------- |
| High   | All checks ran successfully, complete data |
| Medium | Some checks skipped (permissions, not applicable) |
| Low    | Limited data, many assumptions needed |

---

## Recommendation Prioritization

Use the effort/impact matrix:

| Impact ↓ / Effort → | Small (hours) | Medium (days) | Large (weeks) |
| -------------------- | ------------- | ------------- | ------------- |
| **High**             | 🏆 Quick Win  | ⭐ Plan Next  | 📋 Strategic  |
| **Medium**           | ✅ Do It      | 📋 Backlog    | 🔄 Consider   |
| **Low**              | ✅ If Time    | 🔄 Defer      | ❌ Skip       |

Category labels for recommendations:

| Category | Examples |
| -------- | -------- |
| 🔒 Security | Enable TLS 1.2, disable public access, add managed identity |
| 🔄 Reliability | Add backup, enable AZ, configure health probes |
| ⚡ Performance | Right-size SKU, add autoscale, enable caching |
| 💰 Cost | Remove orphaned resources, downsize, reserved instances |
| 🔧 Operations | Enable diagnostics, add alerts, fix tags |

---

## References

| Topic                      | Link |
| -------------------------- | ---- |
| Well-Architected Framework | [Overview](https://learn.microsoft.com/azure/well-architected/) |
| WAF Assessment Tool        | [Azure Advisor WAF](https://learn.microsoft.com/azure/advisor/advisor-overview) |
| Azure Resource Graph       | [ARG Overview](https://learn.microsoft.com/azure/governance/resource-graph/overview) |
| Security Checklist         | [WAF Security](https://learn.microsoft.com/azure/well-architected/security/checklist) |
| Reliability Checklist      | [WAF Reliability](https://learn.microsoft.com/azure/well-architected/reliability/checklist) |
| Cost Optimization          | [WAF Cost](https://learn.microsoft.com/azure/well-architected/cost-optimization/checklist) |

<!-- markdownlint-disable MD033 MD041 -->

<a id="readme-top"></a>

<div align="center">

![Status](https://img.shields.io/badge/Status-In%20Progress-yellow?style=for-the-badge)
![Step](https://img.shields.io/badge/Step-4%20of%207-blue?style=for-the-badge)
![Cost](https://img.shields.io/badge/Est.%20Cost-~%2436%2Fmo-purple?style=for-the-badge)

# 🏗️ swa-cdn

**Public marketing site on Azure Static Web Apps with CDN and Key Vault**

[View Architecture](#-architecture) · [View Artifacts](#-generated-artifacts) · [View Progress](#-workflow-progress)

</div>

---

## 📋 Project Summary

| Property           | Value                           |
| ------------------ | ------------------------------- |
| **Created**        | 2026-02-20                      |
| **Last Updated**   | 2026-02-21                      |
| **Region**         | swedencentral (SWA: westeurope) |
| **Environment**    | Dev                             |
| **Estimated Cost** | ~$35.95/month                   |
| **AVM Coverage**   | 100% (5/5 modules)              |

---

## ✅ Workflow Progress

```text
[████████░░░░░░] 57% Complete
```

| Step | Phase          |                                   Status                                    | Artifact                                                           |
| :--: | -------------- | :-------------------------------------------------------------------------: | ------------------------------------------------------------------ |
|  1   | Requirements   |  ![Done](https://img.shields.io/badge/-Done-success?style=flat-square)      | [01-requirements.md](./01-requirements.md)                         |
|  2   | Architecture   |  ![Done](https://img.shields.io/badge/-Done-success?style=flat-square)      | [02-architecture-assessment.md](./02-architecture-assessment.md)   |
|  3   | Design         |  ![Done](https://img.shields.io/badge/-Done-success?style=flat-square)      | [03-des-cost-estimate.md](./03-des-cost-estimate.md)              |
|  4   | Planning       |  ![Done](https://img.shields.io/badge/-Done-success?style=flat-square)      | [04-implementation-plan.md](./04-implementation-plan.md)           |
|  5   | Implementation |  ![Pending](https://img.shields.io/badge/-Pending-lightgrey?style=flat-square) | [05-implementation-reference.md](./05-implementation-reference.md) |
|  6   | Deployment     |  ![Pending](https://img.shields.io/badge/-Pending-lightgrey?style=flat-square) | [06-deployment-summary.md](./06-deployment-summary.md)             |
|  7   | Documentation  |  ![Pending](https://img.shields.io/badge/-Pending-lightgrey?style=flat-square) | [07-documentation-index.md](./07-documentation-index.md)           |

> **Legend**:
> ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) Complete
> | ![WIP](https://img.shields.io/badge/-WIP-yellow?style=flat-square) In Progress
> | ![Pending](https://img.shields.io/badge/-Pending-lightgrey?style=flat-square) Pending
> | ![Skip](https://img.shields.io/badge/-Skipped-blue?style=flat-square) Skipped

---

## 🏛️ Architecture

### Key Resources

| Resource         | Type             | SKU             | Purpose                             |
| ---------------- | ---------------- | --------------- | ----------------------------------- |
| Static Web App   | Web/Static-Site  | Free            | Frontend hosting (westeurope)       |
| Azure Front Door | CDN/Profile      | Standard        | Global CDN + edge security          |
| Key Vault        | Key-Vault/Vault  | Standard        | Secrets management (swedencentral)  |
| Log Analytics    | Operational Insights | Free (5GB) | Centralized logging                 |
| App Insights     | Insights/Component | Workspace    | Application telemetry               |

---

## 📄 Generated Artifacts

<details>
<summary><strong>📁 Step 1-3: Requirements, Architecture & Design</strong></summary>

| File                                       | Description                    |                                   Status                                    | Created    |
| ------------------------------------------ | ------------------------------ | :-------------------------------------------------------------------------: | ---------- |
| [01-requirements.md](./01-requirements.md) | Project requirements with NFRs | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square)       | 2026-02-20 |
| [02-architecture-assessment.md](./02-architecture-assessment.md) | WAF assessment (5 pillars) | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-20 |
| [03-des-cost-estimate.md](./03-des-cost-estimate.md) | Detailed cost estimate | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-20 |

</details>

<details>
<summary><strong>📁 Step 4: Planning</strong></summary>

| File                                       | Description                    |                                   Status                                    | Created    |
| ------------------------------------------ | ------------------------------ | :-------------------------------------------------------------------------: | ---------- |
| [04-implementation-plan.md](./04-implementation-plan.md) | Implementation plan (7 tasks) | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-21 |
| [04-governance-constraints.md](./04-governance-constraints.md) | Governance policy analysis | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-21 |
| [04-governance-constraints.json](./04-governance-constraints.json) | Machine-readable policy data | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-21 |
| [04-dependency-diagram.py](./04-dependency-diagram.py) | Dependency diagram source | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-21 |
| [04-dependency-diagram.png](./04-dependency-diagram.png) | Dependency diagram image | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-21 |
| [04-runtime-diagram.py](./04-runtime-diagram.py) | Runtime diagram source | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-21 |
| [04-runtime-diagram.png](./04-runtime-diagram.png) | Runtime diagram image | ![Done](https://img.shields.io/badge/-Done-success?style=flat-square) | 2026-02-21 |

</details>

---

## 🔗 Related Resources

| Resource            | Path                                                   |
| ------------------- | ------------------------------------------------------ |
| **Bicep Templates** | [`infra/bicep/swa-cdn/`](../../infra/bicep/swa-cdn/)   |
| **Workflow Docs**   | [`docs/workflow.md`](../../docs/workflow.md)            |
| **Troubleshooting** | [`docs/troubleshooting.md`](../../docs/troubleshooting.md) |

---

<div align="center">

**Generated by [Agentic InfraOps](../../README.md)** · [Report Issue](https://github.com/jonathan-vella/azure-agentic-infraops/issues/new)

<a href="#readme-top">⬆️ Back to Top</a>

</div>

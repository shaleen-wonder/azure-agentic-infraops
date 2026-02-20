"""
04-dependency-diagram.py — swa-cdn Module Dependency Graph

Prerequisites:
    pip install diagrams
    System: graphviz (apt install graphviz / choco install graphviz)

Generate:
    python agent-output/swa-cdn/04-dependency-diagram.py
"""

from diagrams import Diagram, Edge
from diagrams.azure.web import AppServices
from diagrams.azure.network import FrontDoors
from diagrams.azure.security import KeyVaults
from diagrams.azure.monitor import ApplicationInsights, LogAnalyticsWorkspaces

graph_attr = {
    "bgcolor": "white",
    "pad": "0.8",
    "nodesep": "1.0",
    "ranksep": "1.0",
    "splines": "spline",
    "fontname": "Arial Bold",
    "fontsize": "16",
    "dpi": "150",
}

node_attr = {
    "fontname": "Arial Bold",
    "fontsize": "11",
    "labelloc": "t",
}

with Diagram(
    "swa-cdn — Module Dependencies",
    filename="agent-output/swa-cdn/04-dependency-diagram",
    show=False,
    direction="TB",
    graph_attr=graph_attr,
    node_attr=node_attr,
    outformat="png",
):
    n_ops_log = LogAnalyticsWorkspaces("logAnalytics.bicep\nLog Analytics")
    n_web_swa = AppServices("staticWebApp.bicep\nStatic Web App")
    n_ops_appi = ApplicationInsights("appInsights.bicep\nApp Insights")
    n_sec_kv = KeyVaults("keyVault.bicep\nKey Vault")
    n_edge_fd = FrontDoors("frontDoor.bicep\nFront Door")

    n_ops_log >> Edge(label="workspaceId", style="dashed", color="#0078D4") >> n_ops_appi
    n_ops_log >> Edge(label="diagnostics", style="dashed", color="#0078D4") >> n_sec_kv
    n_ops_log >> Edge(label="diagnostics", style="dashed", color="#0078D4") >> n_edge_fd
    n_web_swa >> Edge(label="identityPrincipalId", style="bold", color="#E81123") >> n_sec_kv
    n_web_swa >> Edge(label="defaultHostname", style="bold", color="#107C10") >> n_edge_fd

"""
04-runtime-diagram.py — swa-cdn Runtime Flow Diagram

Prerequisites:
    pip install diagrams
    System: graphviz (apt install graphviz / choco install graphviz)

Generate:
    python agent-output/swa-cdn/04-runtime-diagram.py
"""

from diagrams import Diagram, Cluster, Edge
from diagrams.azure.web import AppServices
from diagrams.azure.network import FrontDoors
from diagrams.azure.security import KeyVaults
from diagrams.azure.monitor import ApplicationInsights, LogAnalyticsWorkspaces
from diagrams.onprem.client import Users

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

cluster_style = {
    "margin": "30",
    "fontname": "Arial Bold",
    "fontsize": "14",
}

with Diagram(
    "swa-cdn — Runtime Flow",
    filename="agent-output/swa-cdn/04-runtime-diagram",
    show=False,
    direction="LR",
    graph_attr=graph_attr,
    node_attr=node_attr,
    outformat="png",
):
    n_ext_user = Users("Public Visitors")

    with Cluster("Edge Tier", graph_attr=cluster_style):
        n_edge_fd = FrontDoors("afd-swa-cdn-dev\nFront Door Standard")

    with Cluster("Application Tier (westeurope)", graph_attr=cluster_style):
        n_web_swa = AppServices("stapp-swa-cdn-dev\nStatic Web App Free")

    with Cluster("Security Tier (swedencentral)", graph_attr=cluster_style):
        n_sec_kv = KeyVaults("kv-swacn-dev\nKey Vault Standard")

    with Cluster("Observability Tier (swedencentral)", graph_attr=cluster_style):
        n_ops_appi = ApplicationInsights("appi-swa-cdn-dev\nApp Insights")
        n_ops_log = LogAnalyticsWorkspaces("log-swa-cdn-dev\nLog Analytics")

    # Request flow
    n_ext_user >> Edge(label="HTTPS", color="#0078D4", style="bold") >> n_edge_fd
    n_edge_fd >> Edge(label="origin pull", color="#0078D4") >> n_web_swa

    # Secret flow
    n_web_swa >> Edge(label="managed identity", color="#E81123", style="dashed") >> n_sec_kv

    # Telemetry flow
    n_web_swa >> Edge(label="telemetry", color="#FFB900", style="dotted") >> n_ops_appi
    n_edge_fd >> Edge(label="access logs", color="#FFB900", style="dotted") >> n_ops_log
    n_sec_kv >> Edge(label="audit logs", color="#FFB900", style="dotted") >> n_ops_log
    n_ops_appi >> Edge(label="ingestion", color="#FFB900", style="dotted") >> n_ops_log

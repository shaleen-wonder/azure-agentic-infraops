import * as vscode from 'vscode';
import { initializeWorkspace } from './commands/initialize';
import { updateAgents } from './commands/update';
import { showStatus } from './commands/status';
import { ArtifactTreeProvider } from './views/artifactTree';
import { WorkflowTreeProvider } from './views/workflowTree';

let statusBarItem: vscode.StatusBarItem;

export function activate(context: vscode.ExtensionContext) {
  statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    50
  );
  statusBarItem.command = 'infraops.status';
  context.subscriptions.push(statusBarItem);

  context.subscriptions.push(
    vscode.commands.registerCommand('infraops.initialize', () =>
      initializeWorkspace(context, statusBarItem)
    )
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('infraops.update', () =>
      updateAgents(context)
    )
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('infraops.status', () =>
      showStatus()
    )
  );

  const artifactTree = new ArtifactTreeProvider();
  const workflowTree = new WorkflowTreeProvider();

  context.subscriptions.push(
    vscode.window.registerTreeDataProvider('infraops.artifacts', artifactTree)
  );
  context.subscriptions.push(
    vscode.window.registerTreeDataProvider('infraops.workflow', workflowTree)
  );

  const watcher = vscode.workspace.createFileSystemWatcher(
    '**/agent-output/**/*.md'
  );
  watcher.onDidCreate(() => artifactTree.refresh());
  watcher.onDidChange(() => {
    artifactTree.refresh();
    workflowTree.refresh();
  });
  watcher.onDidDelete(() => artifactTree.refresh());
  context.subscriptions.push(watcher);

  checkInitialized(statusBarItem);
}

function checkInitialized(statusBar: vscode.StatusBarItem) {
  const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri;
  if (!workspaceRoot) {
    return;
  }

  const agentsUri = vscode.Uri.joinPath(workspaceRoot, '.github', 'agents');
  vscode.workspace.fs.stat(agentsUri).then(
    () => {
      vscode.commands.executeCommand(
        'setContext',
        'infraops.initialized',
        true
      );
      statusBar.text = '$(rocket) InfraOps';
      statusBar.tooltip = 'Agentic InfraOps — initialized';
      statusBar.show();
    },
    () => {
      statusBar.text = '$(rocket) InfraOps: Not initialized';
      statusBar.tooltip = 'Run "InfraOps: Initialize Workspace" to get started';
      statusBar.show();
    }
  );
}

export function deactivate() {
  statusBarItem?.dispose();
}

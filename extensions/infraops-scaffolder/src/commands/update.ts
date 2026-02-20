import * as vscode from 'vscode';
import * as path from 'path';

const UPDATE_DIRS = [
  '.github/agents',
  '.github/skills',
  '.github/instructions',
];

const UPDATE_FILES = [
  '.github/copilot-instructions.md',
];

export async function updateAgents(
  context: vscode.ExtensionContext
): Promise<void> {
  const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri;
  if (!workspaceRoot) {
    vscode.window.showErrorMessage('No workspace folder open.');
    return;
  }

  const choice = await vscode.window.showInformationMessage(
    'Update InfraOps agents and skills to the latest bundled version? ' +
    'This will overwrite existing agent/skill files.',
    { modal: true },
    'Update',
    'Cancel'
  );
  if (choice !== 'Update') {
    return;
  }

  const resourcesRoot = vscode.Uri.file(
    path.join(context.extensionPath, 'resources', 'scaffold')
  );

  await vscode.window.withProgress(
    {
      location: vscode.ProgressLocation.Notification,
      title: 'InfraOps: Updating agents & skills',
      cancellable: false,
    },
    async (progress) => {
      const total = UPDATE_DIRS.length + UPDATE_FILES.length;
      let step = 0;

      for (const dir of UPDATE_DIRS) {
        step++;
        progress.report({
          increment: 100 / total,
          message: `Updating ${dir}...`,
        });
        const src = vscode.Uri.joinPath(resourcesRoot, dir);
        const tgt = vscode.Uri.joinPath(workspaceRoot, dir);
        await copyDirectoryRecursive(src, tgt);
      }

      for (const file of UPDATE_FILES) {
        step++;
        progress.report({
          increment: 100 / total,
          message: `Updating ${file}...`,
        });
        const src = vscode.Uri.joinPath(resourcesRoot, file);
        const tgt = vscode.Uri.joinPath(workspaceRoot, file);
        await vscode.workspace.fs.copy(src, tgt, { overwrite: true });
      }
    }
  );

  vscode.window.showInformationMessage(
    'InfraOps agents and skills updated to the latest version.'
  );
}

async function copyDirectoryRecursive(
  source: vscode.Uri,
  target: vscode.Uri
): Promise<void> {
  await vscode.workspace.fs.createDirectory(target);
  const entries = await vscode.workspace.fs.readDirectory(source);
  for (const [name, type] of entries) {
    const srcUri = vscode.Uri.joinPath(source, name);
    const tgtUri = vscode.Uri.joinPath(target, name);
    if (type === vscode.FileType.Directory) {
      await copyDirectoryRecursive(srcUri, tgtUri);
    } else {
      await vscode.workspace.fs.copy(srcUri, tgtUri, { overwrite: true });
    }
  }
}

import * as vscode from 'vscode';

export class ArtifactTreeProvider
  implements vscode.TreeDataProvider<ArtifactItem>
{
  private _onDidChangeTreeData = new vscode.EventEmitter<
    ArtifactItem | undefined
  >();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  refresh(): void {
    this._onDidChangeTreeData.fire(undefined);
  }

  getTreeItem(element: ArtifactItem): vscode.TreeItem {
    return element;
  }

  async getChildren(element?: ArtifactItem): Promise<ArtifactItem[]> {
    const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri;
    if (!workspaceRoot) {
      return [];
    }

    const outputDir = vscode.Uri.joinPath(workspaceRoot, 'agent-output');

    if (!element) {
      try {
        const entries = await vscode.workspace.fs.readDirectory(outputDir);
        return entries
          .filter(([, type]) => type === vscode.FileType.Directory)
          .map(
            ([name]) =>
              new ArtifactItem(
                name,
                vscode.TreeItemCollapsibleState.Collapsed,
                vscode.Uri.joinPath(outputDir, name)
              )
          );
      } catch {
        return [];
      }
    }

    try {
      const entries = await vscode.workspace.fs.readDirectory(element.resourceUri!);
      return entries
        .filter(
          ([name, type]) =>
            type === vscode.FileType.File && name.endsWith('.md')
        )
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name]) => {
          const fileUri = vscode.Uri.joinPath(element.resourceUri!, name);
          const item = new ArtifactItem(
            name,
            vscode.TreeItemCollapsibleState.None,
            fileUri
          );
          item.command = {
            command: 'vscode.open',
            title: 'Open',
            arguments: [fileUri],
          };
          item.iconPath = getIconForFile(name);
          return item;
        });
    } catch {
      return [];
    }
  }
}

function getIconForFile(name: string): vscode.ThemeIcon {
  if (name.startsWith('01-')) { return new vscode.ThemeIcon('checklist'); }
  if (name.startsWith('02-')) { return new vscode.ThemeIcon('shield'); }
  if (name.startsWith('03-')) { return new vscode.ThemeIcon('symbol-color'); }
  if (name.startsWith('04-')) { return new vscode.ThemeIcon('tasklist'); }
  if (name.startsWith('05-')) { return new vscode.ThemeIcon('code'); }
  if (name.startsWith('06-')) { return new vscode.ThemeIcon('cloud-upload'); }
  if (name.startsWith('07-')) { return new vscode.ThemeIcon('book'); }
  if (name.startsWith('08-')) { return new vscode.ThemeIcon('pulse'); }
  if (name === 'README.md') { return new vscode.ThemeIcon('home'); }
  return new vscode.ThemeIcon('file');
}

class ArtifactItem extends vscode.TreeItem {
  constructor(
    label: string,
    collapsibleState: vscode.TreeItemCollapsibleState,
    public readonly resourceUri: vscode.Uri
  ) {
    super(label, collapsibleState);
    this.tooltip = resourceUri.fsPath;
  }
}

import * as vscode from 'vscode';

const STEPS = [
  { step: 1, name: 'Requirements', file: '01-requirements.md', icon: 'checklist' },
  { step: 2, name: 'Architecture', file: '02-architecture-assessment.md', icon: 'shield' },
  { step: 3, name: 'Design', file: '03-des-cost-estimate.md', icon: 'symbol-color' },
  { step: 4, name: 'Planning', file: '04-implementation-plan.md', icon: 'tasklist' },
  { step: 5, name: 'Implementation', file: '05-implementation-reference.md', icon: 'code' },
  { step: 6, name: 'Deployment', file: '06-deployment-summary.md', icon: 'cloud-upload' },
  { step: 7, name: 'Documentation', file: '07-documentation-index.md', icon: 'book' },
];

export class WorkflowTreeProvider
  implements vscode.TreeDataProvider<WorkflowStep>
{
  private _onDidChangeTreeData = new vscode.EventEmitter<
    WorkflowStep | undefined
  >();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  refresh(): void {
    this._onDidChangeTreeData.fire(undefined);
  }

  getTreeItem(element: WorkflowStep): vscode.TreeItem {
    return element;
  }

  async getChildren(): Promise<WorkflowStep[]> {
    const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri;
    if (!workspaceRoot) {
      return [];
    }

    const outputDir = vscode.Uri.joinPath(workspaceRoot, 'agent-output');
    let projects: [string, vscode.FileType][];
    try {
      projects = await vscode.workspace.fs.readDirectory(outputDir);
    } catch {
      return [];
    }

    const projectDirs = projects
      .filter(([, type]) => type === vscode.FileType.Directory)
      .map(([name]) => name);

    // Show steps for the first project (or none if empty)
    const project = projectDirs[0];
    if (!project) {
      return [];
    }

    const projectDir = vscode.Uri.joinPath(outputDir, project);
    const items: WorkflowStep[] = [];

    for (const s of STEPS) {
      const fileUri = vscode.Uri.joinPath(projectDir, s.file);
      let exists = false;
      try {
        await vscode.workspace.fs.stat(fileUri);
        exists = true;
      } catch {
        // not found
      }

      const item = new WorkflowStep(
        `Step ${s.step}: ${s.name}`,
        exists,
        s.icon,
        exists ? fileUri : undefined
      );
      items.push(item);
    }

    return items;
  }
}

class WorkflowStep extends vscode.TreeItem {
  constructor(
    label: string,
    done: boolean,
    iconId: string,
    fileUri?: vscode.Uri
  ) {
    super(label, vscode.TreeItemCollapsibleState.None);
    this.description = done ? 'Done' : 'Pending';
    this.iconPath = new vscode.ThemeIcon(
      done ? 'pass-filled' : 'circle-large-outline'
    );
    this.tooltip = done ? `Complete — click to open` : 'Not started';

    if (fileUri) {
      this.command = {
        command: 'vscode.open',
        title: 'Open',
        arguments: [fileUri],
      };
    }
  }
}

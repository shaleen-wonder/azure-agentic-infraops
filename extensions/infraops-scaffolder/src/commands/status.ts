import * as vscode from 'vscode';

interface StepInfo {
  step: number;
  name: string;
  file: string;
  status: 'done' | 'pending';
}

const WORKFLOW_STEPS: Omit<StepInfo, 'status'>[] = [
  { step: 1, name: 'Requirements', file: '01-requirements.md' },
  { step: 2, name: 'Architecture', file: '02-architecture-assessment.md' },
  { step: 3, name: 'Design', file: '03-des-cost-estimate.md' },
  { step: 4, name: 'Planning', file: '04-implementation-plan.md' },
  { step: 5, name: 'Implementation', file: '05-implementation-reference.md' },
  { step: 6, name: 'Deployment', file: '06-deployment-summary.md' },
  { step: 7, name: 'Documentation', file: '07-documentation-index.md' },
];

export async function showStatus(): Promise<void> {
  const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri;
  if (!workspaceRoot) {
    vscode.window.showErrorMessage('No workspace folder open.');
    return;
  }

  const outputDir = vscode.Uri.joinPath(workspaceRoot, 'agent-output');
  let projects: [string, vscode.FileType][] = [];
  try {
    projects = await vscode.workspace.fs.readDirectory(outputDir);
  } catch {
    vscode.window.showInformationMessage(
      'No agent-output folder found. Run "InfraOps: Initialize Workspace" first.'
    );
    return;
  }

  const projectDirs = projects
    .filter(([, type]) => type === vscode.FileType.Directory)
    .map(([name]) => name);

  if (projectDirs.length === 0) {
    vscode.window.showInformationMessage(
      'No projects found in agent-output/. Start a conversation with the InfraOps Conductor.'
    );
    return;
  }

  let selectedProject: string;
  if (projectDirs.length === 1) {
    selectedProject = projectDirs[0];
  } else {
    const picked = await vscode.window.showQuickPick(projectDirs, {
      placeHolder: 'Select a project to view status',
    });
    if (!picked) {
      return;
    }
    selectedProject = picked;
  }

  const projectDir = vscode.Uri.joinPath(outputDir, selectedProject);
  const steps: StepInfo[] = [];

  for (const s of WORKFLOW_STEPS) {
    const fileUri = vscode.Uri.joinPath(projectDir, s.file);
    let exists = false;
    try {
      await vscode.workspace.fs.stat(fileUri);
      exists = true;
    } catch {
      // file doesn't exist
    }
    steps.push({ ...s, status: exists ? 'done' : 'pending' });
  }

  const done = steps.filter((s) => s.status === 'done').length;
  const pct = Math.round((done / steps.length) * 100);

  const lines = [
    `# ${selectedProject} — Workflow Status (${pct}%)`,
    '',
    ...steps.map(
      (s) =>
        `${s.status === 'done' ? '✅' : '⬜'} Step ${s.step}: ${s.name} — ${s.file}`
    ),
    '',
    `Progress: ${done}/${steps.length} steps complete`,
  ];

  const doc = await vscode.workspace.openTextDocument({
    content: lines.join('\n'),
    language: 'markdown',
  });
  await vscode.window.showTextDocument(doc, { preview: true });
}

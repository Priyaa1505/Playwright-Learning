const { spawnSync } = require('node:child_process');
const path = require('node:path');

let input = '';
process.stdin.on('data', chunk => (input += chunk));
process.stdin.on('end', () => {
  let file = '';
  try {
    file = JSON.parse(input).tool_input.file_path || '';
  } catch (e) {
    process.exit(0);
  }

  const isSpec = file.endsWith('.spec.ts') && file.split(path.sep).includes('tests');
  if (!isSpec) process.exit(0);

  const name = path.basename(file, '.spec.ts');
  const result = spawnSync('npx', ['playwright', 'test', name, '--reporter=line'], {
    encoding: 'utf8',
    shell: true,
  });

  if (result.status !== 0) {
    console.error(result.stdout + result.stderr);
    process.exit(2);
  }
});
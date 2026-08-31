const { execSync } = require('child_process');

function sh(cmd) {
  console.log('> ' + cmd);
  return execSync(cmd, { stdio: 'inherit' });
}

try {
  // 1. Reset to clean baseline
  sh('git checkout main');
  
  // Make sure all untracked files are staged
  sh('git add .');
  sh('git commit -m "chore: add build entrypoints, lockfile, and update env documentation"');
  
  // Push to remote
  sh('git push origin main');
  console.log('Main branch updated.');
} catch (e) {
  console.error(e.message);
}

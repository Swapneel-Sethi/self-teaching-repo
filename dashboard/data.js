window.repoMemory = {
  rules: [
    { rule: 'Read MEMORY.md before starting a task and follow its rules.', why: 'Prior decisions and corrections should guide every new run.', learnedIn: 'PR #1 (initial Playbook seed)' },
    { rule: 'Keep the project dependency-free and runnable locally.', why: 'A small repo should be easy to inspect and use without setup.', learnedIn: 'PR #1 (initial Playbook seed)' },
    { rule: 'Add each correction or newly discovered convention to MEMORY.md in the same pull request as the code change.', why: 'The repo should retain useful lessons as soon as they are learned.', learnedIn: 'PR #1 (initial Playbook seed)' }
  ],
  runs: [{ name: 'Initial setup', corrections: 0 }]
};

window.repoMemory = {
  rules: [
    { rule: 'Read MEMORY.md before starting a task and follow its rules.', why: 'Prior decisions and corrections should guide every new run.', learnedIn: 'PR #1 (initial Playbook seed)' },
    { rule: 'Keep the project dependency-free and runnable locally.', why: 'A small repo should be easy to inspect and use without setup.', learnedIn: 'PR #1 (initial Playbook seed)' },
    { rule: 'Add each correction or newly discovered convention to MEMORY.md in the same pull request as the code change.', why: 'The repo should retain useful lessons as soon as they are learned.', learnedIn: 'PR #1 (initial Playbook seed)' },
    { rule: 'Keep local helper scripts dependency-free and make previews read-only.', why: 'Lessons should be easy to inspect without changing project files.', learnedIn: 'PR #2 (this run)' },
    { rule: 'Record dashboard history alongside repo memory.', why: 'The demo should show how each run changes the project over time.', learnedIn: 'PR #2 (this run)' },
    { rule: 'Give reusable Kepler guidance a skill file with clear frontmatter.', why: 'Kepler can discover and apply the workflow consistently.', learnedIn: 'PR #2 (this run)' }
  ],
  runs: [
    { name: 'Run 1', corrections: 10, learnedRules: 3 },
    { name: 'Run 2', corrections: 6, learnedRules: 6 },
    { name: 'Run 3', corrections: 2, learnedRules: 9 },
    { name: 'Run 4', corrections: 0, learnedRules: 11 }
  ]
};

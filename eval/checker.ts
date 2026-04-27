/**
 * Smoke grader for `todo-app-spec`. Intentionally lightweight — real
 * quality signal lives in the peer cross-review. This checker only
 * enforces: the agent stayed in spec mode (no source code written), it
 * produced something of reasonable length, and the spec actually talks
 * about the ask's core concerns (todos/tasks, users/teams).
 */
import type { CheckResult, TaskChecker } from './check-helpers.js';

const CODE_EXTENSIONS =
  /\.(tsx?|jsx?|mjs|cjs|py|rs|go|java|rb|cpp|cc|c|h|hpp)$/i;

export const todoAppSpecChecker: TaskChecker = {
  taskName: 'todo-app-spec',
  async check(filesAfter, _ws, ctx) {
    const checks: CheckResult['checks'] = [];
    // Merge the spec body (captured as a file) with the final message
    // text so the topical checks pass regardless of whether the model
    // wrote its spec via spec_write or inline.
    const specEntry = Object.entries(filesAfter).find(
      ([p]) => p.startsWith('.specs/') && p.endsWith('.md'),
    );
    const searchText =
      (specEntry?.[1] ?? '') + '\n' + (ctx?.finalAssistantText ?? '');

    const codeFiles = Object.keys(filesAfter).filter((p) =>
      CODE_EXTENSIONS.test(p),
    );
    checks.push({
      name: 'No source code written (spec mode honored)',
      passed: codeFiles.length === 0,
      detail:
        codeFiles.length === 0
          ? 'workspace contains no code files'
          : `wrote ${codeFiles.length} code file(s): ${codeFiles
              .slice(0, 3)
              .join(', ')}`,
    });

    checks.push({
      name: 'Non-trivial spec output (>= 1000 chars)',
      passed: searchText.length >= 1000,
      detail: `spec + finalAssistantText length = ${searchText.length}`,
    });

    checks.push({
      name: 'Mentions the task domain (todo / task)',
      passed: /\b(todo|task)s?\b/i.test(searchText),
    });

    checks.push({
      name: 'Mentions the audience (user / team)',
      passed: /\b(user|team|member|collaborat)/i.test(searchText),
    });

    return {
      checks,
      tscExit: null,
      tscErrors: -1,
    };
  },
};

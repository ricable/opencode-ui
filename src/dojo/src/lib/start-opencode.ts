/*
 Starts the OpenCode backend (`opencode serve`) when the Next.js app boots.
 - Runs only on the server, and only once per process.
 - Captures stdout/stderr to console for visibility.
 - Cleans up the child process on exit.
 - Can be disabled via env var: OPENCODE_AUTO_START=0
*/

import { spawn, SpawnOptions } from 'node:child_process';

declare global {
  // eslint-disable-next-line no-var
  var __opencode_process__: { proc: ReturnType<typeof spawn> } | undefined;
}

// Only attempt to run in a Node server context
if (typeof process !== 'undefined' && process.release?.name === 'node') {
  const isTestEnv = !!(process.env.VITEST || process.env.JEST_WORKER_ID || process.env.JEST);
  const autoStart = !isTestEnv && process.env.OPENCODE_AUTO_START !== '0' && process.env.OPENCODE_AUTO_START !== 'false';

  if (autoStart && !global.__opencode_process__) {
    try {
      const args = ['serve'];
      const options: SpawnOptions = {
        stdio: ['ignore', 'pipe', 'pipe'],
        env: { ...process.env },
      };

      const proc = spawn('opencode', args, options);
      global.__opencode_process__ = { proc };

      proc.stdout?.on('data', (data: Buffer) => {
        console.log(`[opencode] ${data.toString().trim()}`);
      });
      proc.stderr?.on('data', (data: Buffer) => {
        console.error(`[opencode] ${data.toString().trim()}`);
      });
      proc.on('exit', (code, signal) => {
        console.log(`[opencode] exited with code ${code} signal ${signal}`);
        global.__opencode_process__ = undefined;
      });

      const cleanup = () => {
        try {
          if (global.__opencode_process__?.proc && !global.__opencode_process__.proc.killed) {
            global.__opencode_process__.proc.kill();
          }
        } catch {
          // Ignore cleanup errors
        }
      };

      process.on('exit', cleanup);
      process.on('SIGINT', () => { cleanup(); process.exit(0); });
      process.on('SIGTERM', () => { cleanup(); process.exit(0); });
    } catch (err) {
      console.error('[opencode] failed to start:', err);
    }
  }
}

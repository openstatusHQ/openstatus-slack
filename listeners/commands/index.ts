import type { App } from '@slack/bolt';
import { sampleCommandCallback } from './sample-command.ts';

const registerCommands = (app: App) => {
  app.command('/status-report', sampleCommandCallback);
};

export { registerCommands };

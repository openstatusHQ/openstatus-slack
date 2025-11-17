import { App, LogLevel } from '@slack/bolt';
import { registerListeners } from './listeners/index.ts';
import { load } from "@std/dotenv";

const env = await load({
  // optional: also export to the process environment (so Deno.env can read it)
  export: true,
});

/** Initialization */
const app = new App({
  token: env.SLACK_BOT_TOKEN,
  socketMode: true,
  appToken: env.SLACK_APP_TOKEN,
  logLevel: LogLevel.DEBUG,
});

/** Register Listeners */
registerListeners(app);


try {
  await app.start(env.PORT || 3000);
  app.logger.info('⚡️ Bolt app is running! ⚡️');
} catch (error) {
  app.logger.error('Unable to start App', error);
}

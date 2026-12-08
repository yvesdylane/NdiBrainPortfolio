import { join } from 'node:path';
import type { NestExpressApplication } from '@nestjs/platform-express';

/** Settings shared by the running server and the end-to-end tests. */
export function configureApp(app: NestExpressApplication): NestExpressApplication {
  app.useStaticAssets(join(process.cwd(), 'public'), { maxAge: '7d', index: false });
  app.disable('x-powered-by');
  return app;
}

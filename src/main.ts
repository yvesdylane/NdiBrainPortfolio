import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { configureApp } from './app.configure.js';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });
  configureApp(app);
  const port = process.env.PORT ?? 3000;
  // HOST=127.0.0.1 in production keeps the app reachable only through the proxy.
  if (process.env.HOST) await app.listen(port, process.env.HOST);
  else await app.listen(port);
}
await bootstrap();

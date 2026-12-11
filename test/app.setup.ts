import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { InMemoryMailTransport, MailTransport } from '@nestjs/mail';
import { Test } from '@nestjs/testing';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.configure.js';

/**
 * Boots the whole app, as `main.ts` does, for end-to-end tests. Mail goes to an
 * in-memory mailbox and enquiries to a temporary file, never anywhere real.
 */
export async function bootApp(mailbox = new InMemoryMailTransport()): Promise<NestExpressApplication> {
  process.env.ENQUIRIES_FILE = join(mkdtempSync(join(tmpdir(), 'enquiries-')), 'enquiries.jsonl');
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).overrideProvider(MailTransport).useValue(mailbox).compile();
  const app = configureApp(moduleRef.createNestApplication<NestExpressApplication>({ logger: false }));
  await app.init();
  return app;
}

import { Controller, Get, Header, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { pickLang, type Lang } from '../site/i18n.js';
import { renderHome } from './home.view.js';
import { renderWork } from './work.view.js';

/** The language for this request: the visitor's choice, else their browser's. */
export function langOf(req: Request): Lang {
  return pickLang(req.headers.cookie, req.headers['accept-language']);
}

const HTML = 'text/html; charset=utf-8';

@Controller()
export class PagesController {
  @Get()
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  home(@Req() req: Request): string {
    return renderHome(langOf(req));
  }

  @Get('work')
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  work(@Req() req: Request, @Query('category') category?: string): string {
    return renderWork(langOf(req), category);
  }
}

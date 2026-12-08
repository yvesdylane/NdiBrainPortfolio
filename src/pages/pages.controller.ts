import { Controller, Get, Header, NotFoundException, Param, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { pickLang, type Lang } from '../site/i18n.js';
import { renderHome } from './home.view.js';
import { renderWork } from './work.view.js';
import { renderProject } from './project.view.js';
import { renderPhotography } from './photography.view.js';
import { renderEvent } from './event.view.js';
import { renderEcosystem } from './ecosystem.view.js';
import { renderAbout } from './about.view.js';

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

  @Get('work/:slug')
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  project(@Req() req: Request, @Param('slug') slug: string): string {
    const page = renderProject(langOf(req), slug);
    if (!page) throw new NotFoundException();
    return page;
  }

  @Get('photography')
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  photography(@Req() req: Request): string {
    return renderPhotography(langOf(req));
  }

  @Get('photography/:slug')
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  event(@Req() req: Request, @Param('slug') slug: string, @Query('moment') moment?: string): string {
    const page = renderEvent(langOf(req), slug, moment);
    if (!page) throw new NotFoundException();
    return page;
  }

  @Get('ecosystem')
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  ecosystem(@Req() req: Request): string {
    return renderEcosystem(langOf(req));
  }

  @Get('about')
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  about(@Req() req: Request): string {
    return renderAbout(langOf(req));
  }
}

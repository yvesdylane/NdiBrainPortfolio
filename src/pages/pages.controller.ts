import { Body, Controller, Get, Header, Logger, NotFoundException, Param, Post, Query, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { pickLang, type Lang } from '../site/i18n.js';
import { renderHome } from './home.view.js';
import { renderWork } from './work.view.js';
import { renderProject } from './project.view.js';
import { renderPhotography } from './photography.view.js';
import { renderEvent } from './event.view.js';
import { renderEcosystem } from './ecosystem.view.js';
import { renderAbout } from './about.view.js';
import { renderHire } from './hire.view.js';
import { validateEnquiry, type EnquiryInput } from './enquiry.js';

/** The language for this request: the visitor's choice, else their browser's. */
export function langOf(req: Request): Lang {
  return pickLang(req.headers.cookie, req.headers['accept-language'], req.query?.lang);
}

const HTML = 'text/html; charset=utf-8';

@Controller()
export class PagesController {
  private readonly logger = new Logger('Enquiries');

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

  @Get('work-with-me')
  @Header('Content-Type', HTML)
  @Header('Vary', 'Accept-Language, Cookie')
  hire(@Req() req: Request, @Query('sent') sent?: string): string {
    return renderHire(langOf(req), { sent: sent === '1' });
  }

  /**
   * The enquiry form. A valid enquiry is logged (email delivery comes once an
   * address is configured) and the visitor is redirected to the thank-you
   * state, so reloading never sends it twice. An invalid one re-shows the
   * form with the visitor's input and the errors.
   */
  @Post('work-with-me')
  enquire(@Req() req: Request, @Res() res: Response, @Body() body: EnquiryInput): void {
    const result = validateEnquiry(body ?? {});
    if (!result.ok) {
      res.status(400).type('html').send(renderHire(langOf(req), { values: result.values, errors: result.errors }));
      return;
    }
    if (!result.bot) {
      const e = result.enquiry;
      this.logger.log(`New enquiry from ${e.name} <${e.email}>${e.organisation ? ` (${e.organisation})` : ''} — ${e.service || 'no service'}, ${e.timeline || 'no timeline'}: ${e.message}`);
    }
    res.redirect(303, '/work-with-me?sent=1#enquiry');
  }
}

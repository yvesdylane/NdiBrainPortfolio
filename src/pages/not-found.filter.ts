import { ArgumentsHost, Catch, NotFoundException, type ExceptionFilter } from '@nestjs/common';
import type { Request, Response } from 'express';
import { langOf } from './pages.controller.js';
import { renderNotFound } from './not-found.view.js';

/** Unknown addresses get the site's own 404 page, in the visitor's language. */
@Catch(NotFoundException)
export class NotFoundFilter implements ExceptionFilter {
  catch(_exception: NotFoundException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();
    res.status(404).type('html').send(renderNotFound(langOf(req)));
  }
}

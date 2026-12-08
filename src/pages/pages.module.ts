import { Module } from '@nestjs/common';
import { PagesController } from './pages.controller.js';
import { SeoController } from './seo.controller.js';

@Module({ controllers: [PagesController, SeoController] })
export class PagesModule {}

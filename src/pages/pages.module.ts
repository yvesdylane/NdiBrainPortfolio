import { Module } from '@nestjs/common';
import { EnquiriesService } from './enquiries.service.js';
import { PagesController } from './pages.controller.js';
import { SeoController } from './seo.controller.js';

@Module({ controllers: [PagesController, SeoController], providers: [EnquiriesService] })
export class PagesModule {}

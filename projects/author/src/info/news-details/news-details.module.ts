import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { PageContentTemplateModule } from '../../core/content/page-content-template.module';
import { SvgModule } from '../../svg/svg.module';
import { NewsService } from '../../api-service/api-service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, DisappearingMessageComponentModule, PreventDoubleSubmitModule } from 'homework-shared';
import { NewsDetailsRoutingModule } from './news-details-routing.module';
import { RootComponent } from './root/root.component';
import { NewsDetailsComponent } from './news-details/news-details.component';
import { NewsModule } from '../news/news.module';
import { RouterModule } from '@angular/router';
import { CommentsComponent } from './comments/comments.component';
import { CommentComponent } from './comment/comment.component';
import { RelatedNewsService } from './services/related-news-service';
import { OtherNewsComponent } from './other-news/other-news.component';

@NgModule( {
	imports : [
		CommonModule,
		NewsDetailsRoutingModule,
		PageContentTemplateModule,
		ReactiveFormsModule,
		SvgModule,
		FormsModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		NewsModule,
		RouterModule,
		FormsModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		DisappearingMessageComponentModule
	],
	declarations : [
		RootComponent,
		NewsDetailsComponent,
		CommentsComponent,
		CommentComponent,
		OtherNewsComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		NewsService,
		RelatedNewsService
	]
} )
export class NewsDetailsModule { }
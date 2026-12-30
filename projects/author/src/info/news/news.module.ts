import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { NewsRoutingModule } from './news-routing.module';
import { RootComponent } from './root/root.component';
import { PageContentTemplateModule } from '../../core/content/page-content-template.module';
import { SvgModule } from '../../svg/svg.module';
import { NewsComponent } from './news/news.component';
import { NewsListComponent } from './news-list/news-list.component';
import { SearchComponent } from './search/search.component';
import { NewsService } from '../../api-service/api-service';
import { FormsModule } from '@angular/forms';
import { ButtonModule, PreventDoubleSubmitModule } from 'homework-shared';
import { SanitizeModule } from 'homework-shared';
import { RouterModule } from '@angular/router';

@NgModule( {
	imports : [
		CommonModule,
		NewsRoutingModule,
		PageContentTemplateModule,
		SvgModule,
		FormsModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		SanitizeModule,
		RouterModule
	],
	declarations : [
		RootComponent,
		NewsComponent,
		NewsListComponent,
		SearchComponent,
		RootComponent
	],
	exports : [
		NewsComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		NewsService
	]
} )
export class NewsModule { }
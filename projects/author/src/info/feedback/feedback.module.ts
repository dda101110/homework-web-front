import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { PageContentTemplateModule } from '../../core/content/page-content-template.module';
import { SvgModule } from '../../svg/svg.module';
import { FormsModule } from '@angular/forms';
import { ButtonModule, PreventDoubleSubmitModule, RatingComponentModule, SanitizeModule } from 'homework-shared';
import { RouterModule } from '@angular/router';
import { FeedbackRoutingModule } from './feedback-routing.module';
import { RootComponent } from './root/root.component';
import { FeedbackService } from '../../api-service/api-service';
import { RatingComponent } from './rating/rating.component';
import { FeedbackListComponent } from './feedback-list/feedback-list.component';

@NgModule( {
	imports : [
		CommonModule,
		FeedbackRoutingModule,
		PageContentTemplateModule,
		SvgModule,
		FormsModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		SanitizeModule,
		RouterModule,
		RatingComponentModule
	],
	declarations : [
		RootComponent,
		RatingComponent,
		FeedbackListComponent
	],
	exports : [
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FeedbackService
	]
} )
export class FeedbackModule { }
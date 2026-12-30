import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FaqService } from '../../api-service/api-service';
import { CollapserModule, DisappearingMessageComponentModule, PopupModule, PreventDoubleSubmitModule } from 'homework-shared';
import { ButtonModule, DropdownModule } from 'homework-shared';
import { FiltersModule } from 'homework-shared';
import { FilterVisibilityService } from 'homework-shared';
import { TabsModule } from 'homework-shared';
import { PageContentTemplateModule } from '../../core/content/page-content-template.module';
import { SvgModule } from '../../svg/svg.module';
import { FaqRoutingModule } from './faq-routing.module';
import { FaqPage } from './root-container/root-container.component';
import { HandbookModule } from '../handbook/handbook.module';
import { QuestionsComponent } from './questions/questions.component';
import { YourQuestionsComponent } from './your-questions/your-questions.component';
import { AskFormPopupComponent } from './ask-form-popup/ask-form-popup.component';
import { AskFormComponent } from './ask-form/ask-form.component';
import { FaqCacheService } from './services/faq-cache-service';

@NgModule( {
	imports : [
		CommonModule,
		FaqRoutingModule,
		TabsModule,
		PageContentTemplateModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		SvgModule,
		ReactiveFormsModule,
		DropdownModule,
		CollapserModule,
		RouterModule,
		FiltersModule,
		HandbookModule,
		PopupModule,
		FormsModule,
		DisappearingMessageComponentModule
	],
	declarations : [
		FaqPage,
		QuestionsComponent,
		YourQuestionsComponent,
		AskFormPopupComponent,
		AskFormComponent
	],
	exports : [
		AskFormComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FaqService,
		FaqCacheService,
		FilterVisibilityService
	]
} )
export class FaqModule { }

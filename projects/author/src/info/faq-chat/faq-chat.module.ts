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
import { ChatComponent } from './chat/chat.component';
import { FaqChatRoutingModule } from './faq-chat-routing.module';
import { FaqChatPage } from './root-container/root-container.component';

@NgModule( {
	imports : [
		CommonModule,
		FaqChatRoutingModule,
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
		PopupModule,
		FormsModule,
		DisappearingMessageComponentModule
	],
	declarations : [
		FaqChatPage,
		ChatComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		FaqService,
		FilterVisibilityService
	]
} )
export class FaqChatModule { }

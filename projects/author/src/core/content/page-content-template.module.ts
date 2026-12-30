import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { PageTemplateComponent } from './page-template/page-template.component';
import { DesktopNotifierModule } from '../../../../homework-shared/src/lib/core/desktop-notifier/desktop-notifier.component';
import { TelegramBotInvitationModule } from '../../components/telegram-bot-invitation/telegram-bot-invitation.component';
import { TgBotInvitationService } from '../../components/telegram-bot-invitation/telegram-bot-invitation-service';

@NgModule( {
	declarations : [
		PageTemplateComponent
	],
	exports : [
		PageTemplateComponent
	],
	imports : [
		CommonModule,
		TelegramBotInvitationModule,
		DesktopNotifierModule
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		TgBotInvitationService
	]
} )

export class PageContentTemplateModule { }

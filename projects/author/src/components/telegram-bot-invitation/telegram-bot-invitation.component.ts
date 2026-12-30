import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { AfterViewInit, Component, LOCALE_ID, NgModule } from '@angular/core';
import { ButtonModule, PreventDoubleSubmitModule } from 'homework-shared';
import { FormsModule } from '@angular/forms';
import { TgBotInvitationService } from './telegram-bot-invitation-service';
import { SvgSharedModule } from '../../../../homework-shared/src/lib/svg/svg-shared.module';
import { TelegramBotInvitationModel } from '../../api-service/api-service';

@Component( {
	selector : 'telegram-bot-invitation',
	templateUrl : './telegram-bot-invitation.component.html',
	styleUrls : ['./telegram-bot-invitation.component.less'],
	standalone : false
} )
export class TelegramBotInvitationComponent implements AfterViewInit {
	isVisible : boolean = false;
	localStorageName : string = 'telegramBotInvitationClosedAt';
	model : TelegramBotInvitationModel;
	constructor(
		private tgBotInvitationService : TgBotInvitationService ) {
	}

	ngAfterViewInit() : void {
		this.initInline();
	}

	initInline() : void {
		const closedAt : Date = new Date( localStorage.getItem( this.localStorageName ) );
		const currentDate : Date = new Date();

		if( closedAt > new Date( currentDate.getTime() - 10000000 * 60 * 60 * 24 ) )
			return;

		this.isVisible = true;

		this.tgBotInvitationService.model.subscribe( x => {
			this.model = x;
		} );
	}

	close() : void {
		localStorage.setItem( this.localStorageName, new Date().toString() );
		this.isVisible = false;
	}
}
@NgModule( {
	imports : [
		CommonModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		FormsModule,
		SvgSharedModule
	],
	exports : [TelegramBotInvitationComponent],
	declarations : [TelegramBotInvitationComponent],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		TgBotInvitationService
	]
} )

export class TelegramBotInvitationModule {
}
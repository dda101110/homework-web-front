import { Component } from '@angular/core';
import { TgBotInvitationService } from '../../components/telegram-bot-invitation/telegram-bot-invitation-service';

@Component( {
	selector : 'app-tg-authentication',
	templateUrl : './tg-authentication.component.html',
	styleUrls : [
		'./tg-authentication.component.less'
	],
	standalone : false
} )
export class TgAuthenticationComponent {

	telegramLink : string = null;

	constructor( private tgBotInvitationService : TgBotInvitationService ) {}

	ngOnInit() : void {
		this.tgBotInvitationService.model.subscribe( x => {
			x.visible = false;
			this.telegramLink = x.url;
		} );
	}

	openTg() : void {
		window.open( this.telegramLink, '_blank' );
	}
}
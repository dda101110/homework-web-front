import { Component, OnInit } from '@angular/core';
import { AppCacheService } from '../services/app-cache-service';
import { DemoInlineMode, DemoInlineModel, TelegramBotInvitationModel } from '../../api-service/api-service';
import { Router } from '@angular/router';
import { GlobalEventService } from 'homework-shared';
import { animate, keyframes, state, style, transition, trigger } from '@angular/animations';
import { TgBotInvitationService } from '../../components/telegram-bot-invitation/telegram-bot-invitation-service';
import { combineLatest } from 'rxjs';

@Component( {
	selector : 'demo-mode-inline',
	templateUrl : './demo-mode-inline.component.html',
	styleUrls : ['./demo-mode-inline.component.less'],
	animations : [
		trigger( 'bounceDiv', [
			state( 'initial', style( {
				transform : 'scale(1)',
			} ) ),
			state( 'active', style( {
				transform : 'scale(1)',
			} ) ),
			transition( '* => active', [
				animate( '1s', keyframes( [
					style( { transform : 'scale(1,1) translateY(0)' } ),
					style( { transform : 'scale(1.1, 0.9) translateY(0)' } ),
					style( { transform : 'scale(0.9, 1.1) translateY(-100px)' } ),
					style( { transform : 'scale(1.05, 0.95) translateY(0)' } ),
					style( { transform : 'scale(1,1) translateY(-7px)' } ),
					style( { transform : 'scale(1,1) translateY(0)' } ),
				] ) )
			] )
		] )
	],
	standalone : false
} )
export class DemoModeInlineComponent implements OnInit {
	active : boolean = true;

	model : DemoInlineModel = null;
	DemoInlineMode = DemoInlineMode;
	isHidden : boolean = true;
	title : string;
	text : string;
	secondText : string;
	buttonText : string;
	routeUrl : string;
	fragment : string;
	telegramLink : string;

	bounceDivState = 'initial';

	constructor( private appCacheService : AppCacheService,
		private eventService : GlobalEventService,
		private route : Router,
		private tgBotInvitationService : TgBotInvitationService ) {
		this.eventService.subscribe( 'auction-bid-failed', () => {
			if( !this.active )
				return;

			this.isHidden = false;
			this.bounceDivState = 'active';

			setTimeout( () => {
				this.bounceDivState = 'initial';
			}, 1000 );
		} );
	}

	ngOnInit() : void {
		combineLatest( [
			this.tgBotInvitationService.model,
			this.appCacheService.demoInlineMode
		] ).subscribe( ( [ tg, demo ] : [TelegramBotInvitationModel, DemoInlineModel] ) => {
			this.telegramLink = tg?.url;

			switch( demo.mode ) {
				case DemoInlineMode.AcceptRules:
					this.title = 'Подтвердите условия';
					this.text = 'Вы не подтвердили наши условия, пройдите и подтвердите пожалуйста.';
					this.secondText = null;
					this.buttonText = 'Подтвердить';
					this.routeUrl = '/handbook';
					this.fragment = 'cooperation-terms';
					break;

				case DemoInlineMode.DeclinedAny:
					this.title = 'Документы отклонены';
					this.text = `Причина: ${demo.declineReason}`;
					this.secondText = 'Для того, чтобы начать работать, прикрепите документы об образовании.';
					this.buttonText = 'Прикрепить документы';
					this.routeUrl = '/profile';
					this.fragment = 'education';
					break;

				case DemoInlineMode.AcceptedWithoutDocuments:
					this.title = 'Прикрепите документы';
					this.text = 'Для того, чтобы начать работать, прикрепите документы об образовании.';
					this.secondText = null;
					this.buttonText = 'Прикрепить документы';

					this.routeUrl = demo.passedStepsOnboarding >= 4
						? '/profile'
						: '/onboarding/step2';

					this.fragment = demo.passedStepsOnboarding >= 4
						? 'education'
						: null;

					break;

				case DemoInlineMode.AcceptedWithoutTgAuth:
					this.title = 'Перейдите в телеграм';
					this.text = 'Для того, чтобы начать работать, перейдите в телеграм.';
					this.secondText = null;
					this.buttonText = 'Перейти';
					this.routeUrl = this.telegramLink;
					break;

				case DemoInlineMode.DocumentsNotVerifiedYet:
					this.title = 'Документы на рассмотрении';
					this.text = 'Ожидайте подтверждение квалификации, обычно это происходит в течение 1 дня.';
					this.secondText = null;
					this.buttonText = 'Документы в рассмотрении';
					this.routeUrl = '/profile';
					this.fragment = 'education';
					break;

				case DemoInlineMode.Default:
					this.title = 'Ваш доступ демонстрационный';
					this.text = 'Для того, чтобы начать работать, посмотрите обучающие видео и заполните анкету.';
					this.secondText = null;
					this.buttonText = 'Заполнить анкету';
					this.routeUrl = '/onboarding';
					break;

				default:
					this.active = false;
					break;
			}

			if( demo.mode != null )
				this.isHidden = false;
		} );
	}

	routeInline() : void {
		if( !this.routeUrl )
			return;

		if( this.routeUrl.startsWith( 'http' ) ) {
			window.open( this.routeUrl, '_blank', 'noopener,noreferrer' );
			return;
		}

		this.route.navigate( [this.routeUrl], { fragment : this.fragment } );
	}

	closeInline() : void {
		this.isHidden = true;
	}
}

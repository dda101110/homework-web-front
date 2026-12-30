import { Component, OnInit } from '@angular/core';
import { IconType } from '../models/icon-type.enum';
import { OnBoardingService } from '../service/onboarding.service';
import { TgBotInvitationService } from '../../components/telegram-bot-invitation/telegram-bot-invitation-service';

@Component( {
	selector : 'app-steps',
	templateUrl : './steps.component.html',
	styleUrls : ['./steps.component.less'],
	standalone : false
} )
export class StepsComponent implements OnInit {
	IconType = IconType;
	doneStep = 0;
	showTg : boolean;

	constructor( private onvoardingService : OnBoardingService,
		private tgBotInvitationService : TgBotInvitationService
	) {

	}

	ngOnInit() : void {
		this.onvoardingService.subjectDoneStepNumber.subscribe( x => {
			this.doneStep = x;
		} );

		this.tgBotInvitationService.model.subscribe( x => {
			this.showTg = x.visible;
		} );
	}
}

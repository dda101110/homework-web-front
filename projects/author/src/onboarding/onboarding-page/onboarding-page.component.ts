import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { OnBoardingService } from '../service/onboarding.service';
import { GlobalEventService, PreventDoubleSubmitEvent } from 'homework-shared';
import { AuctionSettingsComponent } from '../auction-settings/auction-settings.component';
import { Subscriber } from 'homework-shared';
import { TgBotInvitationService } from '../../components/telegram-bot-invitation/telegram-bot-invitation-service';

@Component( {
	selector : 'app-onboarding-page',
	templateUrl : './onboarding-page.component.html',
	styleUrls : ['./onboarding-page.component.less'],
	standalone : false
} )
export class OnboardingPageComponent implements AfterViewInit {

	@ViewChild( 'onboardingAuctionSettings' ) onboardingAuctionSettings : AuctionSettingsComponent;

	stepNumber : number = -1;
	stepDoneNumber : number = 0;
	errorMessage : string;
	auctionSavedSubscription : Subscriber;
	showTg : boolean;

	constructor( private route : ActivatedRoute,
		private router : Router,
		private onboardingService : OnBoardingService,
		private eventService : GlobalEventService,
		private tgBotInvitationService : TgBotInvitationService ) {

		router.events.subscribe( event => {
			if( event instanceof NavigationEnd ) {
				if( event.url.includes( 'onboarding' ) )
				{
					const step : string = this.route.snapshot.paramMap.get( 'code' );
					if( step != null && step.includes( 'step' ) )
					{
						this.navigateStep( step );
					}
					
				}
			}
		} );

		onboardingService.subjectStepNumber.subscribe( x => {
			this.stepNumber = x;
		} );

		onboardingService.subjectDoneStepNumber.subscribe( x => {
			this.stepDoneNumber = x;
		} );

		tgBotInvitationService.model.subscribe( x => {
			this.showTg = x.visible;
		} );

		this.auctionSavedSubscription = this.eventService.subscribe( 'auction-saved-succesfull', () => {
			this.onboardingService.passedStep( 3 );
			this.router.navigate( ['/onboarding/step4'] );
		} );
	}

	ngAfterViewInit() : void {
		this.navigateStep( this.route.snapshot.paramMap.get( 'code' ) );
	}

	navigateStep( step : string ) : void {
		switch( step ) {
			case'step1':
			{
				this.onboardingService.changeStep( 1 );
				break;
			}
			case'step2':
			{
				this.onboardingService.changeStep( 2 );
				break;
			}
			case'step3':
			{
				this.onboardingService.changeStep( 3 );
				break;
			}
			case'step4':
			{
				this.onboardingService.changeStep( 4 );
				break;
			}
			case'step5':
			{
				this.onboardingService.changeStep( 5 );
				break;
			}
			default:
			{
				this.router.navigate( ['/onboarding/step1'] );
				break;
			}
		}
	}

	forward( $event : PreventDoubleSubmitEvent ) : void {
		switch( this.stepNumber ) {
			case 3:
				this.eventService.trigger( 'save-auction-settings' );
				break;
			default:
				this.onboardingService.passedStep( this.stepNumber );
				this.onboardingService.updateDemoInline();
				this.router.navigate( [`/onboarding/step${++this.stepNumber}`] );
				break;
		}

		$event.enableSubmit();
	}

	back() : void {
		if( this.stepNumber == 1 )
			return;

		this.router.navigate( [`/onboarding/step${--this.stepNumber}`] );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.auctionSavedSubscription );
	}
}

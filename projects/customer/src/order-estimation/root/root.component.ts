import { Component, Input, OnDestroy } from '@angular/core';
import { GlobalEventService, Subscriber } from 'homework-shared';

@Component( {
	selector : 'root',
	templateUrl : './root.html',
	styleUrls : ['./root.component.less'],
	standalone : false
} )
export class OrderEstimationComponent implements OnDestroy {
	currentStep = 1;
	@Input() displayPopup : boolean = true;
	@Input() orderRingUpId : number;
	@Input() willRecommend : boolean = true;
	@Input() hasMark : boolean = true;
	firstOrder : boolean = false;
	estimateOnlyQulityAndfeedback : boolean = false;
	changeStepSubscription : Subscriber;
	setRecommendationSubscription : Subscriber;
	noMarkSubscription : Subscriber;
	estimatePopupClose : Subscriber;

	constructor( private eventService : GlobalEventService ) {
		this.changeStepSubscription = this.eventService.subscribe( 'change-step', () => {
			this.currentStep = this.currentStep + 1;

			if( this.estimateOnlyQulityAndfeedback ) {
				if( this.currentStep < 6 )
					this.currentStep = 6;
				return;
			}

			if( !this.firstOrder ) {
				if( this.currentStep == 2 ) {
					this.currentStep = 4;
				}

				if( this.currentStep == 5 ) {
					this.currentStep = 6;
				}
			}

			if( !this.hasMark && this.currentStep == 6 )
				this.currentStep = 7;
		} );

		this.setRecommendationSubscription = this.eventService.subscribe( 'set-recommendation', value => {
			this.willRecommend = value as unknown as boolean;
		} );

		this.noMarkSubscription = this.eventService.subscribe( 'no-mark', () => {
			this.hasMark = false;
		} );

		this.estimatePopupClose = this.eventService.subscribe( 'estimate-popup-close', () => {
			this.displayPopup = false;
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.changeStepSubscription );
		this.eventService.unsubscribe( this.setRecommendationSubscription );
		this.eventService.unsubscribe( this.noMarkSubscription );
		this.eventService.unsubscribe( this.estimatePopupClose );
	}
}

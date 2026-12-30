import { Component, ComponentRef, ElementRef, Input, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { BonusModel, BonusesService } from '../../../api-service/api-service';
import { GlobalEventService, Subscriber } from 'homework-shared';
import { WorkTypesPopupComponent } from '../work-types-popup/work-types-popup.component';
import Flickity from 'flickity';
import { ReplaySubject } from 'rxjs';

@Component( {
	selector : 'bonuses-popup',
	templateUrl : './bonuses-popup.html',
	styleUrls : ['./bonuses-popup.component.less'],
	standalone : false
} )
export class BonusesPopupComponent implements OnInit, OnDestroy {
	@Input() displayPopup : boolean = false;
	@Input() orderId : number | null = null;
	@Input() elementId : string;

	headerTitle : string = 'Ваши бонусы';
	bonusesModel : BonusModel[];
	bonusesSum : number = 0;
	bonusesCountText : string;
	showAccept : boolean = false;
	flickity : Flickity;
	bonusSubscription : Subscriber;
	loadedSubject = new ReplaySubject<boolean>( 1 );

	@ViewChild( 'subject' ) subjectInput : ElementRef;
	@ViewChild( 'workTypePopupContainer', { read : ViewContainerRef } ) container;

	constructor(
		private apiService : BonusesService,
		private eventService : GlobalEventService ) {
	}

	ngOnInit() : void {
		this.apiService.getBonuses( this.orderId ).subscribe( x => 
		{
			this.bonusesModel = x;
			this.bonusesSum = this.bonusesModel.map( x => x.amount ).reduce( ( a, b ) => ( a + b ) );
			this.bonusesCountText = this.getBonusesCountText();
			this.loadedSubject.next( true );
		} );

		this.bonusSubscription = this.eventService.subscribe( 'showWorkTypesPopupForBonusPopup', model => {
			this.showWorkTypesPopup( model as BonusModel );
		} );
	}

	showWorkTypesPopup( model : BonusModel ) : void {
		this.container.clear();

		const componentRef : ComponentRef<WorkTypesPopupComponent> = this.container.createComponent( WorkTypesPopupComponent );
		componentRef.instance.displayPopup = true;
		componentRef.instance.model = model;
	}

	getBonusesCountText() : string {
		const bonusesCount : number = this.bonusesModel.length;

		const lastDigit : number = bonusesCount % 10;
		const lastTwoDigits : number = bonusesCount % 100;

		if( lastTwoDigits >= 11 && lastTwoDigits <= 19 ) {
			return `${bonusesCount} бонусных купонов`;
		} else if( lastDigit === 1 ) {
			return `${bonusesCount} бонусный купон`;
		} else if( lastDigit >= 2 && lastDigit <= 4 ) {
			return `${bonusesCount} бонусных купона`;
		} else {
			return `${bonusesCount} бонусных купонов`;
		}
	}

	visibleChange( $event : boolean ) : void {
		if( $event != true )
		{
			return;
		}

		this.loadedSubject.subscribe( () =>
		{
			if( !this.flickity ) {
				setTimeout( () => {
					this.flickity = new Flickity( `#${this.elementId}`, {
						cellAlign : 'left',
						contain : true,
						wrapAround : true,
						imagesLoaded : true
					} );
				}, 0 );
			}
		} );
	}

	ngOnDestroy() : void {
		this.flickity.destroy();
		this.eventService.unsubscribe( this.bonusSubscription );	
	}
}

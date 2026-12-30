import { Component, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { BannerModel, BonusModel,  OffersService } from '../../api-service/api-service';
import { ReplaySubject, combineLatest } from 'rxjs';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { FilterVisibilityService, GlobalEventService, Subscriber } from 'homework-shared';
import Flickity from 'flickity';
import { WorkTypesPopupComponent } from '../../app/bonuses/work-types-popup/work-types-popup.component';

@Component( {
	selector : 'app-bonuses',
	templateUrl : './bonuses.component.html',
	styleUrls : ['./bonuses.component.less'],
	standalone : false
} )
export class BonusesComponent {
	slides : ComponentData[] = [];
	loadedSubject = new ReplaySubject<boolean>( 1 );
	visibleSubject = new ReplaySubject<boolean>( 1 );
	slider : Flickity;
	@ViewChild( 'workTypePopupContainer', { read : ViewContainerRef } ) container;
	showWorkTypesSubscription : Subscriber;
	constructor(
		private offersService : OffersService,
		private filter : FilterVisibilityService,
		private eventService : GlobalEventService ) {

		this.filter.subscribeForHashChanges( tabId => {
			if( tabId == 'bonuses' || !tabId ) {
				this.visibleSubject.next( true );
			}
		} );

		this.offersService.getBonusesAndBanners().subscribe( x => {
			for( const banner of x.banners ) {
				this.slides.push( new ComponentData( BannerModel, banner ) );
			}

			for( const bonus of x.bonuses ) {
				this.slides.push( new ComponentData( BonusModel, bonus ) );
			}
			
			this.loadedSubject.next( true );
		} );
	}

	ngOnInit() : void {
		this.showWorkTypesSubscription = this.eventService.subscribe( 'showWorkTypesPopupForOffers', model => {
			this.showWorkTypesPopup( model as BonusModel );
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.showWorkTypesSubscription );
	}

	showWorkTypesPopup( model : BonusModel ) : void {
		this.container.clear();

		const componentRef : ComponentRef<WorkTypesPopupComponent> = this.container.createComponent( WorkTypesPopupComponent );
		componentRef.instance.secondPopup = false;
		componentRef.instance.appendTo = 'offers-work-type-popup-container';
		componentRef.instance.displayPopup = true;
		componentRef.instance.model = model;
	}
	
	ngAfterViewInit() : void {
		combineLatest( [ this.loadedSubject, this.visibleSubject ] ).subscribe( () => {
			if( this.slides.length < 2 )
				return;

			if( !this.slider ) {
				setTimeout( () => {
					this.slider = new Flickity( '#bonus-slider', {
						cellAlign : 'left',
						contain : true,
						wrapAround : true,
						imagesLoaded : true
					} );
				}, 0 );
			}
		} );
	}

	isBanner( c : ComponentData ) : boolean {
		return c.ComponentType == BannerModel;
	}

	isBonus( c : ComponentData ) : boolean {
		return c.ComponentType == BonusModel;
	}
}

import { Component, ComponentRef, Input, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { HeaderModel } from '../../api-service/api-service';
import { GlobalEventService, Subscriber } from 'homework-shared';
import { AppCacheService } from '../services/app-cache-service';
import { BonusesPopupComponent } from '../bonuses/bonuses-popup/bonuses-popup.component';
import { FinancesPopupComponent } from '../bonuses/finances-popup/finances-popup.component';

@Component( {
	selector : 'header-comp',
	templateUrl : './header.html',
	styleUrls : ['./header.component.less'],
	standalone : false
} )

export class HeaderComponent implements OnInit, OnDestroy {
	menuVisible : boolean = true;
	sidebarShown : boolean;
	menuNavigationVisible : boolean = true;
	@Input() public firstNameLetter : string;
	@Input() public model : HeaderModel;
	isDesktop : boolean;
	newPhotoSubscription : Subscriber;
	setMenuVisibilitySubscription : Subscriber;
	setMenuNavigationSubscription : Subscriber;
	setIsDesktopSubscription : Subscriber;
	isIosMobileApp : boolean;

	@ViewChild( 'bonusesPopupContainer', { read : ViewContainerRef } ) bonusesPopupContainer;
	@ViewChild( 'financePopupContainer', { read : ViewContainerRef } ) financePopupContainer;

	constructor(
		private router : Router,
		private eventService : GlobalEventService,
		private appCache : AppCacheService ) {
		this.appCache.isIosMobileApp.subscribe( x => {
			this.isIosMobileApp = x;
		} );
	}

	ngOnInit() : void {
		this.newPhotoSubscription = this.eventService.subscribe( 'new-photo', photoId => {
			this.model.imgUrl = this.model.imageUrlTemplate.replace( '/0/', `/${ photoId }/` );
		} );

		this.setMenuVisibilitySubscription = this.eventService.subscribe( 'set-menu-visibility', menuVisible => {
			this.menuVisible = menuVisible as unknown as boolean;
		} );

		this.setMenuNavigationSubscription = this.eventService.subscribe( 'set-menu-navigation', value => {
			this.menuNavigationVisible = value as unknown as boolean;
		} );

		this.setIsDesktopSubscription = this.eventService.subscribe( 'set-is-desktop', value => {
			this.isDesktop = value as unknown as boolean;
		} );

		this.router.events.subscribe( ( event ) => {
			if( event instanceof NavigationEnd ) {
				this.sidebarShown = false;
				window.scrollTo( 0, 0 );
			}
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.newPhotoSubscription );
		this.eventService.unsubscribe( this.setMenuVisibilitySubscription );
		this.eventService.unsubscribe( this.setMenuNavigationSubscription );
		this.eventService.unsubscribe( this.setIsDesktopSubscription );
	}

	onMenuOpenerClick() : void {
		this.sidebarShown = !this.sidebarShown;
	}

	newOrder() : void {
		this.router.navigateByUrl( 'create' );
	}

	showBonusesPopup() : void {
		this.bonusesPopupContainer.clear();

		const componentRef : ComponentRef<BonusesPopupComponent> = this.bonusesPopupContainer.createComponent( BonusesPopupComponent );
		componentRef.instance.elementId = 'bonusesForHeader';
		componentRef.instance.displayPopup = true;
	}

	showFinancePopup() : void {
		this.financePopupContainer.clear();

		const componentRef : ComponentRef<FinancesPopupComponent> = this.financePopupContainer.createComponent( FinancesPopupComponent );
		componentRef.instance.displayPopup = true;
		componentRef.instance.amount = this.model.amount;
	}
}

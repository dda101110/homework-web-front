import { Component, OnDestroy, OnInit } from '@angular/core';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { SubMenuType } from '../models/sub-menu-type.enum';
import { AppCacheService } from '../services/app-cache-service';
import { GlobalEventService, Subscriber } from 'homework-shared';

@Component( {
	selector : 'nav-links',
	templateUrl : './nav-links.html',
	styleUrls : ['./nav-links.component.less'],
	standalone : false
} )

export class NavLinksComponent implements OnInit, OnDestroy {
	public subMenuTypeEnum = SubMenuType;

	setHideNotificationsSubscription : Subscriber;

	isDesktop : boolean;
	showSubMenu : boolean = false;

	notificationsCount : number = 0;
	auctionCount : number = 0;
	ordersCount : number = 0;

	constructor( private isDesktopService : IsDesktopService,
		private appCache : AppCacheService,
		private eventService : GlobalEventService ) {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );
		this.appCache.notificationsCountSubject.subscribe( x => 
		{
			this.notificationsCount = x.eventsCount; 
			this.auctionCount = x.auctionCount;
			this.ordersCount = x.messagesCount;
		} );
	}

	ngOnInit() : void {
		this.setHideNotificationsSubscription = this.eventService.subscribe( 'decrease-notifications-count', () => {
			this.notificationsCount--;
		} );
	}

	toggleInfo( val : boolean ) : void {
		if( !this.isDesktop )
			return;

		this.showSubMenu = val;
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.setHideNotificationsSubscription );
	}
}

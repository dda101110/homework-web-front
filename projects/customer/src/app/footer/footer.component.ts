import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FooterModel } from '../../api-service/api-service';
import { GlobalEventService, Subscriber } from 'homework-shared';
import { AppCacheService } from '../services/app-cache-service';


@Component( {
	selector : 'footer-comp',
	templateUrl : './footer.html',
	styleUrls : ['./footer.component.less'],
	standalone : false
} )

export class FooterComponent implements OnInit, OnDestroy {
	@Input() public model : FooterModel;	
	@Input() inverseColors : boolean;
	nowYear : string = new Date().getFullYear().toString();
	informationUrl : string;
	menuVisible : boolean = true;
	setMenuVisibilitySubscription : Subscriber;
	isMobileApp : boolean = false;
	isIosMobileApp : boolean = false;
	homeworkUrl : string;

	constructor(
		private appCache : AppCacheService,
		private eventService : GlobalEventService ) {
		this.appCache.homeworkUrl.subscribe( url => {
			this.informationUrl = url + '/about/information/';
		} );
		this.appCache.isMobileApp.subscribe( x => {
			this.isMobileApp = x;
		} );
		this.appCache.isIosMobileApp.subscribe( x => {
			this.isIosMobileApp = x;
		} );
		this.appCache.homeworkUrl.subscribe( x => {
			this.homeworkUrl = x;
		} );
	}

	ngOnInit() : void {
		this.setMenuVisibilitySubscription = this.eventService.subscribe( 'set-menu-visibility', menuVisible => {
			this.menuVisible = menuVisible as unknown as boolean;
		} );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.setMenuVisibilitySubscription );
	}
	
}

import { Component } from '@angular/core';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { OneSignal } from 'onesignal-ngx';
import { AppCacheService } from '../services/app-cache-service';
import { AuthorStatus } from '../../api-service/api-service';
import { VisitTrackingService } from '../services/visit-tracking.service';
import { TimeZoneService } from '../services/time-zone.service';

@Component( {
	selector : 'app-root',
	templateUrl : './root.html',
	styleUrls : ['./root.component.less'],
	standalone : false
} )

export class RootComponent {
	isDesktop : boolean = false;
	hideInline : boolean = false;	
	isRefused : boolean = false;
	constructor( private isDesktopService : IsDesktopService,
		private router : Router,
		private activatedRoute : ActivatedRoute,
		private oneSignal : OneSignal,
		private visitTracking : VisitTrackingService,
		private timeZoneService : TimeZoneService,
		private appCacheService : AppCacheService ) {
		this.isDesktopService.updateMinWidth( 1024 );
		const webPushAppid : string = localStorage.webPushAppId;
		const webPushSafariId : string = localStorage.webPushSafariId;

		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.appCacheService.status.subscribe( x => {
			this.isRefused = x == AuthorStatus.Refuse;
		} );

		this.router.events.subscribe( event => {
			if( event instanceof NavigationEnd ) {
				if( this.activatedRoute.firstChild.snapshot.data[ 'hideDemoInline' ] )
					this.hideInline = true;
				else
					this.hideInline = false;
			}
		} );

		this.oneSignal.init( {
			appId : webPushAppid,
			// eslint-disable-next-line camelcase
			safari_web_id : webPushSafariId,
			serviceWorkerParam : { scope : '/author/' },
			serviceWorkerPath : 'author/OneSignalSDKWorker.js',
			serviceWorkerUpdaterPath : 'author/OneSignalSDKWorker.js'
		} );

		this.visitTracking.initTracking();
		this.timeZoneService.update();
	}
}

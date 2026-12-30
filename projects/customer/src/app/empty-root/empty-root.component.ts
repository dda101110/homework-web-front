import { Component } from '@angular/core';
import { OneSignal } from 'onesignal-ngx';

@Component( {
	selector : 'empty-app-root',
	templateUrl : './empty-root.html',
	styleUrls : ['./empty-root.component.less'],
	standalone : false
} )

export class EmptyRootComponent {
	constructor( private oneSignal : OneSignal ) {
		const webPushAppid : string = localStorage.webPushAppId;
		const webPushSafariId : string = localStorage.webPushSafariId;

		this.oneSignal.init( {
			appId : webPushAppid,
			// eslint-disable-next-line camelcase
			safari_web_id : webPushSafariId,
			serviceWorkerParam : { scope : '/customer/' },
			serviceWorkerPath : 'customer/OneSignalSDKWorker.js',
			serviceWorkerUpdaterPath : 'customer/OneSignalSDKWorker.js'
		} );
	}
}

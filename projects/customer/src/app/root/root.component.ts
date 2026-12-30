import { Component, OnInit, inject } from '@angular/core';
import { OneSignal } from 'onesignal-ngx';
import { BonusGiftInlineModel, FooterModel, HeaderModel, RootService, PopupIconViewModel } from '../../api-service/api-service';
import { AppCacheService } from '../services/app-cache-service';
import { YMService } from '@mrr_97/yandex-metrika';
import { IsDesktopService } from 'projects/homework-shared/src/lib/core/services/is-desktop-service';
import { ActivatedRoute } from '@angular/router';

@Component( {
	selector : 'app-root',
	templateUrl : './root.html',
	styleUrls : ['./root.component.less'],
	standalone : false
} )

export class RootComponent implements OnInit {
	headerModel : HeaderModel = new HeaderModel();
	footerModel : FooterModel = new FooterModel();
	inlineModel : BonusGiftInlineModel;
	popupIconModel : PopupIconViewModel;
	firstNameLetter : string;
	isIosMobileApp : boolean;
	isDesktop : boolean;
	metrica = inject( YMService );

	constructor( private oneSignal : OneSignal,
		private rootService : RootService,
		private appCache : AppCacheService,
		private isDesktopService : IsDesktopService,
		private route : ActivatedRoute ) {
		const webPushAppid : string = localStorage.webPushAppId;
		const webPushSafariId : string = localStorage.webPushSafariId;
		
		this.appCache.isIosMobileApp.subscribe( x => {
			this.isIosMobileApp = x;
		} );

		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.oneSignal.init( {
			appId : webPushAppid,
			// eslint-disable-next-line camelcase
			safari_web_id : webPushSafariId,
			serviceWorkerParam : { scope : '/customer/' },
			serviceWorkerPath : 'customer/OneSignalSDKWorker.js',
			serviceWorkerUpdaterPath : 'customer/OneSignalSDKWorker.js'
		} );
	}
	ngOnInit() : void {
		const date : string = this.route.snapshot.queryParamMap.get( 'timeInline' );
		const customerHasBonusCouponAdCampaignId : string = this.route.snapshot.queryParamMap.get( 'customerHasBonusCouponAdCampaignId' );
		this.rootService.getRootModel( date, customerHasBonusCouponAdCampaignId ).subscribe( x => {
			this.headerModel = x.headerModel;
			this.footerModel = x.footerModel;
			this.inlineModel = x.inlineModel;
			this.popupIconModel = x.popupIconModel;
			const firstName : string = this.headerModel.firstName; 

			if( !this.headerModel.imgUrl && firstName && firstName.length > 0 ) {
				this.firstNameLetter = firstName[ 0 ].toUpperCase();
			}

			if( x.isClientWebMaster )
			{
				this.metrica.execute( 'reachGoal', 'clientwebmaster' );
			}

			this.appCache.setHomeworkUrl( x.homeworkUrl );
			this.appCache.setSignoutUrl( x.headerModel?.signOutUrl );
			this.appCache.setAmount( x.headerModel.amount );
		} );
	}
}

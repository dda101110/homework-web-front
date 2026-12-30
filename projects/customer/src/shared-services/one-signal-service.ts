import { Injectable } from '@angular/core';
import { OrderMessagesService, ApiResponseStatus } from '../api-service/api-service';
import { OneSignal } from 'onesignal-ngx';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class OneSignalService {
	private enabled : boolean = false;
	isEnabledSubject : BehaviorSubject<boolean> = new BehaviorSubject( false );

	constructor( private orderMessagesService : OrderMessagesService,
		private oneSignal : OneSignal ) {
		this.updateIsEnabled();
	}

	public subscribe() : void {
		this.oneSignal.isPushNotificationsEnabled( pushEnabled => {
			if( pushEnabled )
				return;

			this.oneSignal.getUserId( userId => {
				if( userId )
				{
					this.resubscribe( userId );
				}
				else
				{
					this.initSubscription();
				}
			} );
		} );
	}

	private initSubscription() : void {
		this.oneSignal.showNativePrompt();

		this.oneSignal.on( 'subscriptionChange', () => {
			this.oneSignal.getUserId( ( userId ) => {
				if( !userId )
					return;

				this.pushNotificationsSubscribe( userId );
			} );
		} );
	}

	private resubscribe( userId : string ) : void {
		this.oneSignal.setSubscription( true ).then( () => {
			this.pushNotificationsSubscribe( userId );
		} );
	}

	public unsubscribe() : void {
		this.oneSignal.setSubscription( false ).then( () => {
			this.updateIsEnabled();
		} );
	}

	private updateIsEnabled() : void {
		this.oneSignal.isPushNotificationsEnabled().then( x => {
			this.enabled = x;
			this.isEnabledSubject.next( this.enabled );
		} );
	}

	private pushNotificationsSubscribe( externalId : string ) : void {
		this.orderMessagesService.createWebPush( externalId ).subscribe( x => {
			if( x.status == ApiResponseStatus.Ok )
			{
				this.updateIsEnabled();
			}
			else
			{
				alert( 'Не удалось подписаться на push уведомления' );
			}
		} );
	}
}
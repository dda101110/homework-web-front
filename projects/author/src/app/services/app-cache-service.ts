import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { AuthorStatus, DemoInlineModel, LoginModel, NotificationModel } from '../../api-service/api-service';

@Injectable( {
	providedIn : 'root'
} )
export class AppCacheService {

	public hmwkWithReturnUrl = new ReplaySubject<string>( 1 );
	public signoutUrl = new ReplaySubject<string>( 1 );
	public demoInlineMode = new ReplaySubject<DemoInlineModel>();
	public homeworkUrl = new ReplaySubject<string>( 1 );
	public status = new ReplaySubject<AuthorStatus>();
	public notificationsLoading : boolean = false;
	public notificationsCountSubject = new ReplaySubject<NotificationModel>();
	public isForbiddenForOrder = new ReplaySubject<boolean>( 1 );

	setLoginModel( model : LoginModel ) : void {
		this.hmwkWithReturnUrl.next( model.hmwkWithReturnUrl );
		this.status.next( model.authorStatus );
	}

	setDemoInlineModel( model : DemoInlineModel ) : void {
		this.demoInlineMode.next( model );
	}

	setHomeworkUrl( value : string ) : void {
		this.homeworkUrl.next( value );
	}

	setSignoutUrl( value : string ) : void {
		this.signoutUrl.next( value );
	}

	setNotificationsCountSubject( value : NotificationModel ) : void {
		this.notificationsLoading = false;
		this.notificationsCountSubject.next( value );
	}
}
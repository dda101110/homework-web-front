import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';

@Injectable( {
	providedIn : 'root'
} )
export class AppCacheService {
	public homeworkUrl = new ReplaySubject<string>( 1 );
	public signOutUrl = new ReplaySubject<string>( 1 );
	public hmwkWithReturnUrl = new ReplaySubject<string>( 1 );
	public isMobileApp = new ReplaySubject<boolean>( 1 );
	public isIosMobileApp = new ReplaySubject<boolean>( 1 );
	public amount = new ReplaySubject<string>();

	setIsMobileApp( value : boolean ) : void {
		this.isMobileApp.next( value );
	}

	setHomeworkUrl( value : string ) : void {
		this.homeworkUrl.next( value );
	}

	setSignoutUrl( value : string ) : void {
		this.signOutUrl.next( value );
	}

	setHmwkWithReturnUrl( value : string ) : void {
		this.hmwkWithReturnUrl.next( value );
	}

	setIsIosMobileApp( value : boolean ) : void {
		this.isIosMobileApp.next( value );
	}

	setAmount( value : string ) : void {
		this.amount.next( value );
	}
}
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable( {
	providedIn : 'root'
} )
export class NavBarVisibilityService {
	private visibilitySource = new BehaviorSubject<boolean>( true );
	visibility$ = this.visibilitySource.asObservable();

	setVisibility( isVisible : boolean ) : void {
		this.visibilitySource.next( isVisible );
	}
}
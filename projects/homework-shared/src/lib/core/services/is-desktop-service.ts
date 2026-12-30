import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable( {
	providedIn : 'root'
} )
export class IsDesktopService {
	private minWidth : number = 1170;

	private isDesktop : boolean = false;
	public subjectIsDesktop = new BehaviorSubject<boolean>( false );

	updateIsDesktop() : void {
		this.isDesktop = this.getCurrentWidth();
		this.subjectIsDesktop.next( this.isDesktop );
	}

	updateMinWidth( val : number ) : void {
		this.minWidth = val;

		this.updateIsDesktop();
	}

	getCurrentWidth() : boolean {
		return window.innerWidth >= this.minWidth;
	}
}

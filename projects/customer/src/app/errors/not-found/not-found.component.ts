import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component( {
	selector : 'not-found',
	templateUrl : './not-found.html',
	styleUrls : ['./not-found.component.less'],
	standalone : false
} )
export class NotFoundComponent {
	constructor( private router : Router ) { }

	click() : void {
		this.router.navigateByUrl( '' );
	}
}

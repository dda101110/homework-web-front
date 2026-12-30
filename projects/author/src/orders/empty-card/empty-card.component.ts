import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component( {
	selector : 'empty-card',
	templateUrl : './empty-card.html',
	styleUrls : ['./empty-card.component.less'],
	standalone : false
} )
export class EmptyCardComponent {
	constructor( private router : Router ) {
	}

	newOrder() : void {
		this.router.navigateByUrl( 'create' );
	}
}

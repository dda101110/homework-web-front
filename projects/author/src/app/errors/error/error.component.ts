import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component( {
	selector : 'app-error',
	templateUrl : './error.html',
	styleUrls : ['./error.component.less'],
	standalone : false
} )
export class ErrorComponent {

	@Input() title : string;
	constructor( private router : Router ) { }

	click() : void {
		this.router.navigateByUrl( '' );
	}
}

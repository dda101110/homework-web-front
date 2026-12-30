import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component( {
	selector : 'your-application-header',
	templateUrl : './your-application-header.html',
	styleUrls : ['./your-application-header.component.less'],
	standalone : false
} )
export class YourApplicationHeaderComponent {
	constructor( private router : Router ) {
	}
	
	changeTab() : void {
		this.router.navigate( ['orders'] );
	}
}
import { Component, OnInit } from '@angular/core';
import { GuardsCheckStart, NavigationEnd, Router } from '@angular/router';

@Component( {
	selector : 'app-root',
	templateUrl : './app.html',
	styleUrls : ['./app.component.less'],
	standalone : false
} )

export class AppComponent implements OnInit {
	loading : boolean = false;

	constructor( private router : Router ) {
		
	}
	ngOnInit() : void {
		this.router.events.subscribe( event => {
			if( event instanceof GuardsCheckStart ) {
				this.loading = true;
			}
			if( event instanceof NavigationEnd ) {
				this.loading = false;
			}
		} );
	}
}

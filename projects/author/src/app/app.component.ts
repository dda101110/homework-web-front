import { Component, OnInit } from '@angular/core';
import { GuardsCheckStart, NavigationEnd, Router } from '@angular/router';
import { GlobalEventService } from 'homework-shared';

@Component( {
	selector : 'app-root',
	templateUrl : './app.html',
	standalone : false
} )
export class AppComponent implements OnInit {
	loading : boolean = false;

	constructor( private router : Router,
		private eventService : GlobalEventService ) {

	}
	ngOnInit() : void {
		this.router.events.subscribe( event => {
			if( event instanceof GuardsCheckStart )
			{
				this.loading = true;
			}
			if( event instanceof NavigationEnd )
			{
				this.loading = false;
				this.eventService.trigger( 'page-changed' );
			}
		} );
	}
}

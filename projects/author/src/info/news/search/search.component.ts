import { Component } from '@angular/core';
import { GlobalEventService } from 'homework-shared';

@Component( {
	selector : 'app-search',
	templateUrl : './search.component.html',
	styleUrls : [ './../../../shared/input.less',
		'./search.component.less' ],
	standalone : false
} )
export class SearchComponent {

	searchText : string;
	constructor( private eventService : GlobalEventService ) {
	}

	onEnter() : void {
		this.eventService.trigger( 'search-text-changed', this.searchText );
	}
}

import { Component } from '@angular/core';
import { GlobalEventService } from 'homework-shared';

@Component( {
	selector : 'app-search',
	templateUrl : './search.component.html',
	styleUrls : [
		'../../shared/input.less',
		'./search.component.less'
	],
	standalone : false
} )
export class SearchComponent {

	oldSearchText : string;
	searchText : string;
	constructor( private eventService : GlobalEventService ) {
	}

	onChange() : void {
		if( this.oldSearchText == this.searchText ) {
			return;
		}
		this.oldSearchText = this.searchText;
		this.eventService.trigger( 'order-search-text-changed', this.searchText );
	}

	clear() : void {
		this.searchText = null;
		this.onChange();
	}
}

import { Component } from '@angular/core';
import { NewsModel, NewsService } from '../../../api-service/api-service';
import { GlobalEventService, PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'app-news-list',
	templateUrl : './news-list.component.html',
	styleUrls : ['./news-list.component.less'],
	standalone : false
} )
export class NewsListComponent {
	searchText : string = '';
	skipCount : number = 0;
	newsList : NewsModel[] = [];
	constructor( private apiService : NewsService,
		private eventService : GlobalEventService ) {
		this.eventService.subscribe( 'search-text-changed',  x => {
			this.searchText = x as string;
			this.skipCount = 0;
			this.newsList = [];
			this.updateNews();
		} );
	}

	ngOnInit() : void {
		this.updateNews();
	}

	updateNews( $event : PreventDoubleSubmitEvent = null ) : void {
		this.apiService.getNews( this.skipCount, this.searchText ).subscribe( x => {
			this.newsList = this.newsList.concat( x.value );
			this.skipCount = this.newsList.length;
			
			if( $event )
				$event.enableSubmit();
		} );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.updateNews( $event );
	}
}

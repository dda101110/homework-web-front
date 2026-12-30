import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsDetailsModel, NewsService } from '../../../api-service/api-service';
import { RelatedNewsService } from '../services/related-news-service';

@Component( {
	selector : 'news-details',
	templateUrl : './news-details.component.html',
	standalone : false
} )
export class NewsDetailsComponent {

	model : NewsDetailsModel;
	constructor(
		private route : ActivatedRoute,
		private apiService : NewsService,
		private relatedNewsService : RelatedNewsService
	) {
		const id : number = +this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( id ) ) {
			return;
		}

		this.apiService.getNewsDetails( id ).subscribe( x => {
			this.model = x.value;
			this.relatedNewsService.relatedNews.next( this.model.relatedNews );
		} );
	}
}

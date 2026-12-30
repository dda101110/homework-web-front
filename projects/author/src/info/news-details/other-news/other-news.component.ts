import { Component } from '@angular/core';
import { RelatedNewsService } from '../services/related-news-service';
import { RelatedNewsModel } from '../../../api-service/api-service';
import { Router } from '@angular/router';
import { formatDate } from '@angular/common';

@Component( {
	selector : 'app-other-news',
	templateUrl : './other-news.component.html',
	styleUrls : ['./other-news.component.less'],
	standalone : false
} )
export class OtherNewsComponent {
	newsList : RelatedNewsModel[] = [];
	constructor(
		private relatedNewsService : RelatedNewsService,
		private router : Router
	) {
		this.relatedNewsService.relatedNews.subscribe( x => {
			this.newsList = x;
		} );
	}

	openNews( newsId : number ) : void {
		this.router.navigateByUrl( '/', { skipLocationChange : true } ).then( () => {
			this.router.navigateByUrl( '/news/' + newsId );
		} );
	}

	getDate( date : Date ) : string {
		return formatDate( date, 'dd.MM.yyyy', 'en_US' );
	}
}

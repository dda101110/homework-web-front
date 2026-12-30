import { Component, Input } from '@angular/core';
import { NewsModel, NewsService } from '../../../api-service/api-service';
import { formatDate } from '@angular/common';
import { Router } from '@angular/router';
import { FileOperations } from '../../../core/services/file-operations';

@Component( {
	selector : 'news',
	templateUrl : './news.component.html',
	styleUrls : ['./news.component.less'],
	standalone : false
} )
export class NewsComponent {
	@Input() model : NewsModel;

	@Input() isDetailed : boolean = false;

	constructor(
		private apiService : NewsService,
		private router : Router ) {
	}

	getStartDate() : string {
		if( !this.model
			|| !this.model.startDate )
			return null;

		return  formatDate( this.model.startDate, 'dd.MM.yyyy', 'en_US' );
	}

	toggleIsLiked() : void {
		this.model.isLiked = !this.model.isLiked;
		if( this.model.isDisliked ) {
			this.model.isDisliked = false;
			this.model.disLikesCount -= 1;
		}

		if( this.model.isLiked ) {
			this.model.likesCount += 1;
		}
		else {
			this.model.likesCount -= 1;
		}

		this.updateLikeStatus();
	}

	private updateLikeStatus() : void {
		this.apiService.like( this.model.id, this.model.isLiked ).subscribe();
	}

	toggleIsDisliked() : void {
		this.model.isDisliked = !this.model.isDisliked;
		if( this.model.isLiked ) {
			this.model.likesCount -= 1;
			this.model.isLiked = false;
		}

		if( this.model.isDisliked ) {
			this.model.disLikesCount += 1;
		}
		else {
			this.model.disLikesCount -= 1;
		}
		this.updateLikeStatus();
	}

	openNews( newsId : number ) : void {
		this.router.navigate( ['news/' + newsId] );
	}

	downloadFile( fileId : number ) : void {
		this.apiService.getFile( fileId ).subscribe(
			FileOperations.download
		);
	}
}

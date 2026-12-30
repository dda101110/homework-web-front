import { Component } from '@angular/core';
import { FeedbackService } from 'projects/author/src/api-service/api-service';

@Component( {
	selector : 'app-rating',
	templateUrl : './rating.component.html',
	styleUrls : ['./rating.component.less'],
	standalone : false
} )
export class RatingComponent {

	model : number[];

	constructor( private feedbackService : FeedbackService ) {}

	ngOnInit() : void {
		this.feedbackService.getRating().subscribe( x => {
			this.model = x.value;
		} );
	}

	calculateAverage() : number {
		if( this.model?.length == 1 )
		{
			return this.model[0];
		}
		if( this.model?.length > 1 )
		{
			const sum : number = this.model?.reduce( ( a : number, b : number ) : number => a + b );
			return sum / this.model?.length;
		}
		return 0;
	}

	calculateRating( num : number ) : number {
		return this.model?.filter( e => e === num )?.length ?? 0;
	}
}
import { CommonModule } from '@angular/common';
import { Component, Input, NgModule } from '@angular/core';
import { SvgStarModule } from '../svg/star/star.component';

@Component( {
	selector : 'rating',
	templateUrl : './rating.component.html',
	styleUrls : ['./rating.component.less'],
	standalone : false
} )

export class RatingComponent {
	@Input() rating : number;
    
}

@NgModule( {
	imports : [ CommonModule, SvgStarModule ],
	exports : [RatingComponent],
	declarations : [RatingComponent]
} )
export class RatingComponentModule { }
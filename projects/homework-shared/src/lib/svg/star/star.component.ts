import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';

@Component( {
	selector : 'svg-star',
	templateUrl : './star.html',
	standalone : false
} )

export class SvgStar {}

@NgModule( {
	imports : [CommonModule],
	exports : [SvgStar],
	declarations : [SvgStar]
} )
export class SvgStarModule { }
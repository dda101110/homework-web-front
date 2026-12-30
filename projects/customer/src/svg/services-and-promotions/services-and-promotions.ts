import { Component, Input } from '@angular/core';

@Component( {
    selector: 'svg-services-and-promotions',
    templateUrl: './services-and-promotions.html',
    standalone: false
} )
export class SvgServicesAndPromotions {
	@Input() color : string = '6F767E';
}

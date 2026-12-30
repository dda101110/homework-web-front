import { Component, Input } from '@angular/core';

@Component( {
    selector: 'svg-orders-list',
    templateUrl: './orders-list.html',
    standalone: false
} )
export class SvgOrdersList {
	@Input() color : string = '6F767E';
}

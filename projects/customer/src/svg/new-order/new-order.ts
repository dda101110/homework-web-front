import { Component, Input } from '@angular/core';

@Component( {
    selector: 'svg-new-order',
    templateUrl: './new-order.html',
    standalone: false
} )
export class SvgNewOrder {
	@Input() color : string = '6F767E';
}

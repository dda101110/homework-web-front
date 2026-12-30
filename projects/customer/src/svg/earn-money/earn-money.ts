import { Component, Input } from '@angular/core';

@Component( {
    selector: 'svg-earn-money',
    templateUrl: './earn-money.html',
    standalone: false
} )
export class SvgEarnMoney {
	@Input() color : string = '6F767E';
}

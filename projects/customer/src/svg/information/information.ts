import { Component, Input } from '@angular/core';

@Component( {
    selector: 'svg-information',
    templateUrl: './information.html',
    standalone: false
} )
export class SvgInformation {
	@Input() color : string = '6F767E';
}

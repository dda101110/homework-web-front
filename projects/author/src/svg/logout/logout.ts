import { Component, Input } from '@angular/core';

@Component( {
    selector: 'svg-author-logout',
    templateUrl: './logout.html',
    standalone: false
} )
export class SvgLogout {
	@Input() color : string = '6F767E';
}

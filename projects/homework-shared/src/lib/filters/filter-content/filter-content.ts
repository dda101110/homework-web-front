import { Component, Input } from '@angular/core';
import { FilterVisibilityService } from '../filterVisibilityService';

@Component( {
    template: '<div [class.hidden]="isHidden()"><ng-content></ng-content></div>',
    selector: 'filter-content',
    styles: ['.hidden{ display: none; }'],
    standalone: false
} )
export class FilterContent {
	@Input() id: string ;
	@Input() ids: string[];
	@Input() isDefault: boolean = false;
	
	constructor( private filter : FilterVisibilityService ) {
	}

	isHidden(): boolean {
		if( !this.filter.hash )
			return !this.isDefault;

		if( this.ids ) {
			for ( const id of this.ids ) {
				if ( !this.filter.isHidden( id ) )
					return false;
			}
			return true;
		}

		return this.filter.isHidden( this.id );
	}
}
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FilterVisibilityService } from '../filterVisibilityService';

@Component( {
	selector : 'filter',
	templateUrl : './filter.component.html',
	styleUrls : [ './filter.component.less',
		'../../tabs/tabs.less' ],
	standalone : false
} )
export class FilterComponent implements OnInit {
	@Input() id : string;
	@Input() active = false;
	@Input() toggleOnClick : boolean = true;
	@Output() filterClick = new EventEmitter();
	currentHash : string;

	constructor( private router : Router,
		private route : ActivatedRoute,
		private filters : FilterVisibilityService ) { }

	ngOnInit() : void {
		this.route.fragment.subscribe( ( fragment : string ) => {
			if( !fragment )
			{
				return;
			}

			if( this.currentHash == fragment )
				return;

			this.active = false;

			if( this.id == fragment )
			{
				this.switchOnLoad();
			}
		} );

		this.filters.hashes.push( this.id );
	}

	switchOnLoad() : void {
		this.switch( false );
	}

	click() : void {
		this.switch( true );
	}

	private switch( byUser : boolean ) : void {
		if( this.active )
		{
			if( !this.toggleOnClick )
				return;

			this.active = false;
			this.currentHash = null;
			this.router.navigate( [] );

			if( byUser )
				this.filterClick.emit();

			return;
		}
		this.active = true;
		this.currentHash = this.id;
		this.router.navigate( [], { fragment : this.id } );

		if( byUser )
			this.filterClick.emit();
	}
}

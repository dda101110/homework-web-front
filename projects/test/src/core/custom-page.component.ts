import { OnInit, Directive, HostListener, Input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonConsts } from '../../../homework-shared/src/lib/core/common-consts';

@Directive()
export class CustomPage implements OnInit {
	private titleArr : string[];
	title : string;
	level = 0;

	@Input() public isDesktop : boolean = false;

	constructor( public titleService : Title ) {
	}

	ngOnInit() : void {
		this.titleArr = this.titleService.getTitle().split( ' | ' );
		this.titleArr = this.titleArr.splice( 0, this.level );
		this.titleArr[ this.level ] = this.title;
		this.title = this.titleArr.join( ' | ' );
		this.titleService.setTitle( this.title );
		this.onResize();
	}

	@HostListener( 'window:resize', ['$event'] )

	onResize() : void {
		this.isDesktop = window.innerWidth >= CommonConsts.desktopMinWith;
	}
}

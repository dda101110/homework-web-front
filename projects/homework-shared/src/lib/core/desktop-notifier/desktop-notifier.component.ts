import { CommonModule } from '@angular/common';
import { Component, HostListener, NgModule, OnInit } from '@angular/core';
import { IsDesktopService } from '../services/is-desktop-service';

@Component( {
	selector : 'desktop-notifier',
	template : '',
	standalone : false
} )
export class DesktopNotifier implements OnInit {
	constructor( public isDesktopService : IsDesktopService ) {

	}

	@HostListener( 'window:resize' )
	onResize() : void {
		const current : boolean = this.isDesktopService.getCurrentWidth();

		if( current == this.isDesktopService.subjectIsDesktop.value )
			return;

		this.isDesktopService.updateIsDesktop();
	}

	ngOnInit() : void {
		this.isDesktopService.updateIsDesktop();
	}
}
@NgModule( {
	imports : [CommonModule],
	exports : [DesktopNotifier],
	declarations : [DesktopNotifier]
} )
export class DesktopNotifierModule { }
import { Component } from '@angular/core';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { NavBarVisibilityService } from './services/nav-bar-visibility-service';

@Component( {
    selector: 'nav-links',
    templateUrl: './nav-links.html',
    styleUrls: ['./nav-links.component.less'],
    standalone: false
} )

export class NavLinksComponent {
	isDesktop : boolean;
	isVisible : boolean = true;

	constructor(
		private isDesktopService : IsDesktopService,
		private navBarVisibilityService : NavBarVisibilityService 
	) {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );
	}

	ngOnInit() : void {
		this.navBarVisibilityService.visibility$.subscribe(
			isVisible => this.isVisible = isVisible
		);
	}
}

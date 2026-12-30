import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { CalendarWidgetComponent } from '../../calendar/calendar-widget/calendar-widget.component';

@Component( {
	selector : 'info',
	templateUrl : './root-container.html',
	styleUrls : ['./root-container.component.less'],
	standalone : false
} )

export class RootContainerComponent extends BasePageComponent {
	isDesktop : boolean;
	constructor( private isDesktopService : IsDesktopService ) {
		super();

		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.leftColumnBlocksForDesktop = [
			new ComponentData( DashboardComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( CalendarWidgetComponent )
		];

		this.blocksForMobile = [
			new ComponentData( CalendarWidgetComponent ),
			new ComponentData( DashboardComponent )
		];
	}
}

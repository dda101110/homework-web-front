import { Component } from '@angular/core';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ClaimComponent } from '../root/claim.component';
import { ClaimClientService } from '../services/claim-client-service';
import { WarningComponent } from '../warning/warning.component';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';

@Component( {
	selector : 'claim-page',
	templateUrl : './claim-page.html',
	styleUrls : ['./claim-page.component.less'],
	standalone : false
} )
export class ClaimPageComponent extends BasePageComponent {
	constructor( private service : ClaimClientService,
		private isDesktopService : IsDesktopService ) {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( ClaimComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( WarningComponent ),
		];

		this.blocksForMobile = [
			new ComponentData( ClaimComponent )
		];

		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.service.setIsDesktop( x );
		} );
	}
}

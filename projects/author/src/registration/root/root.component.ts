import { Component } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { EmailStepComponent } from '../email-step/email-step.component';
import { ActivatedRoute } from '@angular/router';
import { PersonStepComponent } from '../person-step/person-step/person-step.component';
import { CompanyInfoComponent } from '../person-step/company-info/company-info.component';

@Component( {
	templateUrl : './root.html',
	styleUrls : ['./root.less'],
	standalone : false
} )
export class RegistrationPage extends BasePageComponent {

	constructor( private route : ActivatedRoute ) {
		super();

		this.route
			.data
			.subscribe( d => {
				const page : string = d[ 'page' ];
				if( page == 'email' ) {
					this.addOnceComponents( [EmailStepComponent], null, [EmailStepComponent] );
				} else if( page == 'person' ) {
					this.addOnceComponents( [PersonStepComponent], CompanyInfoComponent, [ PersonStepComponent, CompanyInfoComponent ] );
				}
			} );
	}
}

import { Component, OnInit } from '@angular/core';
import { FilterVisibilityService } from 'homework-shared';
import { PartnershipFaqSectionsModel, FaqService } from '../../api-service/api-service';


@Component( {
	selector : 'faq',
	templateUrl : './faq.html',
	styleUrls : [
		'./faq.component.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class FaqComponent implements OnInit {
	visible : boolean = true;
	sections : PartnershipFaqSectionsModel = new PartnershipFaqSectionsModel();
	constructor( protected filter : FilterVisibilityService,
		private apiService : FaqService ) {
	}

	ngOnInit() : void {
		this.apiService.getPartnershipFaqs().subscribe( x => {
			this.sections = x;
		} );
	}
}

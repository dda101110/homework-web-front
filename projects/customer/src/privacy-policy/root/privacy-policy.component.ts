import { Component, OnInit } from '@angular/core';
import { PrivacyPolicyService } from '../../api-service/api-service';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ActivatedRoute } from '@angular/router';

@Component( {
	selector : 'privacy-policy',
	templateUrl : './privacy-policy.html',
	styleUrls : [
		'./privacy-policy.component.less'
	],
	standalone : false
} )
export class PrivacyPolicyComponent extends BasePageComponent implements OnInit {
	text : string = null;
	header : string = null;
	currentRoute : string = null;

	constructor( private service : PrivacyPolicyService, private route : ActivatedRoute ) {
		super();

		this.currentRoute = this.route.parent?.snapshot.data[ 'page' ];;
	}

	ngOnInit() : void {
		switch( this.currentRoute ) {
			case'conditions':
				this.header = 'Условия работы';
				this.service.workingConditions().subscribe( x => this.text = x );
				break;

			case'offer':
				this.header = 'Пользовательское соглашение';
				this.service.getOffer().subscribe( x => this.text = x );
				break;

			default:
				this.header = 'ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ';
				this.service.privacyPolicy().subscribe( x => this.text = x );
		}
	}
}

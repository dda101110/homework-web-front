import { Component, OnInit } from '@angular/core';
import { HandbookService } from '../../api-service/api-service';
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
	currentRoute : string = null;

	constructor( private service : HandbookService, private route : ActivatedRoute ) {
		super();

		this.currentRoute = this.route.parent?.snapshot.data[ 'page' ];;
	}

	ngOnInit() : void {
		this.service.getOffer().subscribe( x => this.text = x );
	}
}

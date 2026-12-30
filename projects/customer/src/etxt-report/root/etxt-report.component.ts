import { Component, OnInit } from '@angular/core';
import { EtxtFileReportModel, OrderDetailsService } from '../../api-service/api-service';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ActivatedRoute } from '@angular/router';

@Component( {
	selector : 'etxt-report',
	templateUrl : './etxt-report.html',
	styleUrls : [
		'./etxt-report.component.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class EtxtReportComponent extends BasePageComponent implements OnInit {
	etxtReportModel : EtxtFileReportModel;
	etxtReportId : number;

	constructor( private service : OrderDetailsService, private route : ActivatedRoute ) {
		super();

		this.etxtReportId = + this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( this.etxtReportId ) )
		{
			return;
		}
	}

	ngOnInit() : void {
		this.service.getEtxtReport( this.etxtReportId ).subscribe( x => {
			this.etxtReportModel = x;

			this.etxtReportModel.text?.replace( 'script', 'скрипт' )
				.replace( 'SCRIPT', 'скрипт' )
				.replace( 'meta', 'мета' )
				.replace( 'META', 'мета' );
		} );
	}
}

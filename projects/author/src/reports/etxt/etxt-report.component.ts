import { Component, OnInit } from '@angular/core';
import { EtxtFileReportModel, ReportsService } from '../../api-service/api-service';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { ActivatedRoute } from '@angular/router';
import { FileOperations } from '../../core/services/file-operations';

@Component( {
	selector : 'etxt-report',
	templateUrl : './etxt-report.html',
	styleUrls : [
		'./etxt-report.component.less'
	],
	standalone : false
} )
export class EtxtReportComponent extends BasePageComponent implements OnInit {
	etxtReportModel : EtxtFileReportModel;
	etxtReportId : number;

	constructor(
		private apiReportService : ReportsService,
		private route : ActivatedRoute ) {
		super();

		this.etxtReportId = + this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( this.etxtReportId ) )
		{
			return;
		}
	}

	ngOnInit() : void {
		this.apiReportService.getEtxtReport( this.etxtReportId ).subscribe( x => {
			if( x.value.badReportFormat ) {
				this.apiReportService.getManualReport( this.etxtReportId ).subscribe( FileOperations.download );
				return;
			}
			
			this.etxtReportModel = x.value.report;

			this.etxtReportModel.text?.replace( 'script', 'скрипт' )
				.replace( 'SCRIPT', 'скрипт' )
				.replace( 'meta', 'мета' )
				.replace( 'META', 'мета' );
		} );
	}
}

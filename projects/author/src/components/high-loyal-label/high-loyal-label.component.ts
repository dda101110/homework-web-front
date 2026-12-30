import { AfterViewInit, Component, Input, LOCALE_ID, NgModule } from '@angular/core';
import { OrderLabelExperimentEnum } from '../../api-service/api-service';
import { SvgModule } from '../../svg/svg.module';
import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';

@Component( {
	selector : 'high-loyal-label',
	templateUrl : './high-loyal-label.component.html',
	styleUrl : './high-loyal-label.component.less',
	standalone : false
} )
export class HighLoyalLabelComponent implements AfterViewInit {

	@Input() model : OrderLabelExperimentEnum;

	showLoyal : boolean = false;
	showHigh : boolean = false;

	ngAfterViewInit() : void {
		switch( this.model )
		{
			case OrderLabelExperimentEnum.None:
				break;
			case OrderLabelExperimentEnum.ShowBoth:
				this.showLoyal = true;
				this.showHigh = true;
				break;
			case OrderLabelExperimentEnum.ShowHigh:
				this.showHigh = true;
				break;
			case OrderLabelExperimentEnum.ShowLoyal:
				this.showLoyal = true;
				break;
		}
	}
}

@NgModule( {
	imports : [
		CommonModule,
		SvgModule
	],
	exports : [HighLoyalLabelComponent],
	declarations : [HighLoyalLabelComponent],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class HighLoyalLabelModule {
}

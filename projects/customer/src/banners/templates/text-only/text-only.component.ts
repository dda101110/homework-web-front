import { Component, Input } from '@angular/core';
import { BannerModel } from '../../../api-service/api-service';

@Component( {
	selector : 'text-only',
	templateUrl : './text-only.html',
	styleUrls : ['./text-only.component.less'],
	standalone : false
} )
export class TextOnlyComponent {

	@Input() Model : BannerModel;
	@Input() RootCss : string;
}

import { Component, ElementRef, Input, NgModule, OnInit, ViewChild } from '@angular/core';
import { BonusModel } from '../../../api-service/api-service';
import { CommonModule } from '@angular/common';
import { PopupModule } from 'homework-shared';

@Component( {
	selector : 'work-types-popup',
	templateUrl : './work-types-popup.html',
	styleUrls : ['./work-types-popup.component.less'],
	standalone : false
} )
export class WorkTypesPopupComponent implements OnInit {
	@Input() displayPopup : boolean = false;
	@Input() secondPopup : boolean = true;
	@Input() appendTo : string = 'work-type-popup-container';
	@Input() model : BonusModel;

	headerTitle : string;
	subTitle : string = '';
	isSubtitleRequired : boolean = false;

	@ViewChild( 'subject' ) subjectInput : ElementRef;

	ngOnInit() : void {
		this.headerTitle = this.model.amount + ' бонусов';
		this.subTitle = 'до ' + this.model.progressBar.validThrough;
	}
}
@NgModule( {
	imports : [ PopupModule, CommonModule ],
	exports : [WorkTypesPopupComponent],
	declarations : [WorkTypesPopupComponent]
} )
export class BonuseWorkTypesPopupModule { }

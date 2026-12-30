import { Component, Input } from '@angular/core';
import { PreventDoubleSubmitEvent } from '../../../../../dist/homework-shared';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseStatus, FileModel2, OrderDetailsService, TestFileTypeModel } from '../../api-service/api-service';

@Component( {
    selector: 'all-downloaded-popup',
    templateUrl: './all-downloaded-popup.html',
    styleUrls: [
        '../../shared/input.less',
        './all-downloaded-popup.less'
    ],
    standalone: false
} )
export class AllDownloadedPopupComponent {
	@Input() displayPopup : boolean = true;
	constructor() {	}
	
	onCancel( $event : PreventDoubleSubmitEvent ) : void {
		$event.enableSubmit();
		this.displayPopup = false;
	}
}

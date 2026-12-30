import { QuestionBase } from '../../../core/forms/question-base';

export class CheckboxSliderQuestion extends QuestionBase<number | string>  {
	controlType = 'switch';
	name : string;
	disabled : boolean;
	inputId : string;
	style : any;
	formValue : string;
	styleClass : string;
	colorClass : string;
	checked : boolean;
	constructor ( options : {} = {} ) {
		super( options );
		this.name = options[ 'name' ] || '';
		this.formValue = options[ 'value' ];
		this.inputId = options[ 'inputId' ] || '';
		this.value = options[ 'checked' ] ? options[ 'value' ] : '';
		this.styleClass = options[ 'styleClass' ] || '';
		this.colorClass = options[ 'colorClass' ] || '';
		this.checked = options[ 'checked' ] || false;
	}
}

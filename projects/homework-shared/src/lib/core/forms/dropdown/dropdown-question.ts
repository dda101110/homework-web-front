import { QuestionBase } from '../question-base';

export class DropdownQuestion extends QuestionBase<string> {
	controlType = 'dropdown';
	options : { label : string, value : string }[] = [];

	constructor ( options : {} = {} ) {
		super( options );
		this.options = options[ 'options' ] || [];
		this.value = ( options[ 'value' ] !== undefined ) ? options[ 'value' ] : ( ( this.options[ 0 ] !== undefined ) ? this.options[ 0 ].label : '' );
	}
}

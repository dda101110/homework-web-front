import { TextboxQuestion } from '../textbox/textbox-question.model';

export class TextareaQuestion extends TextboxQuestion {
	controlType = 'textarea';

	constructor( options : object = {} ) {
		super( options );
		this.value = options[ 'value' ] || '';
	}
}

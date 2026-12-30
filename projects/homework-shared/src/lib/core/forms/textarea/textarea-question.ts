import { TextboxQuestion } from '../textbox/textbox-question';

export class TextareaQuestion extends TextboxQuestion {
	controlType = 'textarea';

	constructor ( options : {} = {} ) {
		super( options );
		this.value = options[ 'value' ] || '';
	}
}

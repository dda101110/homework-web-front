import { QuestionBase } from '../question-base.model';

export class TextboxQuestion extends QuestionBase<string> {
	controlType = 'textbox';
	type : string;
	placeholder : string;
	styleClass : string;
	isBig : boolean = false;
	noteText : string;

	constructor( options : object = {} ) {
		super( options );
		this.value = options[ 'value' ] || '';
		this.type = options[ 'type' ] || '';
		this.placeholder = options[ 'placeholder' ] || '';
		this.styleClass = options[ 'styleClass' ] || '';
		this.styleClass += options[ 'isBig' ] ? ' big' : '';
		this.noteText = options[ 'noteText' ] || '';
	}
}

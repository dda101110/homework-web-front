import { QuestionBase } from '../../../core/forms/question-base';

export class DropdownQuestion extends QuestionBase<string> {
	controlType = 'dropdown';
	formstyle : boolean;
	options : { key : string, value : string }[] = [];

	constructor ( options : {} = {} ) {
		super( options );
		this.options = options[ 'options' ] || [];
		this.value = ( options[ 'value' ] !== undefined ) ? options[ 'value' ] : ( ( this.options[ 0 ] !== undefined ) ? this.options[ 0 ].key : '' );
		const linkselectItems = [];
		this.options.forEach( element => {
			linkselectItems.push( { 'value': element.key, 'label': element.value } );
		} );
		this.formstyle = ( options[ 'formstyle' ] === false ) ? false : true;
		this.options = linkselectItems;
	}
}

import { TextboxQuestion } from '../textbox/textbox-question';

export class MaskedQuestion extends TextboxQuestion {
	controlType = 'masked';
	type : string;
	mask : string;
	unmask : boolean;
	unmaskMask : string;
	constructor ( options : {} = {} ) {
		super( options );
		this.type = options[ 'type' ] || '';
		this.mask = options[ 'mask' ] || '';
		this.unmask = ( options[ 'unmask' ] === false ) ? false : true;
		this.unmaskMask = options[ 'unmaskMask' ] || '';
	}
}

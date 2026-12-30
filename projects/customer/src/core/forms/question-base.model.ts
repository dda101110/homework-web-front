import { ValidatorFn } from '@angular/forms';

export class QuestionBase<T> {
	value : T;
	key : string;
	label : string;
	required : boolean;
	order : number;
	controlType : string;
	error : string;
	hideErrors : boolean;
	readonly : boolean;
	validators : ( ValidatorFn | null | undefined )[];
	group : string;
	additionalClass : string;
	additionalClassForRoot : string;
	placeholder : string;
	noteText : string;

	constructor( options : {
		value ?: T,
		key ?: string,
		label ?: string,
		required ?: boolean,
		order ?: number,
		controlType ?: string,
		error ?: string,
		hideErrors ?: boolean,
		readonly ?: boolean,
		validators ?: ( ValidatorFn | null | undefined )[],
		group ?: string,
		additionalClass ?: string,
		additionalClassForRoot ?: string,
		placeholder ?: string,
		noteText ?: string,
	} = {} ) {
		this.value = options.value;
		this.key = options.key || '';
		this.label = options.label || '';
		this.required = !!options.required;
		this.order = options.order === undefined ? 1 : options.order;
		this.controlType = options.controlType || '';
		this.error = options.error || '';
		this.hideErrors = options.hideErrors;
		this.readonly = options.readonly;
		this.validators = options.validators;
		this.group = options.group || '';
		this.additionalClass = options.additionalClass || '';
		this.additionalClassForRoot = options.additionalClassForRoot || '';
		this.placeholder = options.placeholder || '';
		this.noteText = options.noteText || '';
	}
}

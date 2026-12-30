export class SystemMessage {
	constructor( public text : string, public header : string, public isModal : boolean = true, public additionalClassName : string = '' ) { }
}

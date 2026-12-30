export class User {
	constructor( public title : string,
		public email : string,
		public blocked : boolean,
		public accessRestricted : boolean,
		public lastVisit : string ) {
	}
}

export class DateExt extends Date {
	CalcTimeZoneOffset() : Date {
		return new Date( this.getTime() + this.getTimezoneOffset() * 60 * 1000 * -1 );
	}
}

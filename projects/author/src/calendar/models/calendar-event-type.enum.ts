export enum ClientCalendarEventTypeEnum {
	common = 1,
	complex = 2,
	part = 3,
	adjustments = 4
}

export class CalendarEventTypeModel {
	type : ClientCalendarEventTypeEnum;
	date : number;
}
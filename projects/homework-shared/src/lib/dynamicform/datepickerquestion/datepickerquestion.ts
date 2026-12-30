import { QuestionBase } from '../../core/forms/question-base';

export class DatepickerQuestion extends QuestionBase<Date>  {
	controlType = 'datepicker';
	inline : boolean;
	dateFormat : string;
	locale : {
		firstDayOfWeek : number,
		dayNames : string[],
		dayNamesShort : string[],
		dayNamesMin : string[],
		monthNames : string[],
		monthNamesShort : string[],
		today : string,
		clear : string
	};
	localeName : string;
	minDate : Date;
	maxDate : Date;
	localeProp = {
		'ru': {
			firstDayOfWeek: 1,
			dayNames: [ 'воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота' ],
			dayNamesShort: [ 'вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб' ],
			dayNamesMin: [ 'вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб' ],
			monthNames: [ 'январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь' ],
			monthNamesShort: [ 'янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек' ],
			today: 'Сегодня',
			clear: 'Сбросить'
		}
	};
	constructor ( options : {} = {} ) {
		super( options );
		this.inline = options[ 'inline' ];
		this.dateFormat = options[ 'dateFormat' ] || 'dd/mm/yy';
		this.locale = options[ 'locale' ] || this.localeProp[ options[ 'localeName' ] ] || this.localeProp[ 'ru' ];
		this.minDate = options[ 'minDate' ] || new Date( -8640000000000000 );
		this.maxDate = options[ 'maxDate' ] || new Date( 8640000000000000 );
	}
}

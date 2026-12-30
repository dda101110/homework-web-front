/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { DropdownQuestion } from '../core/forms/dropdown/dropdown-question';
import { QuestionBase } from '../core/forms/question-base';
import { TextboxQuestion } from '../core/forms/textbox/textbox-question';
import { DatepickerQuestion } from './datepickerquestion/datepickerquestion';

@Injectable()
export class QuestionService {
	getQuestions() : QuestionBase<any>[] {
		const questions : QuestionBase<any>[] = [
			new DropdownQuestion( {
				key : 'brave',
				label : 'Bravery Rating',
				options : [
					{ label : 'solid', value : 'Solid' },
					{ label : 'great', value : 'Great' },
					{ label : 'good', value : 'Good' },
					{ label : 'unproven', value : 'Unproven' }
				],
				order : 3
			} ),
			new TextboxQuestion( {
				key : 'textBox',
				label : 'Поле нормального размера',
				value : '',
				required : true,
				error : '',
				order : 1,
				placeholder : 'Placeholder 1',
				noteText : 'Вспомогательный текст'
			} ),
			new TextboxQuestion( {
				key : 'bigTextBox',
				label : 'Поле большого размера',
				value : '',
				required : true,
				error : '',
				order : 1,
				isBig : true,
				placeholder : 'Placeholder 2'
			} ),
			new TextboxQuestion( {
				key : 'novalidate',
				label : 'novalidate',
				type : 'novalidate',
				order : 2
			} ),
			new QuestionBase<any>( {
				key : 'emailAddress1',
				label : 'Email',
				controlType : 'email',
				required : true,
				order : 2,
				placeholder : 'Электронная почта'
			} ),
			new QuestionBase<any>( {
				key : 'emailAddress1',
				label : 'Email',
				controlType : 'email',
				required : true,
				order : 2,
				placeholder : 'Электронная почта'
			} ),
			new DatepickerQuestion( {
				key : 'date',
				value : new Date( 1997, 9, 20 ),
				noteText : 'доп. текст'
			} )
		];

		return questions.sort( ( a, b ) => a.order - b.order );
	}
}

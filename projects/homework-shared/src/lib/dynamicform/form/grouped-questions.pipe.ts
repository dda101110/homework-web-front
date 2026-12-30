import { Pipe, PipeTransform } from '@angular/core';
import { QuestionBase } from "../../core/forms/question-base";

@Pipe( {
    name: 'groupedQuestions',
    standalone: false
} )

export class GroupedQuestionsPipe implements PipeTransform {


	transform ( value : QuestionBase<any>[], args ?: any[] ) {
		return this.groupQuestions( value );
	}

	groupQuestions ( xs ) : { key : string, values : QuestionBase<any>[] }[] {

		var grouped : { key : string, values : QuestionBase<any>[] }[] = [];

		if ( !xs || xs.length === 0 )
			return grouped;

		xs.forEach( ( value, index ) => {

			grouped.filter( x => x.key == value.group ).length > 0
				? grouped.filter( x => x.key == value.group )[ 0 ].values.push( value )
				: grouped.push( { key: value.group, values: [] = [ value ] } );
		} );

		return grouped;
	};
}

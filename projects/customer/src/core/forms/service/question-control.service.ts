/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { QuestionBase } from '../question-base.model';

@Injectable()
export class QuestionControlService {
	toFormGroup( questions : QuestionBase<any>[] ) : UntypedFormGroup {
		const group : any = {};
		const isRatioHasValue =
			( q : QuestionBase<any> ) : boolean => ( q.controlType !== 'radiobutton' || q.value !== '' );

		if( !questions || questions.length === 0 )
			return new UntypedFormGroup( group );

		questions
			.filter( isRatioHasValue )
			.forEach( question => {
				group[ question.key ] = question.required
					? ( question.validators )
						? new UntypedFormControl( question.value, question.validators.concat( Validators.required ) )
						: new UntypedFormControl( question.value, Validators.required )
					: ( question.validators )
						? new UntypedFormControl( question.value, question.validators )
						: new UntypedFormControl( question.value );
			} );
		return new UntypedFormGroup( group );
	}
}

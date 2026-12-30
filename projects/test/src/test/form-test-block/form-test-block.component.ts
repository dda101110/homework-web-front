import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QuestionBase } from '../../../../../dist/homework-shared/lib/core/forms/question-base';
import { Fileuploader } from '../../../../homework-shared/src/lib/fileuploader/fileuploader';
import { QuestionService } from '../../../../homework-shared/src/lib/dynamicform/question.service';

@Component( {
	selector : 'form-test-block',
	templateUrl : './form-test-block.html',
	providers : [QuestionService]
} )
export class FormTestBlockComponent {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	questions : QuestionBase<any>[];
	fileUploaderForm : FormGroup;
	fileuploader : Fileuploader;

	constructor( private questionService : QuestionService, private formBuilder : FormBuilder ) {
		this.questions = this.questionService.getQuestions();

		this.fileUploaderForm = this.formBuilder.group(
			{
				'text' : [ null, Validators.compose( [ Validators.required, Validators.minLength( 5 ), Validators.maxLength( 1500 ) ] ) ]
			} );
	}
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { QuestionBase } from '../../core/forms/question-base';
import { QuestionControlService } from '../../core/forms/service/question-control.service';

@Component( {
	selector : 'dynamic-form',
	templateUrl : './dynamic-form.component.html',
	providers : [QuestionControlService],
	standalone : false
} )
export class DynamicFormComponent implements OnInit {

	_questions : QuestionBase<any>[] = [];
	@Input()
	set questions( questions : QuestionBase<any>[] ) {
		this._questions = questions;
		this.update();
	}
	get questions() : QuestionBase<any>[] {
		return this._questions;
	}
	@Input() buttonName = 'Продолжить';
	@Input() autoSubmit = false;
	@Input() devMode = false;
	form : UntypedFormGroup;
	payLoad : any;

	@Output() onFormSubmit = new EventEmitter<UntypedFormGroup>();

	constructor( private qcs : QuestionControlService ) { }

	ngOnInit() : void {		
		this.update();		
	}

	update() : void {
		this.form = this.qcs.toFormGroup( this.questions );
		if( this.autoSubmit ) {
			this.form.valueChanges.subscribe( () => this.onSubmit() );
			this.onSubmit();
		}
	}

	onSubmit() : void {
		if( this.devMode ) {
			this.payLoad = JSON.stringify( this.form.value );
			console.log( this.form.value );
		}
		this.onFormSubmit.emit( this.form );
	}
}

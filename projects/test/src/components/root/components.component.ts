/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { QuestionService } from '../../../../homework-shared/src/lib/dynamicform/question.service';
import { CustomPage } from '../../core/custom-page.component';

@Component( {
	selector : 'components',
	templateUrl : './components.html',
	styleUrls : [
		'./components.component.less'
	],
	providers : [QuestionService]
} )

export class ComponentsComponent extends CustomPage implements OnInit {
	title = 'Компоненты';
	questions : any[];
	displayPopup = false;
	calendarValue : Date = new Date( 1917, 11, 7 );
	val1 : any;
	val2 : any;

	constructor( titleService : Title, questionService : QuestionService ) {
		super( titleService );
		this.level = 1;
		this.questions = questionService.getQuestions();
	}
	ngOnInit() : void {
		super.ngOnInit();
	}

	showPopup() : void {
		this.displayPopup = true;
	}
}

import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CustomPage } from '../../../../customer/src/core/custom-page.component';
import { Tab } from '../../../../homework-shared/src/lib/tabs/tabs';

@Component( {
	selector : 'test-root',
	templateUrl : './test-root.html'
} )

export class TestRootComponent extends CustomPage {
	title : string = 'Тестовая страница для примера использовани фреймворка';
	tabs : Tab[];

	constructor( titleService : Title ) {
		super( titleService );
		this.tabs =
			[
				new Tab( 'Tab 1', '/test/tab1' ),
				new Tab( 'Tab 2', '/test/tab2' )
			];
	}
}

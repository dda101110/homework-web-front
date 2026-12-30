import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { FilterComponent } from '../filter/filter.component';
import { FilterContent } from '../filter-content/filter-content';

@Component( {
	selector : 'filters',
	templateUrl : './filters.component.html',
	styleUrls : [ './filters.component.less',
		'../../tabs/tabs.less' ],
	standalone : false
} )
export class FiltersComponent {
}

@NgModule( {
	imports : [CommonModule],
	exports : [ FiltersComponent, FilterComponent, FilterContent ],
	declarations : [ FiltersComponent, FilterComponent, FilterContent ]
} )

export class FiltersModule {
}

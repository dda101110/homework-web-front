import { ChangeDetectorRef, Component, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component( {
    selector: 'tabs',
    template: `
	<ul class="tabs">
	  @for (tab of tabItems; track tab) {
	    <li class="tabs__tab" [routerLink]="tab.url" [ngClass]="{'active':needToHilightAvtiveTab(tab.url)}" >
	      {{tab.tabTitle}}
	    </li>
	  }
	</ul>
	<div class="tabs__content">
	  <router-outlet></router-outlet>
	</div>` //,
    //styleUrls: [ './tabs.less' ]
    ,
    standalone: false
} )

export class Tabs {
	@Input() tabItems : Tab[] = [];
	@Input() highlightSelectedTab : boolean = false;

	constructor ( private router : Router, private ref : ChangeDetectorRef ) {

	}

	needToHilightAvtiveTab ( url ) {
		return this.router.url == url
			&& this.highlightSelectedTab === true;
	}
}

export class Tab {
	constructor ( public tabTitle : string, public url : string ) {
	}
}

@NgModule( {
	imports: [ CommonModule, RouterModule ],
	exports: [ Tabs ],
	declarations: [ Tabs ]
} )
export class TabsModule { }

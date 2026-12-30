import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';

@Component( {
    selector: '[textInputStyle]',
    template: '<ng-content></ng-content>',
    styleUrls: ['./textinput.less'],
    standalone: false
} )

export class TextInputStyle {
}

@NgModule( {
	imports: [ CommonModule ],
	exports: [ TextInputStyle ],
	declarations: [ TextInputStyle ]
} )
export class TextInputStyleModule { }

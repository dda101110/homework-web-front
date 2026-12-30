import { Component, ViewChild } from '@angular/core';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';
import { PageTemplateComponent } from './page-template.component';

@Component( {
	template : '',
	standalone : false
} )
export class BasePageComponent {
	public leftColumnBlocksForDesktop : Array<ComponentData> = [];
	public topRightColumnBlocksForDesktop : Array<ComponentData> = [];
	public rightColumnBlocksForDesktop : Array<ComponentData> = [];
	public blocksForMobile : Array<ComponentData> = [];

	@ViewChild( 'pageTemplate' ) pageTemplate : PageTemplateComponent;
}

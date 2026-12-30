/* eslint-disable @typescript-eslint/no-explicit-any */
import { Type } from '@angular/core';

export class ComponentData {
	ComponentType : Type<any>;
	Model : any;

	constructor( componentType : Type<any>, model : any = null ) {
		this.ComponentType = componentType;
		this.Model = model;
	}
}

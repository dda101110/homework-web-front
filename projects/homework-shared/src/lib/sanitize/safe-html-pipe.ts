import { DomSanitizer } from '@angular/platform-browser'
import { PipeTransform, Pipe, NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';

@Pipe( {
    name: 'safeHtml',
    standalone: false
} )
export class SafeHtmlPipe implements PipeTransform {
	constructor ( private sanitized: DomSanitizer ) { }
	transform( value ) {
		return this.sanitized.bypassSecurityTrustHtml( value );
	}
}

@NgModule({
	imports: [CommonModule],
	exports: [SafeHtmlPipe],
	declarations: [SafeHtmlPipe]
} )
export class SanitizeModule { }
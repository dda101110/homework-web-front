import { Component } from '@angular/core';
import { BitrateOptions } from '@videogular/ngx-videogular/core';

@Component( {
	selector : 'app-onboarding-starting-info',
	templateUrl : './starting-info.component.html',
	styleUrls : [
		'./starting-info.component.less'
	],
	standalone : false
} )
export class StartingInfoComponent {
	bitrates : BitrateOptions[] = [
		{
			label : '1080p',
			qualityIndex : 0,
			width : 0,
			height : 1080,
			bitrate : 0,
			mediaType : ''
		},
		{
			label : '720p',
			qualityIndex : 1,
			width : 0,
			height : 720,
			bitrate : 0,
			mediaType : ''
		},
		{
			label : '480p',
			qualityIndex : 2,
			width : 0,
			height : 480,
			bitrate : 0,
			mediaType : ''
		},	
	];

	constructor() {
		this.setVideoPath( 1080 );
	}

	videoPath : string;

	setVideoPath( height : number ) : void {
		this.videoPath = `content/videos/onboarding/${ height }p.m3u8`;
	}

	bitrateChange( $event : BitrateOptions ) : void {
		this.setVideoPath( $event.height );
	}
}
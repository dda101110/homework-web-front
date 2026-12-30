import { Component } from '@angular/core';
import { BusyModel, ChangeNotificationSettingModel, NotificationType, ProfileService, SettingsModel } from '../../../api-service/api-service';

@Component( {
	selector : 'app-personal-data-settings',
	templateUrl : './personal-data-settings.component.html',
	styleUrls : [
		'./personal-data-settings.component.less'
	],
	standalone : false
} )
export class PersonalDataSettingsComponent {
	model : SettingsModel = new SettingsModel();
	tomorrowDate : Date;
	constructor( private apiService : ProfileService ) {
		const tomorrow : Date = new Date();
		tomorrow.setDate( new Date().getDate() + 1 );
		this.tomorrowDate = tomorrow;
	}

	ngOnInit() : void {
		this.apiService.getNotificationSettings().subscribe( x => {
			this.model = x.value;
		} );
	}	

	toggleSendNews() : void {
		this.model.sendNews = !this.model.sendNews;
		this.updateNotificationSettings( NotificationType.News, this.model.sendNews );
	}

	toggleSendOrderNotifications() : void {
		this.model.sendOrderNotifications = !this.model.sendOrderNotifications;
		this.updateNotificationSettings( NotificationType.OrderNotifications, this.model.sendOrderNotifications );
	}

	toggleSendNewOrderNotifications() : void {
		this.model.sendNewOrderNotifications = !this.model.sendNewOrderNotifications;
		this.updateNotificationSettings( NotificationType.NewOrderNotifications, this.model.sendNewOrderNotifications );
	}
	
	toggleSendOrderSmsNotifications() : void {
		this.model.sendOrderSmsNotifications = !this.model.sendOrderSmsNotifications;
		this.updateNotificationSettings( NotificationType.OrderSmsNotifications, this.model.sendOrderSmsNotifications );
	}	

	toggleTelegramBot() : void {
		this.model.telegramBotDisabled = !this.model.telegramBotDisabled;
		this.updateNotificationSettings( NotificationType.TelegramBotDisabled, this.model.telegramBotDisabled );
	}

	updateNotificationSettings( type : number, send : boolean ) : void {
		const model : ChangeNotificationSettingModel = new ChangeNotificationSettingModel();
		model.type = type;
		model.value = send;
		this.apiService.updateNotificationSetting( model ).subscribe();
	}

	toggleIsBusy() : void {
		this.model.isBusy = !this.model.isBusy;
		this.apiService.toggleBusyButton().subscribe();

		if( !this.model.isBusy )
			this.model.busyTo = null;
	}

	setBusyDate( busyTo : Date ) : void {
		if( !this.model.isBusy )
			this.model.isBusy = true;

		const model : BusyModel = new BusyModel();
		model.busyTo = busyTo;
		this.apiService.updateBusyDate( model ).subscribe();
	}
}

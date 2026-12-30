import { NgModule } from '@angular/core';
import { BannersService, DocumentationService, OrderCreationService, OrderDetailsService, OrderMessagesService, OrdersService, PaymentService } from '../api-service/api-service';

@NgModule( {
	imports: [		
	],
	providers: [
		OrdersService,
		OrderMessagesService,
		OrderDetailsService,
		DocumentationService,
		BannersService,
		PaymentService,
		OrderCreationService
	]
} )
export class ApiServicesModule {
}

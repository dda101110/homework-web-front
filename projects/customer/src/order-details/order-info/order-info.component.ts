import { Component, ComponentRef, OnDestroy, ViewChild, ViewContainerRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Fileuploader, GlobalEventService, Subscriber } from 'homework-shared';
import { ReplaySubject, Subscription } from 'rxjs';
import { first } from 'rxjs/operators';
import { AdjustmentsComponent } from '../../adjustments/root/adjustments.component';
import { AdjustmentsClientService } from '../../adjustments/service/adjustments-client-service';
import { ApiResponseStatus, BonusModel, BonusesService, ConfirmEmailInfo, EditOrderModel, OrderDetailsModel, OrderStateForCustomer, PayOrderModel, PaymentInfoModel, PaymentService, WorkTypeEnum } from '../../api-service/api-service';
import { UrlService } from '../../core/services/url-service';
import { PhonePopupService } from '../../marketing/services/phone-popup-service';
import { OrderEstimationComponent } from '../../order-estimation/root/root.component';
import { ChangeEmailPopupComponent } from '../../profile/change-email-popup/change-email-popup.component';
import { EditOrderPopupComponent } from '../edit-order-popup/edit-order-popup.component';
import { EditOrderFieldEnum } from '../models/editorderfield.enum';
import { OrderDetailsClientService } from '../services/order-details.service';
import { TelegramPopupComponent } from '../telegram-popup/telegram-popup.component';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { AppCacheService } from '../../app/services/app-cache-service';
import { BonusesPopupComponent } from '../../app/bonuses/bonuses-popup/bonuses-popup.component';
import { AmountPopupComponent } from '../../app/bonuses/amount-popup/amount-popup.component';
import { AdditionalServicesPopupComponent } from '../../payment/additional-services-popup/additional-services-popup.component';
import { OrderProcessingPopupComponent } from '../order-processing-popup/order-processing-popup';

@Component( {
	selector : 'order-info',
	templateUrl : './order-info.html',
	styleUrls : ['./order-info.component.less'],
	standalone : false
} )
export class OrderInfoComponent implements OnDestroy {
	orderDetails : OrderDetailsModel = new OrderDetailsModel();
	paymentData : PaymentInfoModel = new PaymentInfoModel();
	debtTotal : number = 0;
	debtPrepay : number = 0;
	payOrderModel : PayOrderModel = new PayOrderModel();
	bonusesModel : BonusModel[] = [];

	fieldEnum : typeof EditOrderFieldEnum = EditOrderFieldEnum;
	OrderStateForCustomer : typeof OrderStateForCustomer = OrderStateForCustomer;

	@ViewChild( 'editOrderPopupContainer', { read : ViewContainerRef } ) container;
	@ViewChild( 'estimateOrderPopupContainer', { read : ViewContainerRef } ) estimateContainer;
	@ViewChild( 'adjustmentsPopupContainer', { read : ViewContainerRef } ) adjustmentsContainer;
	@ViewChild( 'paymentPopupContainer', { read : ViewContainerRef } ) paymentContainer;
	@ViewChild( 'bonusPopupContainer', { read : ViewContainerRef } ) bonusContainer;
	@ViewChild( 'financePopupContainer', { read : ViewContainerRef } ) amountContainer;
	@ViewChild( 'additionalServicesPopupContainer', { read : ViewContainerRef } ) additionalContainer;
	@ViewChild( 'phonePopupContainer', { read : ViewContainerRef } ) phoneContainer;
	
	paymentColor : string = '#ff0';

	isExpanded : boolean = true;

	@ViewChild( 'files' ) files : Fileuploader;
	sendFileForm : FormGroup;

	orderId : number;
	isDesktop : boolean = false;
	isIosMobileApp : boolean = false;

	useAccountAmount : boolean = false;
	useBonusCoupon : boolean = false;
	displayAgreementError : boolean = false;
	amount : string;
	accountAmount : number;
	selectedBonus : BonusModel;
	bonusComponentRef : ComponentRef<BonusesPopupComponent>;
	amountComponentRef : ComponentRef<AmountPopupComponent>;
	orderProcessingPopupComponentRef : ComponentRef<OrderProcessingPopupComponent>;

	updateInProcess : boolean = false;
	estimatePopupCloseSubscription : Subscriber;
	fileUploadCompletedSubscription : Subscriber;
	selectBonusSubscriptions : Subscriber;
	selectAmountSubscriptions : Subscriber;

	canApplyBonusCoupon : boolean;

	constructor( private service : OrderDetailsClientService,
		private eventService : GlobalEventService,
		private router : Router,
		private paymentService : PaymentService,
		private adjustmentsService : AdjustmentsClientService,
		private urlService : UrlService,
		private phonePopupService : PhonePopupService,
		private isDesktopService : IsDesktopService,
		private appCache : AppCacheService,
		private bonusesService : BonusesService,
	) {
		this.sendFileForm = new FormGroup( {
			files : new FormControl()
		} );

		this.appCache.isIosMobileApp.subscribe( x => {
			this.isIosMobileApp = x;
		} );

		this.appCache.amount.subscribe( x => {
			this.amount = x;
		} );
	}

	getOriginalityString() : string {
		return this.orderDetails.requiredOriginality == null ?
			'не указана'
			: this.service.getPlagiarismCheckTypeName( this.orderDetails.requiredOriginality.type ) + ' ' + this.orderDetails.requiredOriginality.requiredOriginality;
	}

	private paymentDataIsLoaded = new ReplaySubject<boolean>( 1 );

	private subjectSubscription$ : Subscription;
	private subjectPaymentSubscription$ : Subscription;
	private subjectOrderIdSubscription$ : Subscription;
	private subjectIsDesktopSubscription$ : Subscription;
	private subjectUpdateInProcessSubscription$ : Subscription;
	private paymentPopupSubscription$ : Subscription;

	ngOnInit() : void {
		this.subjectSubscription$ = this.service.subjectOrderModel.subscribe( order => {
			this.fillOrderData( order );
		} );

		this.subjectPaymentSubscription$ = this.service.subjectPaymentModel.subscribe( x => {
			this.fillPaymentData( x );
		} );

		this.subjectOrderIdSubscription$ = this.service.subjectOrderId.subscribe( x => {
			this.orderId = x;
		} );

		this.subjectIsDesktopSubscription$ = this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.estimatePopupCloseSubscription = this.eventService.subscribe( 'estimate-popup-close', hasMark => {
			if( hasMark ) {
				this.orderDetails.showEstimateButton = false;
			}
		} );

		this.subjectUpdateInProcessSubscription$ = this.service.subjectUpdateInProcess.subscribe( x => {
			this.updateInProcess = x;
		} );

		this.selectBonusSubscriptions = this.eventService.subscribe( 'selectBonus', model => {
			this.selectedBonus = model as BonusModel;
			this.updateBonusCouponUsage( true );
			this.bonusComponentRef.instance.displayPopup = false;
		} );

		this.selectAmountSubscriptions = this.eventService.subscribe( 'selectAmount', model => {
			this.accountAmount = model as number;
			this.updateAccountAmount( true );
			this.amountComponentRef.instance.displayPopup = false;
		} );
	}

	ngOnDestroy() : void {
		this.subjectSubscription$.unsubscribe();
		this.subjectPaymentSubscription$.unsubscribe();
		this.subjectOrderIdSubscription$.unsubscribe();
		this.subjectIsDesktopSubscription$.unsubscribe();
		this.subjectUpdateInProcessSubscription$.unsubscribe();
		if( this.paymentPopupSubscription$ ) {
			this.paymentPopupSubscription$.unsubscribe();
		}
		this.eventService.unsubscribe( this.estimatePopupCloseSubscription );
		this.eventService.unsubscribe( this.fileUploadCompletedSubscription );
		this.eventService.unsubscribe( this.selectBonusSubscriptions );
		this.eventService.unsubscribe( this.selectAmountSubscriptions );
	}

	fillOrderData( order : OrderDetailsModel ) : void {
		this.orderDetails = order;
		this.isExpanded = order.state == OrderStateForCustomer.UnderConsideration;
		this.canApplyBonusCoupon = order.state == OrderStateForCustomer.WaitingForPayment || order.workTypeEnum == WorkTypeEnum.FinishedWork;

		if( this.canApplyBonusCoupon || order.state == OrderStateForCustomer.UnderConsideration )
		{
			this.bonusesService.getBonuses( this.orderId ).subscribe( x => 
			{
				this.bonusesModel = x;
			} );
		}
	}

	fillPaymentData( data : PaymentInfoModel ) : void {
		this.paymentData = data;
		this.paymentDataIsLoaded.next( true );

		if( !this.orderId )
			return;

		this.updatePayOrderModel( data.payOrderModel );
	}

	updatePayOrderModel( orderModel : PayOrderModel ) : void {
		this.payOrderModel = orderModel;
		this.debtTotal = this.calculatePriceToPay( false );
		this.debtPrepay = this.calculatePriceToPay( true );
	}

	downloadFile( id : number ) : void {
		this.service.downloadFile( id );
	}

	changeTab() : void {
		let params : object = {};

		if( this.urlService.hasQueryParam( 'insertFirstMessageText' ) ) {
			params = { queryParams : { insertFirstMessageText : 'true' } };
		}

		this.router.navigate( [ 'chat', this.orderId ],	params );
	}

	toggleExpanded() : void {
		this.isExpanded = !this.isExpanded;
	}

	toggleAgree() : void {
		this.service.setAgreement( this.orderId, !this.paymentData.payOrderModel.agreeToAgreement ).subscribe( x => {
			this.paymentData.payOrderModel.agreeToAgreement = x.value;
		} );
	}

	get showPrepay() : boolean {
		return this.paymentData.debt > 0 && this.paymentData.price > 0 && this.payOrderModel.showPrepayment && this.orderDetails.state != OrderStateForCustomer.UnderConsideration;
	}

	get showPay() : boolean {
		return !this.isIosMobileApp && this.paymentData.debt > 0 && !this.payOrderModel.showPrepayment;
	}

	showEditPopup( type : number ) : void {
		const model : EditOrderModel = this.service.getEditFormModel( type );

		if( !model )
			return;

		this.container.clear();

		const componentRef : ComponentRef<EditOrderPopupComponent> = this.container.createComponent( EditOrderPopupComponent );
		componentRef.instance.displayPopup = true;
		componentRef.instance.model = model;

		componentRef.instance.field = type;
	}

	openEditPopup( type : number ) : void {
		this.afterUpdate( () => {
			if( this.orderDetails.state != OrderStateForCustomer.UnderConsideration )
				return;
		
			this.showEditPopup( type );
		} );
	}

	afterUpdate( callback : () => void ) : void {
		const subscription : Subscription = this.service.subjectUpdateInProcess.subscribe( updateInProcess => {
			if( !updateInProcess
				&& this.orderDetails.state ) {
				callback();
				subscription.unsubscribe();
			}
		} );
	}

	ngAfterViewInit() : void {
		this.uploadFile();

		if( this.urlService.hasQueryParam( 'openChat' )
			|| this.urlService.hasQueryParam( 'openChatForMobileApp' ) ) {
			this.isDesktopService.subjectIsDesktop.pipe( first() ).subscribe( isDesktop => {
				if( !isDesktop )
					this.changeTab();
			} );
		}

		if( this.urlService.hasQueryParam( 'feedbackPopup' ) ) {
			this.afterUpdate( () => {
				if( this.orderDetails.showEstimateButton )
					this.estimateOrder();
			} );
		}

		if( this.urlService.hasQueryParam( 'changePeriodPopup' ) ) {
			this.openEditPopup( EditOrderFieldEnum.Date );
		}

		if( this.urlService.hasQueryParam( 'requirementsPopup' ) ) {
			this.openEditPopup( EditOrderFieldEnum.Requirements );
		}

		this.tryShowPaymentStatusPopup();
		this.phonePopupService.openPhonePopup( this.paymentContainer );
		this.tryShowTelegramPopup();
	}

	tryShowTelegramPopup() : void {
		if( !this.urlService.hasQueryParam( 'showTelegramPromt' ) )
			return;

		this.afterUpdate( () => {
			this.paymentContainer.clear();

			const telegramPopupComponentRef : ComponentRef<TelegramPopupComponent> = this.paymentContainer.createComponent( TelegramPopupComponent );
			telegramPopupComponentRef.instance.displayPopup = true;
			telegramPopupComponentRef.instance.telegramLink = this.orderDetails.telegramLink;
		} );
	}

	tryShowPaymentStatusPopup() : void {
		const isPayedQuery : string = this.urlService.getQueryParam( 'isPayed' );
		let isPayed : boolean | null = null;
		
		if( isPayedQuery == 'true' )
			isPayed = true;
		else if( isPayedQuery == 'false' )
			isPayed = false;

		if( isPayed == null )
			return;

		const paymentStatusInfo : ConfirmEmailInfo = new ConfirmEmailInfo();

		if( isPayed ) {
			paymentStatusInfo.infoText = 'Ваш заказ успешно оплачен.';
			paymentStatusInfo.text = 'Не волнуйтесь, если статус заказа пока не изменился.';
		}
		else {
			paymentStatusInfo.infoText = 'При оплате заказа что-то пошло не так.';
			paymentStatusInfo.text = 'Для разрешения вопроса, свяжитесь с менеджером в чате.';
		}

		this.paymentContainer.clear();

		const paymentStatusComponentRef : ComponentRef<ChangeEmailPopupComponent> = this.paymentContainer.createComponent( ChangeEmailPopupComponent );
		paymentStatusComponentRef.instance.title = 'Оплата';
		paymentStatusComponentRef.instance.confirmEmailInfo = paymentStatusInfo;
		
		if( isPayed ) {
			paymentStatusComponentRef.instance.buttonText = 'Отлично';
		}
		else {
			paymentStatusComponentRef.instance.success = false;
		}
		
		paymentStatusComponentRef.instance.displayPopup = true;
	}

	uploadFile() : void {
		this.fileUploadCompletedSubscription = this.eventService.subscribe( 'file-upload-completed', x => {
			if( x[0] !== 'order-info-file-uploader' )
				return;
			
			this.service.saveFileToAuthor( String( x[1] ) ).subscribe( y => {
				if( y.status != ApiResponseStatus.Ok )
					return;

				this.service.QueryOrderDetails( this.orderId );
				this.files.reset();

				if( !this.isDesktop )
					return;

				this.service.queryNewChatMessages();
			} );
		} );
	}

	estimateOrder() : void {
		this.estimateContainer.clear();
		const componentRef : ComponentRef<OrderEstimationComponent> = this.estimateContainer.createComponent( OrderEstimationComponent );
		componentRef.instance.displayPopup = true;
		componentRef.instance.orderRingUpId = this.orderDetails.orderRingUpId;
		componentRef.instance.firstOrder = this.orderDetails.firstOrder;
		componentRef.instance.estimateOnlyQulityAndfeedback = this.orderDetails.estimateOnlyQulityAndfeedback;
	}

	claim() : void {
		this.router.navigate( [ 'claim', this.orderId ] );
	}

	showAmountPopup() : void {
		this.amountContainer.clear();

		this.amountComponentRef = this.amountContainer.createComponent( AmountPopupComponent );
		this.amountComponentRef.instance.displayPopup = true;
		this.amountComponentRef.instance.amount = +( this.amount.replace( / /g, '' ) );
		this.amountComponentRef.instance.maxAmount = this.debtTotal > this.amountComponentRef.instance.amount ? this.amountComponentRef.instance.amount : this.debtTotal;
	}

	showBonusPopup( showAccept : boolean ) : void {
		this.bonusContainer.clear();

		this.bonusComponentRef = this.bonusContainer.createComponent( BonusesPopupComponent );
		this.bonusComponentRef.instance.elementId = 'bonusesForOrder';
		this.bonusComponentRef.instance.orderId = this.orderId;
		this.bonusComponentRef.instance.showAccept = showAccept;
		this.bonusComponentRef.instance.displayPopup = true;
	}

	showAdditionalPopup( isPrepay : boolean ) : void {
		this.additionalContainer.clear();

		if( this.paymentData.payOrderModel.agreeToAgreement )
		{
			const additionalComponentRef : ComponentRef<AdditionalServicesPopupComponent> = this.additionalContainer.createComponent( AdditionalServicesPopupComponent );
			additionalComponentRef.instance.orderId = this.orderId;
			additionalComponentRef.instance.Model = this.payOrderModel;
			additionalComponentRef.instance.selectedBonus = this.selectedBonus;
			additionalComponentRef.instance.isPrepayment = isPrepay;
			additionalComponentRef.instance.accountAmount = this.accountAmount;
			additionalComponentRef.instance.useAccountAmount = this.useAccountAmount;
			additionalComponentRef.instance.useBonusCoupon = this.useBonusCoupon;
			additionalComponentRef.instance.paymentMethodStep = this.paymentData.prepaymentPayed > 0;
			additionalComponentRef.instance.displayPopup = true;
			this.paymentService.writeToAutditPopupOpen( this.orderId ).subscribe( () => { } );
		}
		else {
			this.displayAgreementError = true;
		}
	}

	updateBonusCouponUsage( value : boolean ) : void {
		this.useBonusCoupon = value;

		this.debtTotal = this.calculatePriceToPay( false );
	}

	updateAccountAmount( value : boolean ) : void {
		this.useAccountAmount = value;

		this.debtTotal = this.calculatePriceToPay( false );
	}

	private calculatePriceToPay( isPrepay : boolean ) : number {
		let price : number = isPrepay ? this.payOrderModel.debtToMinPrepayment : this.payOrderModel.debt;

		if( this.useBonusCoupon == true && !isPrepay ) {
			price -= this.selectedBonus.bonusCouponAmoutToReserve;
		}

		if( this.useAccountAmount )
			price -= this.accountAmount;

		return price <= 0 ? 0 : price;
	}

	openTg() : void {
		window.open( this.orderDetails.telegramLink, '_blank' );
	}

	async showAdjustmentsPopup( isQuestion : boolean ) : Promise<void> {
		this.adjustmentsService.changeStep( 1 );
		this.adjustmentsContainer.clear();

		const adjustmentsComponentRef : ComponentRef<AdjustmentsComponent> = this.adjustmentsContainer.createComponent( AdjustmentsComponent );
		adjustmentsComponentRef.instance.displayPopup = true;

		if( this.orderDetails.showOnlyAdjustmentsQuestion )
		{
			adjustmentsComponentRef.instance.disableAdjustments();
			return;
		}

		if( !isQuestion )
			adjustmentsComponentRef.instance.moveToAdjustments();
	}

	getPriceDescription() : string {
		if( !this.isEmpty( this.paymentData.discountValidTill ) )
			return 'Цена по акции до ' + this.paymentData.discountValidTill;
		
		if( !this.isEmpty( this.paymentData.promocode?.validTill ) )
			return 'Цена с промокодом до ' + this.paymentData.promocode.validTill;

		return 'С учетом скидки';
	}

	isEmpty( str : string ) : boolean {
		return ( !str || str.length === 0 );
	}

	openEtxtReport( reportId : number ) : void {
		const url : string = this.router.serializeUrl(
			this.router.createUrlTree( [`/customer/etxt-report/${reportId}`] ) );

		window.open( url, '_blank' );
	}

	showOrderProcessingPopup() : void {
		this.orderProcessingPopupComponentRef = this.bonusContainer.createComponent( OrderProcessingPopupComponent );
		this.orderProcessingPopupComponentRef.instance.displayPopup = true;
	}
}
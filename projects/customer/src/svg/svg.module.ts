import { NgModule, LOCALE_ID } from '@angular/core';
import { PathLocationStrategy, LocationStrategy, CommonModule } from '@angular/common';
import { SvgLogout } from './logout/logout.component';
import { SvgGooglePlay } from './googleplay/googleplay.component';
import { SvgTgLogo } from './tglogo/tglogo.component';
import { SvgVkLogo } from './vklogo/vklogo.component';
import { SvgClip } from './clip/clip.component';
import { SvgChat } from './chat/chat.component';
import { SvgUpload } from './upload/upload.component';
import { SvgWhatsappLogo } from './whatsapp/whatsapp.component';
import { SvgMasterCard } from './master-card/master-card.component';
import { SvgVisa } from './visa/visa.component';
import { SvgMir } from './mir/mir.component';
import { SvgYoomoney } from './yoomoney/yoomoney.component';
import { SvgInfoLogo } from './info/info.component';
import { SvgPhone } from './phone/phone.component';
import { SvgLoading } from './loading/loading.component';
import { SvgPromocode } from './promocode/promocode.component';
import { SvgCopyButton } from './copy-button/copy-button.component';
import { SvgSocialOk } from './social-ok/social-ok.component';
import { SvgEmail } from './email/email.component';
import { SvgSms } from './sms/sms.component';
import { SvgFire } from './fire/fire.component';
import { SvgCalendar } from './calendar/calendar.component';
import { SvgOrdersList } from './orders-list/orders-list';
import { SvgEarnMoney } from './earn-money/earn-money';
import { SvgInformation } from './information/information';
import { SvgNewOrder } from './new-order/new-order';
import { SvgServicesAndPromotions } from './services-and-promotions/services-and-promotions';
import { SvgMirAccept } from './mir-accept/mir-accept.component';
import { SvgNonAi } from './non-ai/non-ai.component';

@NgModule( {
	imports : [
		CommonModule
	],
	declarations : [
		SvgLogout,
		SvgGooglePlay,
		SvgTgLogo,
		SvgVkLogo,
		SvgClip,
		SvgChat,
		SvgCalendar,
		SvgWhatsappLogo,
		SvgInfoLogo,
		SvgUpload,
		SvgMasterCard,
		SvgMir,
		SvgMirAccept,
		SvgVisa,
		SvgYoomoney,
		SvgPhone,
		SvgLoading,
		SvgPromocode,
		SvgCopyButton,
		SvgSocialOk,
		SvgEmail,
		SvgSms,
		SvgFire,
		SvgOrdersList,
		SvgEarnMoney,
		SvgInformation,
		SvgNewOrder,
		SvgServicesAndPromotions,
		SvgNonAi,
	],
	exports : [
		SvgLogout,
		SvgGooglePlay,
		SvgTgLogo,
		SvgVkLogo,
		SvgClip,
		SvgChat,
		SvgCalendar,
		SvgWhatsappLogo,
		SvgInfoLogo,
		SvgUpload,
		SvgMasterCard,
		SvgMir,
		SvgMirAccept,
		SvgVisa,
		SvgYoomoney,
		SvgPhone,
		SvgLoading,
		SvgPromocode,
		SvgCopyButton,
		SvgSocialOk,
		SvgEmail,
		SvgSms,
		SvgFire,
		SvgOrdersList,
		SvgEarnMoney,
		SvgInformation,
		SvgNewOrder,
		SvgServicesAndPromotions,
		SvgNonAi,
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
	]
} )
export class SvgModule { }

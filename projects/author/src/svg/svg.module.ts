import { NgModule, LOCALE_ID } from '@angular/core';
import { PathLocationStrategy, LocationStrategy, CommonModule } from '@angular/common';
import { SvgNotifications } from './notifications/notifications.component';
import { SvgSearch } from './search/search.component';
import { SvgCalendar } from './calendar/calendar.component';
import { SvgOrdersList } from './orders-list/orders-list';
import { SvgAuction } from './auction/auction.component';
import { SvgInfo } from './info/info.component';
import { SvgFeed } from './feed/feed.component';
import { SvgCash } from './cash/cash.component';
import { SvgFaq } from './faq/faq.component';
import { SvgFeedback } from './feedback/feedback.component';
import { SvgProfile } from './profile/profile.component';
import { SvgSettings } from './settings/settings.component';
import { SvgLogout } from './logout/logout';
import { SvgLike } from './like/like';
import { SvgActiveLike } from './like/active-like';
import { SvgDisLike } from './dislike/dislike';
import { SvgActiveDisLike } from './dislike/active-dislike';
import { SvgMessage } from './message/message';
import { SvgOrderDashboard } from './order-dashboard/order-dashboard.component';
import { SvgSuccess } from './success/success';
import { SvgWarning } from './warning/warning';
import { SvgPlay } from './play/play.component';
import { SvgCheck } from './check/check.component';
import { SvgSearchList } from './search-list/search-list.component';
import { SvgMail } from './mail/mail';
import { SvgPhone } from './phone/phone';
import { SvgPage } from './page/page.component';
import { SvgOriginality } from './originality/originality.component';
import { SvgFontParam } from './font-param/font-param.component';
import { SvgLoading } from './loading/loading.component';
import { SvgReminder } from './reminder/reminder';
import { SvgBidComponent } from './bid/bid.component';
import { SvgHide } from './hide/hide.component';
import { SvgBookmark } from './bookmark/bookmark.component';
import { SvgLoyalCustomer } from './loyal-customer/loyal-customer.component';
import { SvgHighPrice } from './high-price/high-price.component';

@NgModule( {
	imports : [
		CommonModule
	],
	declarations : [
		SvgNotifications,
		SvgSearch,
		SvgCalendar,
		SvgOrdersList,
		SvgAuction,
		SvgInfo,
		SvgFeed,
		SvgFaq,
		SvgCash,
		SvgFeedback,
		SvgProfile,
		SvgSettings,
		SvgLogout,
		SvgLike,
		SvgActiveLike,
		SvgDisLike,
		SvgActiveDisLike,
		SvgMessage,
		SvgOrderDashboard,
		SvgSuccess,
		SvgWarning,
		SvgPlay,
		SvgCheck,
		SvgSearchList,
		SvgPhone,
		SvgMail,
		SvgPage,
		SvgOriginality,
		SvgFontParam,
		SvgLoading,
		SvgReminder,
		SvgBidComponent,
		SvgHide,
		SvgBookmark,
		SvgLoyalCustomer,
		SvgHighPrice
	],
	exports : [
		SvgNotifications,
		SvgSearch,
		SvgCalendar,
		SvgOrdersList,
		SvgAuction,
		SvgInfo,
		SvgFeed,
		SvgFaq,
		SvgCash,
		SvgFeedback,
		SvgProfile,
		SvgSettings,
		SvgLogout,
		SvgLike,
		SvgActiveLike,
		SvgDisLike,
		SvgActiveDisLike,
		SvgMessage,
		SvgOrderDashboard,
		SvgSuccess,
		SvgWarning,
		SvgPlay,
		SvgCheck,
		SvgSearchList,
		SvgPhone,
		SvgMail,
		SvgPage,
		SvgOriginality,
		SvgFontParam,
		SvgLoading,
		SvgReminder,
		SvgBidComponent,
		SvgHide,
		SvgBookmark,
		SvgLoyalCustomer,
		SvgHighPrice
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
	]
} )
export class SvgModule {}

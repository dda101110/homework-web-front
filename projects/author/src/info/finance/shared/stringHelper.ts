export class StringHelper {
	public static getPenaltiesWithoutPayoutsDescription( description: string, orderId: number, orderNumber: number, orderNumberWithOffice: string ): string {
		return description
			.replace( '№ ', '' )
			.replace( orderNumberWithOffice, `<a href='orders/${ orderId }'>№${ orderNumber }</a>` );
	}
}
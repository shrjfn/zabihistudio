<?php
/**
 * Small template helpers.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

/**
 * Inline SVG icons (decorative).
 *
 * @param string $name search|account|bag.
 * @return string
 */
function zabihi_icon( $name ) {
	$icons = array(
		'search' => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="1.2"/></svg>',
		'account' => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.5 21c.6-4.2 3.6-6.5 7.5-6.5s6.9 2.3 7.5 6.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
		'bag'    => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 8h14l-1 13H6L5 8Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
	);
	return isset( $icons[ $name ] ) ? $icons[ $name ] : '';
}

/**
 * Logo: the custom logo if one is set, otherwise the typographic wordmark.
 */
function zabihi_logo() {
	if ( has_custom_logo() ) {
		the_custom_logo();
		return;
	}
	printf(
		'<a class="logo" href="%1$s" rel="home" aria-label="%2$s">ZABIHI<span class="logo__sub" aria-hidden="true">STUDIO</span></a>',
		esc_url( zabihi_home_url() ),
		esc_attr( get_bloginfo( 'name' ) )
	);
}

/**
 * Menu fallback when no "Primary menu" is assigned: shop + product categories + pages.
 */
function zabihi_menu_fallback() {
	echo '<ul class="menu-list">';
	if ( function_exists( 'wc_get_page_permalink' ) ) {
		printf( '<li><a href="%s">%s</a></li>', esc_url( wc_get_page_permalink( 'shop' ) ), esc_html__( 'Shop all', 'zabihi' ) );
		$cats = get_terms(
			array(
				'taxonomy'   => 'product_cat',
				'hide_empty' => true,
				'parent'     => 0,
				'exclude'    => array( (int) get_option( 'default_product_cat' ) ),
			)
		);
		if ( ! is_wp_error( $cats ) ) {
			foreach ( $cats as $cat ) {
				printf( '<li><a href="%s">%s</a></li>', esc_url( get_term_link( $cat ) ), esc_html( $cat->name ) );
			}
		}
	}
	wp_list_pages(
		array(
			'title_li' => '',
			'depth'    => 1,
			'exclude'  => function_exists( 'wc_get_page_id' ) ? implode( ',', array_filter( array( wc_get_page_id( 'cart' ), wc_get_page_id( 'checkout' ), wc_get_page_id( 'myaccount' ), wc_get_page_id( 'shop' ) ) ) ) : '',
		)
	);
	echo '</ul>';
}

/**
 * Toggle on product archives: one, two or four products per row.
 */
function zabihi_view_toggle() {
	?>
	<div class="view-toggle" role="group">
		<button type="button" data-view="1" aria-pressed="false">
			<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="1" y="1" width="9" height="14"/><rect x="12" y="1" width="3" height="4"/><rect x="12" y="6" width="3" height="4"/><rect x="12" y="11" width="3" height="4"/></svg>
			<span class="screen-reader-text"><?php esc_html_e( 'One per row', 'zabihi' ); ?></span>
		</button>
		<button type="button" data-view="2" aria-pressed="false">
			<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="1" y="1" width="6" height="14"/><rect x="9" y="1" width="6" height="14"/></svg>
			<span class="screen-reader-text"><?php esc_html_e( 'Two per row', 'zabihi' ); ?></span>
		</button>
		<button type="button" data-view="4" aria-pressed="false">
			<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="1" y="1" width="2" height="14"/><rect x="5" y="1" width="2" height="14"/><rect x="9" y="1" width="2" height="14"/><rect x="13" y="1" width="2" height="14"/></svg>
			<span class="screen-reader-text"><?php esc_html_e( 'Four per row', 'zabihi' ); ?></span>
		</button>
	</div>
	<?php
}

/**
 * Whether the current page is a WooCommerce utility page (cart, checkout, account).
 *
 * @return bool
 */
function zabihi_is_shop_utility_page() {
	return function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() );
}

/**
 * Whether the current page shows the log-in / create-account forms (woocommerce/myaccount/form-login.php).
 *
 * @return bool
 */
function zabihi_is_auth_page() {
	return function_exists( 'is_account_page' ) && is_account_page() && ! is_user_logged_in() && ! is_lost_password_page();
}

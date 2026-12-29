<?php
/**
 * Header: fixed bar with menu, wordmark, search, account and bag; plus the drawers.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
$zabihi_has_wc = class_exists( 'WooCommerce' );
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link screen-reader-text" href="#main"><?php esc_html_e( 'Skip to content', 'zabihi' ); ?></a>

<header class="site-header">
	<div class="site-header__start">
		<button class="menu-toggle" type="button" data-open="menu-drawer" aria-controls="menu-drawer" aria-expanded="false">
			<span class="burger" aria-hidden="true"></span>
			<span class="screen-reader-text"><?php esc_html_e( 'Menu', 'zabihi' ); ?></span>
		</button>
		<?php zabihi_logo(); ?>
		<?php
		// Inline links that take the menu button's place in the scrolled bar on wide screens.
		$zabihi_about = get_page_by_path( 'atelier' );
		if ( ! $zabihi_about ) {
			$zabihi_about = get_page_by_path( 'about' );
		}
		$zabihi_about = $zabihi_about ? get_permalink( $zabihi_about ) : zabihi_home_url();
		// Contact is a page of its own (slug: contact).
		$zabihi_contact = get_page_by_path( 'contact' );
		$zabihi_contact = $zabihi_contact ? get_permalink( $zabihi_contact ) : $zabihi_about . '#contact';
		$zabihi_shop    = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : zabihi_home_url();
		$zabihi_cat     = function ( $slug ) use ( $zabihi_shop ) {
			$term = get_term_by( 'slug', $slug, 'product_cat' );
			$link = $term ? get_term_link( $term ) : '';
			return $link && ! is_wp_error( $link ) ? $link : $zabihi_shop;
		};
		$zabihi_links = array(
			array( $zabihi_shop, __( 'New in', 'zabihi' ) ),
			array( $zabihi_cat( 'kaftans' ), __( 'Kaftans', 'zabihi' ) ),
			array( $zabihi_cat( 'capes' ), __( 'Capes', 'zabihi' ) ),
			array( $zabihi_about, __( 'About us', 'zabihi' ) ),
			array( $zabihi_contact, __( 'Contact', 'zabihi' ) ),
		);
		?>
		<nav class="header-nav" aria-label="<?php esc_attr_e( 'Menu', 'zabihi' ); ?>">
			<ul>
				<?php foreach ( $zabihi_links as $zabihi_link ) : ?>
					<li><a class="header-link" href="<?php echo esc_url( $zabihi_link[0] ); ?>"><?php echo esc_html( $zabihi_link[1] ); ?></a></li>
				<?php endforeach; ?>
			</ul>
		</nav>
	</div>
	<div class="site-header__end">
		<button class="search-trigger" type="button" data-open="search-panel" aria-controls="search-panel" aria-expanded="false">
			<span class="label"><?php esc_html_e( 'Search', 'zabihi' ); ?></span><?php echo zabihi_icon( 'search' ); // phpcs:ignore WordPress.Security.EscapeOutput -- static SVG. ?>
		</button>
		<?php if ( $zabihi_has_wc ) : ?>
			<?php $zabihi_account_label = is_user_logged_in() ? __( 'My account', 'zabihi' ) : __( 'Log in', 'zabihi' ); ?>
			<a class="header-link header-link--account" href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>" aria-label="<?php echo esc_attr( $zabihi_account_label ); ?>">
				<span class="label"><?php echo esc_html( $zabihi_account_label ); ?></span><?php echo zabihi_icon( 'account' ); // phpcs:ignore WordPress.Security.EscapeOutput -- static SVG. ?>
			</a>
			<a class="header-link bag-link" href="<?php echo esc_url( wc_get_cart_url() ); ?>" data-open="bag-drawer" aria-controls="bag-drawer" aria-expanded="false">
				<span class="label"><?php esc_html_e( 'Bag', 'zabihi' ); ?></span><?php echo zabihi_icon( 'bag' ); // phpcs:ignore WordPress.Security.EscapeOutput -- static SVG. ?>
				<?php echo zabihi_bag_count(); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in function. ?>
			</a>
		<?php endif; ?>
	</div>
</header>

<div class="overlay" aria-hidden="true"></div>

<aside id="menu-drawer" class="drawer drawer--start" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'Menu', 'zabihi' ); ?>" aria-hidden="true">
	<div class="drawer__head">
		<span class="ui"><?php esc_html_e( 'Menu', 'zabihi' ); ?></span>
		<button class="close-btn" type="button" data-close><span class="screen-reader-text"><?php esc_html_e( 'Close', 'zabihi' ); ?></span></button>
	</div>
	<div class="drawer__body">
		<nav aria-label="<?php esc_attr_e( 'Primary menu', 'zabihi' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'menu-list',
					'depth'          => 2,
					'fallback_cb'    => 'zabihi_menu_fallback',
				)
			);
			?>
		</nav>
		<?php if ( $zabihi_has_wc ) : ?>
			<div class="option-group">
				<span class="option-group__label ui"><?php esc_html_e( 'My account', 'zabihi' ); ?></span>
				<ul class="option-list">
					<?php if ( is_user_logged_in() ) : ?>
						<li><a href="<?php echo esc_url( wc_get_account_endpoint_url( 'orders' ) ); ?>"><?php esc_html_e( 'Orders', 'zabihi' ); ?></a></li>
						<li><a href="<?php echo esc_url( wc_get_account_endpoint_url( 'edit-account' ) ); ?>"><?php esc_html_e( 'Account details', 'zabihi' ); ?></a></li>
						<li><a href="<?php echo esc_url( wc_logout_url() ); ?>"><?php esc_html_e( 'Log out', 'zabihi' ); ?></a></li>
					<?php else : ?>
						<li><a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>"><?php esc_html_e( 'Log in', 'zabihi' ); ?></a></li>
						<?php if ( 'yes' === get_option( 'woocommerce_enable_myaccount_registration' ) ) : ?>
							<li><a href="<?php echo esc_url( add_query_arg( 'view', 'register', wc_get_page_permalink( 'myaccount' ) ) ); ?>"><?php esc_html_e( 'Create account', 'zabihi' ); ?></a></li>
						<?php endif; ?>
					<?php endif; ?>
				</ul>
			</div>
		<?php endif; ?>
		<?php if ( count( zabihi_languages() ) > 1 ) : ?>
			<div class="option-group">
				<span class="option-group__label ui"><?php esc_html_e( 'Language', 'zabihi' ); ?></span>
				<?php zabihi_language_switcher( 'names' ); ?>
			</div>
		<?php endif; ?>
		<?php if ( zabihi_has_currency_switcher() ) : ?>
			<div class="option-group">
				<span class="option-group__label ui"><?php esc_html_e( 'Currency', 'zabihi' ); ?></span>
				<?php zabihi_currency_switcher(); ?>
			</div>
		<?php endif; ?>
	</div>
</aside>

<?php if ( $zabihi_has_wc ) : ?>
<aside id="bag-drawer" class="drawer drawer--end" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'Shopping bag', 'zabihi' ); ?>" aria-hidden="true">
	<div class="drawer__head">
		<span class="ui"><?php esc_html_e( 'Shopping bag', 'zabihi' ); ?></span>
		<button class="close-btn" type="button" data-close><span class="screen-reader-text"><?php esc_html_e( 'Close', 'zabihi' ); ?></span></button>
	</div>
	<div class="drawer__body">
		<div class="widget_shopping_cart_content"><?php woocommerce_mini_cart(); ?></div>
	</div>
</aside>
<?php endif; ?>

<div id="search-panel" class="search-panel" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'Search', 'zabihi' ); ?>" aria-hidden="true">
	<?php get_search_form(); ?>
	<?php if ( class_exists( 'WooCommerce' ) ) : ?>
		<ul class="search-results" data-endpoint="<?php echo esc_url( rest_url( 'wc/store/v1/products' ) ); ?>" data-empty="<?php esc_attr_e( 'No products found.', 'zabihi' ); ?>"></ul>
	<?php endif; ?>
</div>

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
<div class="announce"><?php esc_html_e( 'Delivery to France and the United Arab Emirates.', 'zabihi' ); ?></div>

<header class="site-header">
	<div class="site-header__start">
		<button class="menu-toggle" type="button" data-open="menu-drawer" aria-controls="menu-drawer" aria-expanded="false">
			<span class="burger" aria-hidden="true"></span>
			<span class="screen-reader-text"><?php esc_html_e( 'Menu', 'zabihi' ); ?></span>
		</button>
		<nav class="header-nav" aria-label="<?php esc_attr_e( 'Primary menu', 'zabihi' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'container'      => false,
					'depth'          => 1,
					'fallback_cb'    => 'zabihi_menu_fallback',
				)
			);
			?>
		</nav>
	</div>
	<?php zabihi_logo(); ?>
	<div class="site-header__end">
		<button class="search-trigger" type="button" data-open="search-panel" aria-controls="search-panel" aria-expanded="false">
			<span class="label"><?php esc_html_e( 'Search', 'zabihi' ); ?></span><?php echo zabihi_icon( 'search' ); // phpcs:ignore WordPress.Security.EscapeOutput -- static SVG. ?>
		</button>
		<?php zabihi_language_switcher( 'codes', 'lang-inline' ); ?>
		<?php if ( $zabihi_has_wc ) : ?>
			<a class="header-link header-link--account" href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>">
				<?php is_user_logged_in() ? esc_html_e( 'My account', 'zabihi' ) : esc_html_e( 'Log in', 'zabihi' ); ?>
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
	<button class="close-btn search-panel__close" type="button" data-close><span class="screen-reader-text"><?php esc_html_e( 'Close', 'zabihi' ); ?></span></button>
	<?php get_search_form(); ?>
</div>

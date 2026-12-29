<?php
/**
 * WooCommerce integration.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( 'WooCommerce' ) ) {
	return;
}

/**
 * Theme support. No zoom/lightbox/slider: the gallery is a stack of large images
 * (see woocommerce/single-product/product-image.php).
 */
function zabihi_woocommerce_setup() {
	add_theme_support(
		'woocommerce',
		array(
			'thumbnail_image_width' => 900,
			'single_image_width'    => 1400,
			'product_grid'          => array(
				'default_columns' => 4,
				'default_rows'    => 6,
				'min_columns'     => 1,
				'max_columns'     => 6,
			),
		)
	);
}
add_action( 'after_setup_theme', 'zabihi_woocommerce_setup' );

/* Keep WooCommerce layout CSS, drop its visual styles (the theme provides them). */
add_filter(
	'woocommerce_enqueue_styles',
	function ( $styles ) {
		unset( $styles['woocommerce-general'] );
		return $styles;
	}
);

/* The bag drawer contains the mini-cart, so cart fragments are needed on every page. */
add_action(
	'wp_enqueue_scripts',
	function () {
		wp_enqueue_script( 'wc-cart-fragments' );
	}
);

/* ---------- Page wrappers ---------- */
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );
remove_action( 'woocommerce_before_main_content', 'woocommerce_breadcrumb', 20 );
remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );

add_action(
	'woocommerce_before_main_content',
	function () {
		echo '<main id="main" class="site-main" tabindex="-1">';
	},
	10
);
add_action(
	'woocommerce_after_main_content',
	function () {
		echo '</main>';
	},
	10
);

/* ---------- Archives: title + count + view toggle ---------- */
add_filter( 'woocommerce_show_page_title', '__return_false' );
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_result_count', 20 );
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_catalog_ordering', 30 );

add_action(
	'woocommerce_before_shop_loop',
	function () {
		$total = (int) wc_get_loop_prop( 'total' );
		echo '<div class="page-head"><h1 class="page-title">';
		woocommerce_page_title();
		echo '<span class="count">(' . esc_html( number_format_i18n( $total ) ) . ')</span></h1>';
		zabihi_view_toggle();
		echo '</div>';
	},
	15
);

/**
 * Whether the current product loop is the main grid of the shop, a category or a search
 * (not related products, upsells or a shortcode).
 *
 * @return bool
 */
function zabihi_is_main_product_loop() {
	return ( is_shop() || is_product_taxonomy() || is_search() ) && '' === (string) wc_get_loop_prop( 'name' );
}

add_filter(
	'loop_shop_per_page',
	function () {
		return 24;
	}
);

/* ---------- Single product ---------- */
remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_output_product_data_tabs', 10 );
remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_meta', 40 );
remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_sharing', 50 );

add_action(
	'woocommerce_single_product_summary',
	function () {
		if ( wc_prices_include_tax() ) {
			echo '<p class="tax-note">' . esc_html__( 'Taxes included', 'zabihi' ) . '</p>';
		}
	},
	11
);

/**
 * Left column on desktop: description, attributes (e.g. Composition, Care) and shipping.
 */
function zabihi_product_details() {
	global $product;
	if ( ! $product instanceof WC_Product ) {
		return;
	}
	echo '<div class="product-details">';

	$description = $product->get_description();
	if ( $description ) {
		echo '<section><h2>' . esc_html__( 'Description', 'zabihi' ) . '</h2>';
		echo wp_kses_post( wpautop( do_shortcode( $description ) ) );
		echo '</section>';
	}

	$has_attributes = array_filter(
		$product->get_attributes(),
		function ( $attribute ) {
			return $attribute->get_visible();
		}
	);
	if ( $has_attributes || $product->has_weight() || $product->has_dimensions() ) {
		echo '<section><h2>' . esc_html__( 'Composition & care', 'zabihi' ) . '</h2>';
		wc_display_product_attributes( $product );
		echo '</section>';
	}

	echo '<section id="shipping"><h2>' . esc_html__( 'Shipping & returns', 'zabihi' ) . '</h2><p>' .
		esc_html__( 'Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.', 'zabihi' ) .
		'</p></section>';

	echo '</div>';
}
add_action( 'woocommerce_after_single_product_summary', 'zabihi_product_details', 5 );

/*
 * Wrap gallery, summary and details in .product-main (the three-column grid on desktop), so the sticky
 * columns stop at the end of the product instead of sliding over upsells and related products.
 */
add_action(
	'woocommerce_before_single_product_summary',
	function () {
		echo '<div class="product-main">';
	},
	1
);
add_action(
	'woocommerce_after_single_product_summary',
	function () {
		echo '</div>';
	},
	6
);

add_filter(
	'woocommerce_product_single_add_to_cart_text',
	function () {
		return __( 'Add to bag', 'zabihi' );
	}
);
add_filter(
	'woocommerce_product_related_products_heading',
	function () {
		return __( 'You may also like', 'zabihi' );
	}
);
add_filter(
	'woocommerce_output_related_products_args',
	function ( $args ) {
		$args['posts_per_page'] = 4;
		$args['columns']        = 4;
		return $args;
	}
);

/* ---------- Accounts: log in and create account (woocommerce/myaccount/form-login.php) ---------- */
/**
 * Switch on "create account" with a password the customer chooses; WooCommerce ships with both off.
 * Runs once, so the shop can still change it in WooCommerce → Settings → Accounts & Privacy.
 */
function zabihi_enable_registration() {
	if ( get_option( 'zabihi_registration_set' ) ) {
		return;
	}
	update_option( 'woocommerce_enable_myaccount_registration', 'yes' );
	update_option( 'woocommerce_registration_generate_password', 'no' );
	update_option( 'zabihi_registration_set', '1' );
}
add_action( 'init', 'zabihi_enable_registration' );

/* The privacy line under "create account" can stay in English on a translated site. Translate WooCommerce's
   default wording; a text written in the settings is left as it is. */
add_filter(
	'woocommerce_get_privacy_policy_text',
	function ( $text, $type ) {
		$default = 'Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our %s.';
		if ( 'registration' === $type && sprintf( $default, '[privacy_policy]' ) === trim( $text ) ) {
			/* translators: %s: link to the privacy policy */
			return sprintf( __( 'Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our %s.', 'zabihi' ), '[privacy_policy]' );
		}
		return $text;
	},
	10,
	2
);

add_action(
	'wp_enqueue_scripts',
	function () {
		if ( ! zabihi_is_auth_page() ) {
			return;
		}
		wp_enqueue_script(
			'zabihi-account',
			ZABIHI_URI . '/assets/js/account.js',
			array(),
			ZABIHI_VERSION,
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	}
);

/* ---------- Bag count in the header (updated by cart fragments) ---------- */
/**
 * Bag count markup.
 *
 * @return string
 */
function zabihi_bag_count() {
	$count = WC()->cart ? WC()->cart->get_cart_contents_count() : 0;
	return '<span class="bag-count">' . esc_html( number_format_i18n( $count ) ) . '</span>';
}
add_filter(
	'woocommerce_add_to_cart_fragments',
	function ( $fragments ) {
		$fragments['span.bag-count'] = zabihi_bag_count();
		return $fragments;
	}
);

/**
 * Whether a product counts as "new" (published in the last 30 days).
 *
 * @param WC_Product $product Product.
 * @return bool
 */
function zabihi_is_new_product( $product ) {
	$created = $product->get_date_created();
	return $created && ( time() - $created->getTimestamp() ) < 30 * DAY_IN_SECONDS;
}

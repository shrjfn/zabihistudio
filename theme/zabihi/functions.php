<?php
/**
 * Zabihi Studio theme bootstrap.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

define( 'ZABIHI_VERSION', '2.0.0' );
define( 'ZABIHI_DIR', get_template_directory() );
define( 'ZABIHI_URI', get_template_directory_uri() );

require ZABIHI_DIR . '/inc/languages.php';
require ZABIHI_DIR . '/inc/customizer.php';
require ZABIHI_DIR . '/inc/slides.php';
require ZABIHI_DIR . '/inc/template-tags.php';
require ZABIHI_DIR . '/inc/sections.php';
require ZABIHI_DIR . '/inc/woocommerce.php';

/**
 * Theme supports, menus, translations.
 */
function zabihi_setup() {
	load_theme_textdomain( 'zabihi', ZABIHI_DIR . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 240,
			'width'       => 900,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);

	register_nav_menus(
		array(
			'primary' => __( 'Primary menu', 'zabihi' ),
			'footer'  => __( 'Footer menu', 'zabihi' ),
			'legal'   => __( 'Legal menu', 'zabihi' ),
		)
	);
}
add_action( 'after_setup_theme', 'zabihi_setup' );

/**
 * Front-end assets.
 */
function zabihi_assets() {
	wp_enqueue_style( 'zabihi-main', ZABIHI_URI . '/assets/css/main.css', array(), ZABIHI_VERSION );

	if ( class_exists( 'WooCommerce' ) ) {
		wp_enqueue_style( 'zabihi-woocommerce', ZABIHI_URI . '/assets/css/woocommerce.css', array( 'zabihi-main' ), ZABIHI_VERSION );
	}

	wp_enqueue_script(
		'zabihi-main',
		ZABIHI_URI . '/assets/js/main.js',
		array(),
		ZABIHI_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
	wp_localize_script(
		'zabihi-main',
		'zabihiData',
		array(
			'monogram' => ZABIHI_URI . '/assets/img/monogram-z.png',
			'i18n'     => array(
				'playVideo'  => __( 'Play video', 'zabihi' ),
				'pauseVideo' => __( 'Pause video', 'zabihi' ),
				'previous'   => __( 'Previous image', 'zabihi' ),
				'next'       => __( 'Next image', 'zabihi' ),
				'discover'   => __( 'Discover', 'zabihi' ),
			),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'zabihi_assets' );

/**
 * Preload the display font used by the logo (prevents a visible font swap on the wordmark).
 */
function zabihi_preload_fonts() {
	printf(
		'<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n",
		esc_url( ZABIHI_URI . '/assets/fonts/bodoni-moda-latin-wght-normal.woff2' )
	);
	echo '<meta name="theme-color" content="#fbfaf7">' . "\n";
	if ( ! has_site_icon() ) {
		printf( '<link rel="icon" type="image/png" href="%s">' . "\n", esc_url( ZABIHI_URI . '/assets/img/favicon.png' ) );
		printf( '<link rel="apple-touch-icon" href="%s">' . "\n", esc_url( ZABIHI_URI . '/assets/img/apple-touch-icon.png' ) );
	}
}
add_action( 'wp_head', 'zabihi_preload_fonts', 1 );

/**
 * Flag the first page of a session for the intro curtain (see initIntro() in main.js).
 * Inline in <head> so the cover is there from the first paint; main.js is deferred.
 * Skipped for reduced motion, and lifted after 5 s if main.js never runs.
 */
function zabihi_intro_flag() {
	wp_print_inline_script_tag(
		"(function(d){var r=d.documentElement;r.classList.add('js');try{if(sessionStorage.getItem('zabihi:intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;r.classList.add('is-intro');setTimeout(function(){if(!d.querySelector('.intro'))r.classList.remove('is-intro')},5000)}catch(e){}})(document);"
	);
}
// The intro curtain of the first design is not used: the reference site has none.

/**
 * Body classes.
 *
 * @param string[] $classes Classes.
 * @return string[]
 */
function zabihi_body_classes( $classes ) {
	$classes[] = is_rtl() ? 'is-rtl' : 'is-ltr';
	return $classes;
}
add_filter( 'body_class', 'zabihi_body_classes' );

/**
 * Smaller default excerpt, since the design is image-led.
 */
add_filter(
	'excerpt_length',
	function () {
		return 28;
	}
);

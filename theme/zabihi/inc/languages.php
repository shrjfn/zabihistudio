<?php
/**
 * Language helpers — work with Polylang or WPML, whichever is active.
 * With neither plugin active the switchers simply print nothing.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

/**
 * Active languages in a plugin-neutral shape.
 *
 * @return array<int, array{code:string,name:string,url:string,current:bool}>
 */
function zabihi_languages() {
	$out = array();

	if ( function_exists( 'pll_the_languages' ) ) {
		$langs = pll_the_languages(
			array(
				'raw'                    => 1,
				'hide_if_empty'          => 0,
				'hide_if_no_translation' => 0,
			)
		);
		foreach ( (array) $langs as $l ) {
			$out[] = array(
				'code'    => (string) $l['slug'],
				'name'    => (string) $l['name'],
				'url'     => (string) $l['url'],
				'current' => ! empty( $l['current_lang'] ),
			);
		}
	} elseif ( has_filter( 'wpml_active_languages' ) ) {
		$langs = apply_filters( 'wpml_active_languages', null, array( 'skip_missing' => 0 ) );
		foreach ( (array) $langs as $code => $l ) {
			$out[] = array(
				'code'    => isset( $l['language_code'] ) ? (string) $l['language_code'] : (string) $code,
				'name'    => isset( $l['native_name'] ) ? (string) $l['native_name'] : (string) $code,
				'url'     => (string) $l['url'],
				'current' => ! empty( $l['active'] ),
			);
		}
	}

	return apply_filters( 'zabihi_languages', $out );
}

/**
 * Print a language switcher.
 *
 * @param string $style 'codes' (FA EN AR FR) or 'names' (فارسی English …).
 * @param string $class List class.
 */
function zabihi_language_switcher( $style = 'names', $class = 'option-list' ) {
	$langs = zabihi_languages();
	if ( count( $langs ) < 2 ) {
		return;
	}
	echo '<ul class="' . esc_attr( $class ) . '">';
	foreach ( $langs as $l ) {
		$label = 'codes' === $style ? strtoupper( $l['code'] ) : $l['name'];
		printf(
			'<li><a href="%1$s" hreflang="%2$s" lang="%2$s"%3$s>%4$s</a></li>',
			esc_url( $l['url'] ),
			esc_attr( $l['code'] ),
			$l['current'] ? ' aria-current="true"' : '',
			esc_html( $label )
		);
	}
	echo '</ul>';
}

/**
 * Home URL in the current language.
 *
 * @return string
 */
function zabihi_home_url() {
	if ( function_exists( 'pll_home_url' ) ) {
		return pll_home_url();
	}
	return home_url( '/' );
}

/**
 * URL of a published page, in the current language if it is translated.
 *
 * @param string $slug Slug of the page in the default language.
 * @return string Empty if there is no such published page.
 */
function zabihi_page_url( $slug ) {
	$page = get_page_by_path( $slug );
	if ( ! $page ) {
		return '';
	}
	$id = $page->ID;
	if ( function_exists( 'pll_get_post' ) ) {
		$translated = pll_get_post( $id );
		$id         = $translated ? $translated : $id;
	} else {
		$id = apply_filters( 'wpml_object_id', $id, 'page', true );
	}
	return 'publish' === get_post_status( $id ) ? (string) get_permalink( $id ) : '';
}

/**
 * Whether a currency switcher is available (WooCommerce Multilingual & Multicurrency, or a custom hook).
 *
 * @return bool
 */
function zabihi_has_currency_switcher() {
	return has_action( 'wcml_currency_switcher' ) || has_action( 'zabihi_currency_switcher' ) || '' !== zabihi_currency_shortcode();
}

/**
 * Currency switcher shortcode set in the Customizer.
 *
 * @return string
 */
function zabihi_currency_shortcode() {
	return trim( (string) get_theme_mod( 'zabihi_currency_shortcode', '' ) );
}

/**
 * Print the currency switcher if a plugin provides one.
 */
function zabihi_currency_switcher() {
	if ( has_action( 'wcml_currency_switcher' ) ) {
		do_action(
			'wcml_currency_switcher',
			array(
				'format'         => '%code%',
				'switcher_style' => 'wcml-horizontal-list',
			)
		);
	} elseif ( '' !== zabihi_currency_shortcode() ) {
		echo do_shortcode( zabihi_currency_shortcode() ); // phpcs:ignore WordPress.Security.EscapeOutput -- shortcode output.
	}
	do_action( 'zabihi_currency_switcher' );
}

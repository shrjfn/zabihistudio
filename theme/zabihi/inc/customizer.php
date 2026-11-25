<?php
/**
 * Customizer: brand & social settings (Appearance → Customize → Zabihi Studio).
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register settings.
 *
 * @param WP_Customize_Manager $wp_customize Manager.
 */
function zabihi_customize_register( $wp_customize ) {
	$wp_customize->add_section(
		'zabihi_brand',
		array(
			'title'    => __( 'Brand & social', 'zabihi' ),
			'priority' => 30,
		)
	);

	$wp_customize->add_setting(
		'zabihi_instagram',
		array(
			'default'           => 'https://www.instagram.com/zabihistudio',
			'sanitize_callback' => 'esc_url_raw',
		)
	);
	$wp_customize->add_control(
		'zabihi_instagram',
		array(
			'label'   => __( 'Instagram URL', 'zabihi' ),
			'section' => 'zabihi_brand',
			'type'    => 'url',
		)
	);

	$wp_customize->add_setting(
		'zabihi_whatsapp',
		array(
			'default'           => '989367818770',
			'sanitize_callback' => 'zabihi_sanitize_digits',
		)
	);
	$wp_customize->add_control(
		'zabihi_whatsapp',
		array(
			'label'   => __( 'WhatsApp number (international format, digits only)', 'zabihi' ),
			'section' => 'zabihi_brand',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'zabihi_currency_shortcode',
		array(
			'default'           => '',
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'zabihi_currency_shortcode',
		array(
			'label'       => __( 'Currency switcher shortcode (optional)', 'zabihi' ),
			'description' => __( 'Not needed with WPML’s WooCommerce Multilingual & Multicurrency — its switcher appears automatically.', 'zabihi' ),
			'section'     => 'zabihi_brand',
			'type'        => 'text',
		)
	);

	$wp_customize->add_setting(
		'zabihi_newsletter_shortcode',
		array(
			'default'           => '',
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'zabihi_newsletter_shortcode',
		array(
			'label'   => __( 'Newsletter form shortcode (optional, e.g. from MailPoet)', 'zabihi' ),
			'section' => 'zabihi_brand',
			'type'    => 'text',
		)
	);
}
add_action( 'customize_register', 'zabihi_customize_register' );

/**
 * Keep digits only.
 *
 * @param string $value Raw value.
 * @return string
 */
function zabihi_sanitize_digits( $value ) {
	return preg_replace( '/\D+/', '', (string) $value );
}

/**
 * Instagram URL.
 *
 * @return string
 */
function zabihi_instagram_url() {
	return (string) get_theme_mod( 'zabihi_instagram', 'https://www.instagram.com/zabihistudio' );
}

/**
 * WhatsApp chat URL, or empty string.
 *
 * @return string
 */
function zabihi_whatsapp_url() {
	$number = zabihi_sanitize_digits( get_theme_mod( 'zabihi_whatsapp', '989367818770' ) );
	return $number ? 'https://wa.me/' . $number : '';
}

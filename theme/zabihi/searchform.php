<?php
/**
 * Search form (searches products when WooCommerce is active).
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
$zabihi_field_id = wp_unique_id( 'search-field-' );
?>
<form role="search" method="get" action="<?php echo esc_url( zabihi_home_url() ); ?>">
	<label class="screen-reader-text" for="<?php echo esc_attr( $zabihi_field_id ); ?>"><?php esc_html_e( 'Search', 'zabihi' ); ?></label>
	<input id="<?php echo esc_attr( $zabihi_field_id ); ?>" class="field" type="search" name="s" value="<?php echo esc_attr( get_search_query() ); ?>" placeholder="<?php esc_attr_e( 'Search', 'zabihi' ); ?>" autocomplete="off" data-autofocus>
	<?php if ( class_exists( 'WooCommerce' ) ) : ?>
		<input type="hidden" name="post_type" value="product">
	<?php endif; ?>
	<button class="search-panel__submit" type="submit"><span class="screen-reader-text"><?php esc_html_e( 'Search', 'zabihi' ); ?></span><?php echo zabihi_icon( 'search' ); // phpcs:ignore WordPress.Security.EscapeOutput -- static SVG. ?></button>
</form>

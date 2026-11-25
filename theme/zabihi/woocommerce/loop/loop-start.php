<?php
/**
 * Product loop start. Adds data-view on the main archive grid so the
 * large/small grid toggle can target it.
 *
 * Overrides woocommerce/templates/loop/loop-start.php
 *
 * @package Zabihi
 * @version 3.3.0
 */

defined( 'ABSPATH' ) || exit;

$zabihi_main_loop = ( is_shop() || is_product_taxonomy() || is_search() ) && '' === (string) wc_get_loop_prop( 'name' );
?>
<ul class="products columns-<?php echo esc_attr( wc_get_loop_prop( 'columns' ) ); ?>"<?php echo $zabihi_main_loop ? ' data-view="small"' : ''; ?>>

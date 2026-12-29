<?php
/**
 * Product loop start. Adds data-view on the main archive grid so the
 * toggle (one, two or four products per row) can target it.
 *
 * Overrides woocommerce/templates/loop/loop-start.php
 *
 * @package Zabihi
 * @version 3.3.0
 */

defined( 'ABSPATH' ) || exit;
?>
<ul class="products columns-<?php echo esc_attr( wc_get_loop_prop( 'columns' ) ); ?>"<?php echo zabihi_is_main_product_loop() ? ' data-view="4"' : ''; ?>>

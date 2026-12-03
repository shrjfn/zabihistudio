<?php
/**
 * Product card in loops (shop, categories, related products).
 *
 * Overrides woocommerce/templates/content-product.php
 *
 * @package Zabihi
 * @version 9.4.0
 */

defined( 'ABSPATH' ) || exit;

global $product;

if ( ! is_a( $product, WC_Product::class ) || ! $product->is_visible() ) {
	return;
}

$zabihi_link    = apply_filters( 'woocommerce_loop_product_link', get_the_permalink(), $product );
$zabihi_gallery = $product->get_gallery_image_ids();
$zabihi_alt_id  = $zabihi_gallery ? (int) reset( $zabihi_gallery ) : 0;
$zabihi_sizes   = '(min-width: 1600px) 20vw, (min-width: 1100px) 25vw, (min-width: 600px) 34vw, 50vw';
?>
<li <?php wc_product_class( 'product-card', $product ); ?>>
	<?php
	$zabihi_srcs = array_values(
		array_filter(
			array_map(
				function ( $id ) {
					return wp_get_attachment_image_url( $id, 'woocommerce_single' );
				},
				array_merge( array( (int) $product->get_image_id() ), array_map( 'intval', $zabihi_gallery ) )
			)
		)
	);
	?>
	<a class="product-card__media" href="<?php echo esc_url( $zabihi_link ); ?>"<?php echo count( $zabihi_srcs ) > 1 ? " data-images='" . esc_attr( wp_json_encode( $zabihi_srcs ) ) . "'" : ''; ?>>
		<?php if ( ! $product->is_in_stock() ) : ?>
			<span class="product-card__badge ui"><?php esc_html_e( 'Sold out', 'zabihi' ); ?></span>
		<?php elseif ( zabihi_is_new_product( $product ) ) : ?>
			<span class="product-card__badge ui"><?php esc_html_e( 'New', 'zabihi' ); ?></span>
		<?php endif; ?>
		<?php
		echo $product->get_image( // phpcs:ignore WordPress.Security.EscapeOutput
			'woocommerce_single',
			array(
				'class'   => 'product-card__img',
				'loading' => 'lazy',
				'sizes'   => $zabihi_sizes,
			)
		);
		if ( $zabihi_alt_id ) {
			echo wp_get_attachment_image(
				$zabihi_alt_id,
				'woocommerce_single',
				false,
				array(
					'class'   => 'product-card__img--alt',
					'alt'     => '',
					'loading' => 'lazy',
					'sizes'   => $zabihi_sizes,
				)
			);
		}
		?>
	</a>
	<div class="product-card__info">
		<div>
			<h2 class="product-card__title woocommerce-loop-product__title"><a href="<?php echo esc_url( $zabihi_link ); ?>"><?php echo esc_html( $product->get_name() ); ?></a></h2>
			<?php woocommerce_template_loop_price(); ?>
		</div>
		<a class="product-card__add" href="<?php echo esc_url( $zabihi_link ); ?>" aria-label="<?php echo esc_attr( __( 'Add', 'zabihi' ) . ': ' . $product->get_name() ); ?>">+</a>
	</div>
</li>

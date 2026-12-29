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
$zabihi_cta     = zabihi_is_main_product_loop(); // the shop grid gets a black button beside the price; related products keep the small "+"
$zabihi_sizes   = $zabihi_cta ? '(min-width: 744px) 23vw, (min-width: 600px) 31vw, 50vw' : '(min-width: 1600px) 20vw, (min-width: 1100px) 25vw, (min-width: 600px) 34vw, 50vw';
?>
<li <?php wc_product_class( 'product-card', $product ); ?>>
	<a class="product-card__media" href="<?php echo esc_url( $zabihi_link ); ?>">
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
	<?php
	// Shop grid with one product per row: up to three more photos, small, beside the big one.
	if ( $zabihi_cta && $zabihi_gallery ) :
		?>
		<div class="product-card__thumbs">
			<?php foreach ( array_slice( array_values( $zabihi_gallery ), 0, 3 ) as $zabihi_i => $zabihi_photo_id ) : ?>
				<?php
				$zabihi_photo = wp_get_attachment_image(
					$zabihi_photo_id,
					'woocommerce_single',
					false,
					array(
						/* translators: %s: photo number */
						'alt'     => $product->get_name() . ' — ' . sprintf( __( 'photo %s', 'zabihi' ), number_format_i18n( $zabihi_i + 2 ) ),
						'loading' => 'lazy',
						'sizes'   => '20vw',
					)
				);
				if ( ! $zabihi_photo ) {
					continue; // the file was deleted from the media library
				}
				?>
				<button type="button" class="product-card__thumb"><?php echo $zabihi_photo; // phpcs:ignore WordPress.Security.EscapeOutput ?></button>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>
	<div class="product-card__info<?php echo $zabihi_cta ? ' product-card__info--cta' : ''; ?>">
		<div>
			<h2 class="product-card__title woocommerce-loop-product__title"><a href="<?php echo esc_url( $zabihi_link ); ?>"><?php echo esc_html( $product->get_name() ); ?></a></h2>
			<?php woocommerce_template_loop_price(); ?>
		</div>
		<?php
		if ( $zabihi_cta ) :
			$zabihi_cta_text = $product->is_in_stock() ? __( 'Shop now', 'zabihi' ) : __( 'Discover', 'zabihi' );
			?>
			<a class="btn btn--solid product-card__cta" href="<?php echo esc_url( $zabihi_link ); ?>" aria-label="<?php echo esc_attr( $zabihi_cta_text . ': ' . $product->get_name() ); ?>"><?php echo esc_html( $zabihi_cta_text ); ?></a>
		<?php else : ?>
			<a class="product-card__add" href="<?php echo esc_url( $zabihi_link ); ?>" aria-label="<?php echo esc_attr( __( 'Add', 'zabihi' ) . ': ' . $product->get_name() ); ?>">+</a>
		<?php endif; ?>
	</div>
</li>

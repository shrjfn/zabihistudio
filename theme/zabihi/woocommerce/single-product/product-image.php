<?php
/**
 * Single product images: a vertical stack on desktop, a swipeable row on mobile.
 *
 * Overrides woocommerce/templates/single-product/product-image.php
 *
 * @package Zabihi
 * @version 9.7.0
 */

defined( 'ABSPATH' ) || exit;

global $product;

$zabihi_ids = array_values( array_filter( array_merge( array( (int) $product->get_image_id() ), array_map( 'intval', $product->get_gallery_image_ids() ) ) ) );
?>
<div class="zabihi-gallery woocommerce-product-gallery">
	<?php if ( $zabihi_ids ) : ?>
		<?php foreach ( $zabihi_ids as $zabihi_index => $zabihi_id ) : ?>
			<figure class="zabihi-gallery__item" style="margin:0">
				<?php
				echo wp_get_attachment_image(
					$zabihi_id,
					'woocommerce_single',
					false,
					array(
						'loading'       => 0 === $zabihi_index ? 'eager' : 'lazy',
						'fetchpriority' => 0 === $zabihi_index ? 'high' : 'auto',
						'sizes'         => '(min-width: 1024px) 40vw, 100vw',
						'alt'           => 0 === $zabihi_index ? $product->get_name() : '',
					)
				);
				?>
			</figure>
		<?php endforeach; ?>
	<?php else : ?>
		<figure class="zabihi-gallery__item" style="margin:0"><?php echo wc_placeholder_img( 'woocommerce_single' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></figure>
	<?php endif; ?>
</div>

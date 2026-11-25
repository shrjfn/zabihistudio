<?php
/**
 * Front page: full-screen slides (Appearance → Homepage slides), then the footer.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
get_header();
?>
<main id="main" class="site-main slides" tabindex="-1">
	<?php foreach ( zabihi_get_slides() as $zabihi_i => $zabihi_slide ) : ?>
		<?php
		$zabihi_has_pair = ! empty( $zabihi_slide['image2'] ) || ! empty( $zabihi_slide['src2'] );
		$zabihi_link     = ! empty( $zabihi_slide['link'] ) ? $zabihi_slide['link'] : zabihi_home_url();
		$zabihi_loading  = 0 === $zabihi_i ? 'eager' : 'lazy';
		?>
		<section class="slide" aria-label="<?php echo esc_attr( $zabihi_slide['title'] ); ?>">
			<a class="slide__link<?php echo $zabihi_has_pair ? ' has-pair' : ''; ?>" href="<?php echo esc_url( $zabihi_link ); ?>">
				<?php
				if ( ! empty( $zabihi_slide['image'] ) ) {
					echo wp_get_attachment_image(
						$zabihi_slide['image'],
						'full',
						false,
						array(
							'class'         => 'slide__img',
							'loading'       => $zabihi_loading,
							'fetchpriority' => 0 === $zabihi_i ? 'high' : 'auto',
							'sizes'         => '(min-width: 900px) 50vw, 100vw',
						)
					);
					if ( ! empty( $zabihi_slide['image2'] ) ) {
						echo wp_get_attachment_image(
							$zabihi_slide['image2'],
							'full',
							false,
							array(
								'class'   => 'slide__img slide__img--2',
								'alt'     => '',
								'loading' => 'lazy',
								'sizes'   => '50vw',
							)
						);
					}
				} else {
					printf(
						'<img class="slide__img" style="--pos:%1$s" src="%2$s" alt="%3$s" width="1333" height="2000" loading="%4$s"%5$s>',
						esc_attr( $zabihi_slide['pos'][0] ),
						esc_url( $zabihi_slide['src'] ),
						esc_attr( $zabihi_slide['title'] ),
						esc_attr( $zabihi_loading ),
						0 === $zabihi_i ? ' fetchpriority="high"' : ''
					);
					printf(
						'<img class="slide__img slide__img--2" style="--pos:%1$s" src="%2$s" alt="" width="1333" height="2000" loading="lazy">',
						esc_attr( $zabihi_slide['pos'][1] ),
						esc_url( $zabihi_slide['src2'] )
					);
				}
				?>
			</a>
			<div class="slide__caption">
				<?php if ( ! empty( $zabihi_slide['eyebrow'] ) ) : ?>
					<span class="eyebrow"><?php echo esc_html( $zabihi_slide['eyebrow'] ); ?></span>
				<?php endif; ?>
				<h2 class="slide__title"><?php echo esc_html( $zabihi_slide['title'] ); ?></h2>
				<?php if ( ! empty( $zabihi_slide['text'] ) ) : ?>
					<p class="slide__text"><?php echo esc_html( $zabihi_slide['text'] ); ?></p>
				<?php endif; ?>
				<?php if ( ! empty( $zabihi_slide['cta'] ) ) : ?>
					<span class="slide__cta"><?php echo esc_html( $zabihi_slide['cta'] ); ?></span>
				<?php endif; ?>
			</div>
		</section>
	<?php endforeach; ?>
</main>
<?php
get_footer();

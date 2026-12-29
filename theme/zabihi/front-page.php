<?php
/**
 * Front page: the first homepage slide full width (the bundled one as a figure against a moving
 * sky, one from wp-admin as its photo); then the second slide as photo
 * and text side by side; a two-up with two photos of one featured piece; the remaining slides,
 * alternating sides (Appearance → Homepage slides); and a three-up: two more pieces as photos and
 * a film from the atelier.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
get_header();

/**
 * Print a slide's photo: its featured image, or the bundled fallback.
 *
 * @param array  $slide   Slide from zabihi_get_slides().
 * @param bool   $eager   Load it first (the hero).
 * @param string $sizes   sizes attribute.
 */
$zabihi_photo = function ( $slide, $eager, $sizes ) {
	if ( ! empty( $slide['image'] ) ) {
		echo wp_get_attachment_image(
			$slide['image'],
			'full',
			false,
			array(
				'loading'       => $eager ? 'eager' : 'lazy',
				'fetchpriority' => $eager ? 'high' : 'auto',
				'sizes'         => $sizes,
			)
		);
		return;
	}
	printf(
		'<img src="%1$s" style="--pos:%2$s" alt="%3$s" width="1333" height="2000"%4$s>',
		esc_url( $slide['src'] ),
		esc_attr( $slide['pos'] ),
		esc_attr( $slide['title'] ),
		$eager ? ' fetchpriority="high"' : ' loading="lazy"'
	);
};

/**
 * Print a slide as photo and text side by side; even positions put the photo on the far side.
 *
 * @param array $slide Slide from zabihi_get_slides().
 * @param int   $i     Position among the side-by-side slides.
 */
$zabihi_split = function ( $slide, $i ) use ( $zabihi_photo ) {
	?>
	<a class="home-split<?php echo 0 === $i % 2 ? ' home-split--media-end' : ''; ?>" href="<?php echo esc_url( $slide['link'] ? $slide['link'] : zabihi_home_url() ); ?>">
		<div class="home-split__media reveal"><?php $zabihi_photo( $slide, false, '(min-width: 900px) 50vw, 100vw' ); ?></div>
		<div class="home-split__text reveal">
			<span class="home-split__link"><?php echo esc_html( $slide['text'] ? $slide['text'] : $slide['title'] ); ?></span>
		</div>
	</a>
	<?php
};

$zabihi_slides = zabihi_get_slides();
$zabihi_hero   = array_shift( $zabihi_slides );
$zabihi_first  = array_shift( $zabihi_slides );

// Two-up: one featured piece (or the newest) shown with its last two gallery photos.
// Three-up: the two newest other pieces as cards, then the film.
$zabihi_duo   = null;
$zabihi_cards = array();
if ( function_exists( 'wc_get_products' ) ) {
	$zabihi_featured = wc_get_products(
		array(
			'status'   => 'publish',
			'featured' => true,
			'limit'    => 1,
		)
	);
	$zabihi_newest   = wc_get_products(
		array(
			'status'  => 'publish',
			'limit'   => 3,
			'orderby' => 'date',
			'order'   => 'DESC',
		)
	);
	$zabihi_duo      = $zabihi_featured ? $zabihi_featured[0] : ( $zabihi_newest ? $zabihi_newest[0] : null );
	foreach ( $zabihi_newest as $zabihi_product ) {
		if ( count( $zabihi_cards ) < 2 && ( ! $zabihi_duo || $zabihi_product->get_id() !== $zabihi_duo->get_id() ) ) {
			$zabihi_cards[] = $zabihi_product;
		}
	}
}
?>
<main id="main" class="site-main" tabindex="-1">
	<?php if ( $zabihi_hero && empty( $zabihi_hero['image'] ) && ! empty( $zabihi_hero['cutout'] ) ) : ?>
		<?php // Bundled hero: a still figure against a moving sky (hero-sky.js; without it the sky stands still too). ?>
		<a class="home-hero home-hero--sky" href="<?php echo esc_url( $zabihi_hero['link'] ? $zabihi_hero['link'] : zabihi_home_url() ); ?>" aria-label="<?php echo esc_attr( $zabihi_hero['title'] ); ?>">
			<span class="home-hero__sky" aria-hidden="true"></span>
			<img class="home-hero__figure" src="<?php echo esc_url( $zabihi_hero['cutout'] . '.webp' ); ?>" srcset="<?php echo esc_url( $zabihi_hero['cutout'] . '-sm.webp' ); ?> 880w, <?php echo esc_url( $zabihi_hero['cutout'] . '.webp' ); ?> 1759w" sizes="min(100vw, 52vh)" alt="<?php echo esc_attr( $zabihi_hero['title'] ); ?>" width="1759" height="2991" fetchpriority="high">
		</a>
	<?php elseif ( $zabihi_hero ) : ?>
		<a class="home-hero" href="<?php echo esc_url( $zabihi_hero['link'] ? $zabihi_hero['link'] : zabihi_home_url() ); ?>" aria-label="<?php echo esc_attr( $zabihi_hero['title'] ); ?>">
			<?php
			// Soft blurred copy behind the whole photo (fills the sides on wide screens).
			if ( ! empty( $zabihi_hero['image'] ) ) {
				echo wp_get_attachment_image( $zabihi_hero['image'], 'medium', false, array( 'class' => 'home-hero__fill', 'alt' => '', 'aria-hidden' => 'true' ) );
			} else {
				printf( '<img class="home-hero__fill" src="%s" alt="" aria-hidden="true">', esc_url( preg_replace( '/(-xl)?\.jpg$/', '-sm.jpg', $zabihi_hero['src'] ) ) );
			}
			$zabihi_photo( $zabihi_hero, true, '100vw' );
			?>
		</a>
	<?php endif; ?>

	<?php
	if ( $zabihi_first ) {
		$zabihi_split( $zabihi_first, 0 );
	}
	?>

	<?php if ( $zabihi_duo ) : ?>
		<?php
		$zabihi_gallery = $zabihi_duo->get_gallery_image_ids();
		$zabihi_images  = array_slice( $zabihi_gallery, -2 );
		if ( count( $zabihi_images ) < 2 ) {
			array_unshift( $zabihi_images, $zabihi_duo->get_image_id() );
		}
		$zabihi_cats = wc_get_product_category_list( $zabihi_duo->get_id(), ', ' );
		?>
		<section class="home-duo">
			<?php foreach ( array_slice( array_reverse( $zabihi_images ), 0, 2 ) as $zabihi_n => $zabihi_img ) : ?>
				<a class="home-duo__panel reveal" href="<?php echo esc_url( $zabihi_duo->get_permalink() ); ?>">
					<span class="home-duo__media"><?php echo wp_get_attachment_image( $zabihi_img, 'full', false, array( 'loading' => 'lazy', 'sizes' => '(min-width: 900px) 50vw, 100vw' ) ); ?></span>
					<?php if ( 0 === $zabihi_n ) : // Same piece twice: one caption is enough. ?>
						<span class="home-duo__caption">
							<?php if ( $zabihi_cats ) : ?>
								<span class="home-duo__cat"><?php echo esc_html( wp_strip_all_tags( $zabihi_cats ) ); ?></span>
							<?php endif; ?>
							<span class="home-duo__title"><?php echo esc_html( $zabihi_duo->get_name() ); ?></span>
							<span class="home-duo__link"><?php esc_html_e( 'Discover', 'zabihi' ); ?></span>
						</span>
					<?php endif; ?>
				</a>
			<?php endforeach; ?>
		</section>
	<?php endif; ?>

	<?php
	foreach ( $zabihi_slides as $zabihi_i => $zabihi_slide ) {
		$zabihi_split( $zabihi_slide, $zabihi_i + 1 );
	}
	?>

	<?php if ( function_exists( 'wc_get_products' ) ) : ?>
		<?php
		// The film leads to the About page (slug: atelier or about, as in header.php).
		$zabihi_atelier = get_page_by_path( 'atelier' );
		if ( ! $zabihi_atelier ) {
			$zabihi_atelier = get_page_by_path( 'about' );
		}
		$zabihi_atelier = $zabihi_atelier ? get_permalink( $zabihi_atelier ) : zabihi_home_url();
		$zabihi_video   = ZABIHI_URI . '/assets/video/';
		?>
		<section class="home-quad">
			<ul class="home-quad__grid">
				<?php foreach ( $zabihi_cards as $zabihi_product ) : ?>
					<li class="home-card reveal">
						<a class="home-card__media" href="<?php echo esc_url( $zabihi_product->get_permalink() ); ?>" aria-label="<?php echo esc_attr( $zabihi_product->get_name() ); ?>">
							<?php echo wp_get_attachment_image( $zabihi_product->get_image_id(), 'large', false, array( 'alt' => '', 'loading' => 'lazy', 'sizes' => '(min-width: 900px) 33vw, 50vw' ) ); ?>
						</a>
					</li>
				<?php endforeach; ?>
				<li class="home-film reveal">
					<a href="<?php echo esc_url( $zabihi_atelier ); ?>">
						<video muted loop playsinline preload="metadata" data-autoplay poster="<?php echo esc_url( $zabihi_video . 'atelier-cut.jpg' ); ?>" aria-label="<?php esc_attr_e( 'Cutting fabric in the atelier', 'zabihi' ); ?>">
							<source src="<?php echo esc_url( $zabihi_video . 'atelier-cut.mp4' ); ?>" type="video/mp4">
						</video>
						<span class="home-film__caption"><span class="home-film__link"><?php esc_html_e( 'About us', 'zabihi' ); ?></span></span>
					</a>
				</li>
			</ul>
		</section>
	<?php endif; ?>
</main>
<?php
get_footer();

<?php
/**
 * Front page: hero (first homepage slide), intro line, new arrivals, image bands (the other
 * slides) with the atelier band after the first one, and the Paris journal.
 * Slides are edited under Appearance → Homepage slides.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
get_header();

$zabihi_slides = zabihi_get_slides();
$zabihi_hero   = array_shift( $zabihi_slides );
$zabihi_shop   = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : zabihi_home_url();
$zabihi_story  = get_page_by_path( 'atelier' );
?>
<main id="main" class="site-main" tabindex="-1">
	<?php
	if ( $zabihi_hero ) {
		zabihi_hero( $zabihi_hero );
	}
	?>

	<section class="intro-line reveal">
		<p class="display"><?php esc_html_e( 'Kaftans and capes cut generously, in jacquard and organza.', 'zabihi' ); ?></p>
		<?php if ( $zabihi_story ) : ?>
			<a class="arrow-link" href="<?php echo esc_url( get_permalink( $zabihi_story ) ); ?>"><?php esc_html_e( 'Our story', 'zabihi' ); ?></a>
		<?php endif; ?>
	</section>

	<?php if ( function_exists( 'wc_get_products' ) ) : ?>
		<?php
		$zabihi_new = wc_get_products(
			array(
				'status'  => 'publish',
				'limit'   => 3,
				'orderby' => 'date',
				'order'   => 'DESC',
				'return'  => 'ids',
			)
		);
		?>
		<?php if ( $zabihi_new ) : ?>
			<section aria-labelledby="newin-title">
				<div class="section-head">
					<h2 id="newin-title" class="display"><?php esc_html_e( 'New in', 'zabihi' ); ?></h2>
					<a class="arrow-link" href="<?php echo esc_url( $zabihi_shop ); ?>"><?php esc_html_e( 'Shop all', 'zabihi' ); ?></a>
				</div>
				<ul class="products products--row">
					<?php
					foreach ( $zabihi_new as $zabihi_id ) {
						$GLOBALS['post'] = get_post( $zabihi_id ); // phpcs:ignore WordPress.WP.GlobalVariablesOverride -- standard loop setup.
						setup_postdata( $GLOBALS['post'] );
						wc_get_template_part( 'content', 'product' );
					}
					wp_reset_postdata();
					?>
				</ul>
			</section>
		<?php endif; ?>
	<?php endif; ?>

	<?php
	foreach ( $zabihi_slides as $zabihi_i => $zabihi_slide ) {
		zabihi_band( $zabihi_slide );
		if ( 0 === $zabihi_i ) {
			zabihi_atelier_band();
		}
	}
	if ( ! $zabihi_slides ) {
		zabihi_atelier_band();
	}
	zabihi_journal();
	?>
</main>
<?php
get_footer();

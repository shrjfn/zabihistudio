<?php
/**
 * Front page, laid out like the reference site: a full-width hero (first homepage slide),
 * then half-photograph / half-page blocks (the other slides, with the atelier video after
 * the first), then a full-width photograph that leads to the journal.
 * Slides are edited under Appearance → Homepage slides.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
get_header();

$zabihi_slides = zabihi_get_slides();
$zabihi_hero   = array_shift( $zabihi_slides );
?>
<main id="main" class="site-main" tabindex="-1">
	<?php
	if ( $zabihi_hero ) {
		zabihi_hero( $zabihi_hero );
	}
	// Photographs alternate sides: end, start (atelier video), end, start …
	$zabihi_n = 0;
	foreach ( $zabihi_slides as $zabihi_i => $zabihi_slide ) {
		zabihi_slide_split( $zabihi_slide, 1 === $zabihi_n % 2 );
		++$zabihi_n;
		if ( 0 === $zabihi_i ) {
			zabihi_atelier_split();
			++$zabihi_n;
		}
	}
	if ( ! $zabihi_slides ) {
		zabihi_atelier_split();
	}
	zabihi_journal_full();
	?>
</main>
<?php
get_footer();

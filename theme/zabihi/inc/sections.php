<?php
/**
 * Homepage and atelier sections, laid out like the reference site (ossou.com):
 * a full-width hero with a small caption, half-photograph / half-page blocks,
 * a full-width closing photograph, and the atelier process grid.
 * The markup mirrors preview/js/app.js so both share assets/css/main.css.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

/**
 * One photograph of a slide: a Media Library attachment, or a bundled theme image.
 *
 * @param array  $slide   Slide data from zabihi_get_slides().
 * @param int    $index   0 for the main photo, 1 for the second.
 * @param string $loading 'eager' or 'lazy'.
 * @param string $alt     Alt text.
 */
function zabihi_slide_image( $slide, $index, $loading, $alt ) {
	$id  = 0 === $index ? ( $slide['image'] ?? 0 ) : ( $slide['image2'] ?? 0 );
	$src = 0 === $index ? ( $slide['src'] ?? '' ) : ( $slide['src2'] ?? '' );
	$pos = $slide['pos'][ $index ] ?? '';
	if ( $id ) {
		return wp_get_attachment_image(
			$id,
			'full',
			false,
			array(
				'alt'           => $alt,
				'loading'       => $loading,
				'fetchpriority' => 'eager' === $loading ? 'high' : 'auto',
				'sizes'         => '(min-width: 900px) 50vw, 100vw',
			)
		);
	}
	if ( ! $src ) {
		return '';
	}
	return sprintf(
		'<img src="%1$s" alt="%2$s" width="1333" height="2000" loading="%3$s"%4$s%5$s>',
		esc_url( $src ),
		esc_attr( $alt ),
		esc_attr( $loading ),
		'eager' === $loading ? ' fetchpriority="high"' : '',
		$pos ? ' style="--pos:' . esc_attr( $pos ) . '"' : ''
	);
}

/**
 * Caption: "Title  Link" on one baseline.
 *
 * @param string $title Title.
 * @param string $link  Link text.
 */
function zabihi_caption( $title, $link ) {
	return sprintf(
		'<span class="cap"><span class="cap__title">%1$s</span><span class="cap__link">%2$s</span></span>',
		esc_html( $title ),
		esc_html( $link )
	);
}

/**
 * Hero: full width, two photographs side by side, a small dark caption on the left.
 *
 * @param array $slide Slide data.
 */
function zabihi_hero( $slide ) {
	$link = ! empty( $slide['link'] ) ? $slide['link'] : zabihi_home_url();
	?>
	<section class="hero" aria-label="<?php echo esc_attr( $slide['title'] ); ?>">
		<div class="hero__media">
			<?php
			echo zabihi_slide_image( $slide, 0, 'eager', $slide['title'] ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in function.
			echo zabihi_slide_image( $slide, 1, 'lazy', '' ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in function.
			?>
		</div>
		<a class="cap" href="<?php echo esc_url( $link ); ?>">
			<span class="cap__title"><?php echo esc_html( $slide['title'] ); ?></span>
			<span class="cap__link"><?php echo esc_html( $slide['cta'] ?? '' ); ?></span>
		</a>
	</section>
	<?php
}

/**
 * Split block: one half photograph (or video), the other half empty page with the caption.
 *
 * @param string $href        Link.
 * @param string $media       Escaped media markup.
 * @param string $title       Caption title.
 * @param string $link        Caption link text.
 * @param bool   $media_start Put the photograph first (left in LTR, right in RTL).
 */
function zabihi_split( $href, $media, $title, $link, $media_start = false ) {
	printf(
		'<a class="split%1$s" href="%2$s"><div class="split__media">%3$s</div><div class="split__text">%4$s</div></a>',
		$media_start ? ' split--media-start' : '',
		esc_url( $href ),
		$media, // phpcs:ignore WordPress.Security.EscapeOutput -- escaped by the caller.
		zabihi_caption( $title, $link ) // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in function.
	);
}

/**
 * A homepage slide as a split block (photograph on the end side).
 *
 * @param array $slide       Slide data.
 * @param bool  $media_start Put the photograph first.
 */
function zabihi_slide_split( $slide, $media_start = false ) {
	zabihi_split(
		! empty( $slide['link'] ) ? $slide['link'] : zabihi_home_url(),
		zabihi_slide_image( $slide, 0, 'lazy', $slide['title'] ),
		$slide['title'],
		$slide['cta'] ?? '',
		$media_start
	);
}

/**
 * A muted, looping atelier video (main.js adds the pause button and plays it only on screen).
 *
 * @param string $name  File name in assets/video without extension.
 * @param string $label Accessible label.
 * @param string $pos   Optional object-position.
 */
function zabihi_video( $name, $label, $pos = '' ) {
	$base = ZABIHI_URI . '/assets/video/' . $name;
	return sprintf(
		'<video data-loop-video muted loop playsinline preload="metadata" poster="%1$s"%2$s aria-label="%3$s"><source src="%4$s" type="video/mp4"></video>',
		esc_url( $base . '.jpg' ),
		$pos ? ' style="--pos:' . esc_attr( $pos ) . '"' : '',
		esc_attr( $label ),
		esc_url( $base . '.mp4' )
	);
}

/**
 * URL of the page with the given slug, or '' when it does not exist.
 *
 * @param string $slug Page slug.
 */
function zabihi_page_url( $slug ) {
	$page = get_page_by_path( $slug );
	return $page ? get_permalink( $page ) : '';
}

/**
 * Homepage block for the atelier: the cutting video beside "Made by hand".
 */
function zabihi_atelier_split() {
	zabihi_split(
		zabihi_page_url( 'atelier' ) ? zabihi_page_url( 'atelier' ) : zabihi_home_url(),
		zabihi_video( 'atelier-cut', __( 'Each piece is cut by hand.', 'zabihi' ), '40% 50%' ),
		__( 'Made by hand', 'zabihi' ),
		__( 'Visit the atelier', 'zabihi' ),
		true
	);
}

/**
 * Full-width closing photograph linking to the journal (like the reference's last block).
 */
function zabihi_journal_full() {
	$img  = ZABIHI_URI . '/assets/img/';
	$link = zabihi_page_url( 'journal' ) ? zabihi_page_url( 'journal' ) : zabihi_home_url();
	?>
	<a class="full" href="<?php echo esc_url( $link ); ?>">
		<div class="hero__media">
			<img src="<?php echo esc_url( $img . 'satin-detail.jpg' ); ?>" alt="<?php esc_attr_e( 'Colour study: alstroemeria on ivory satin', 'zabihi' ); ?>" loading="lazy" width="1500" height="2000" style="--pos:60% 50%">
			<img src="<?php echo esc_url( $img . 'paris-psyche.jpg' ); ?>" alt="<?php esc_attr_e( 'Canova’s Psyche at the Louvre — marble that falls like fabric', 'zabihi' ); ?>" loading="lazy" width="1500" height="2000" style="--pos:45% 50%">
		</div>
		<?php echo zabihi_caption( __( 'Notes from Paris', 'zabihi' ), __( 'Read the journal', 'zabihi' ) ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in function. ?>
	</a>
	<?php
}

/**
 * The atelier process: pattern → cut → sew → finish, from the atelier photographs and videos.
 * Use on the Atelier page with the [zabihi_process] shortcode.
 */
function zabihi_process() {
	$img   = ZABIHI_URI . '/assets/img/';
	$steps = array(
		array( __( 'Pattern', 'zabihi' ), __( 'The pattern, drafted on paper.', 'zabihi' ), 'atelier-03', '', '' ),
		array( __( 'Cut', 'zabihi' ), __( 'Each piece is cut by hand.', 'zabihi' ), '', 'atelier-cut', '40% 50%' ),
		array( __( 'Sew', 'zabihi' ), __( 'Sewn in the atelier.', 'zabihi' ), '', 'atelier-sew', '' ),
		array( __( 'Finish', 'zabihi' ), __( 'Labelled, pressed and finished.', 'zabihi' ), 'atelier-01', '', '50% 40%' ),
	);
	$out   = '<ol class="process">';
	foreach ( $steps as $i => $step ) {
		list( $label, $text, $image, $video, $pos ) = $step;
		$media = $video
			? zabihi_video( $video, $text, $pos )
			: sprintf(
				'<img src="%1$s" alt="%2$s" loading="lazy" width="675" height="900"%3$s>',
				esc_url( $img . $image . '-sm.jpg' ),
				esc_attr( $text ),
				$pos ? ' style="--pos:' . esc_attr( $pos ) . '"' : ''
			);
		$out  .= sprintf(
			'<li class="reveal"><figure><div class="process__media">%1$s</div><figcaption><span class="process__num">%2$s</span><strong>%3$s</strong><span class="process__text">%4$s</span></figcaption></figure></li>',
			$media,
			esc_html( sprintf( '%02d', $i + 1 ) ),
			esc_html( $label ),
			esc_html( $text )
		);
	}
	return $out . '</ol>';
}
add_shortcode( 'zabihi_process', 'zabihi_process' );

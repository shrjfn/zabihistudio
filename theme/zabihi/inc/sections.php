<?php
/**
 * Homepage and atelier sections: hero, image bands, the atelier process, the Paris journal.
 * The markup mirrors preview/js/app.js so both share assets/css/main.css.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

/**
 * One photograph of a slide: a Media Library attachment, or a bundled theme image.
 *
 * @param array  $slide  Slide data from zabihi_get_slides().
 * @param int    $index  0 for the main photo, 1 for the second.
 * @param string $loading 'eager' or 'lazy'.
 * @param string $alt    Alt text.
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
 * Hero: two photographs side by side, one headline, one link.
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
		<div class="hero__caption">
			<?php if ( ! empty( $slide['eyebrow'] ) ) : ?>
				<span class="eyebrow"><?php echo esc_html( $slide['eyebrow'] ); ?></span>
			<?php endif; ?>
			<h1 class="hero__title display"><?php echo esc_html( $slide['title'] ); ?></h1>
			<?php if ( ! empty( $slide['cta'] ) ) : ?>
				<a class="arrow-link" href="<?php echo esc_url( $link ); ?>"><?php echo esc_html( $slide['cta'] ); ?></a>
			<?php endif; ?>
		</div>
	</section>
	<?php
}

/**
 * Image band: a pair of photographs with a short caption, linking to a product or category.
 *
 * @param array $slide Slide data.
 */
function zabihi_band( $slide ) {
	$link = ! empty( $slide['link'] ) ? $slide['link'] : zabihi_home_url();
	?>
	<a class="band" href="<?php echo esc_url( $link ); ?>">
		<div class="band__media">
			<?php
			echo zabihi_slide_image( $slide, 0, 'lazy', $slide['title'] ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in function.
			echo zabihi_slide_image( $slide, 1, 'lazy', '' ); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in function.
			?>
		</div>
		<div class="band__caption reveal">
			<?php if ( ! empty( $slide['eyebrow'] ) ) : ?>
				<span class="eyebrow"><?php echo esc_html( $slide['eyebrow'] ); ?></span>
			<?php endif; ?>
			<h2 class="band__title display"><?php echo esc_html( $slide['title'] ); ?></h2>
			<?php if ( ! empty( $slide['text'] ) ) : ?>
				<p style="margin:0;max-width:40ch"><?php echo esc_html( $slide['text'] ); ?></p>
			<?php endif; ?>
			<?php if ( ! empty( $slide['cta'] ) ) : ?>
				<span class="arrow-link"><?php echo esc_html( $slide['cta'] ); ?></span>
			<?php endif; ?>
		</div>
	</a>
	<?php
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
 * The atelier process: pattern → cut → sew → finish, from the atelier photographs and videos.
 *
 * @param bool $story Show the sentence under each step (atelier page).
 */
function zabihi_process( $story = false ) {
	$img   = ZABIHI_URI . '/assets/img/';
	$steps = array(
		array( __( 'Pattern', 'zabihi' ), __( 'The pattern, drafted on paper.', 'zabihi' ), 'atelier-03', '', '' ),
		array( __( 'Cut', 'zabihi' ), __( 'Each piece is cut by hand.', 'zabihi' ), '', 'atelier-cut', '40% 50%' ),
		array( __( 'Sew', 'zabihi' ), __( 'Sewn in the atelier.', 'zabihi' ), '', 'atelier-sew', '' ),
		array( __( 'Finish', 'zabihi' ), __( 'Labelled, pressed and finished.', 'zabihi' ), 'atelier-01', '', '50% 40%' ),
	);
	echo '<ol class="process' . ( $story ? ' process--story' : '' ) . '">';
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
		printf(
			'<li class="reveal"><figure><div class="process__media">%1$s</div><figcaption><span class="process__num">%2$s</span><span><strong>%3$s</strong>%4$s</span></figcaption></figure></li>',
			$media, // phpcs:ignore WordPress.Security.EscapeOutput -- escaped above.
			esc_html( sprintf( '%02d', $i + 1 ) ),
			esc_html( $label ),
			$story ? '<br><span class="process__text">' . esc_html( $text ) . '</span>' : ''
		);
	}
	echo '</ol>';
}

/**
 * The atelier band used on the homepage.
 */
function zabihi_atelier_band() {
	$atelier = get_page_by_path( 'atelier' );
	$link    = $atelier ? get_permalink( $atelier ) : '';
	?>
	<section class="atelier" aria-labelledby="atelier-title">
		<div class="atelier__head reveal">
			<span class="eyebrow"><?php esc_html_e( 'From the atelier', 'zabihi' ); ?></span>
			<h2 id="atelier-title" class="display"><?php esc_html_e( 'Made by hand', 'zabihi' ); ?></h2>
			<p><?php esc_html_e( 'Every piece begins on paper, then is cut and sewn by hand in small numbers.', 'zabihi' ); ?></p>
			<?php if ( $link ) : ?>
				<a class="arrow-link" href="<?php echo esc_url( $link ); ?>"><?php esc_html_e( 'Visit the atelier', 'zabihi' ); ?></a>
			<?php endif; ?>
		</div>
		<?php zabihi_process( false ); ?>
	</section>
	<?php
}

/**
 * Notes from Paris: a horizontal strip of the trip's photographs.
 */
function zabihi_journal() {
	$img   = ZABIHI_URI . '/assets/img/';
	$notes = array(
		array( 'golestan-06', __( 'Golestan, between takes', 'zabihi' ), '' ),
		array( 'paris-books', __( 'Fashion plates on a bouquiniste stall by the Seine', 'zabihi' ), '50% 40%' ),
		array( 'paris-psyche', __( 'Canova’s Psyche at the Louvre — marble that falls like fabric', 'zabihi' ), '45% 50%' ),
		array( 'paris-street', __( 'A red 2CV, early evening', 'zabihi' ), '50% 60%' ),
		array( 'paris-backstage', __( 'Behind the scenes at the Louvre', 'zabihi' ), '40% 50%' ),
		array( 'satin-detail', __( 'Colour study: alstroemeria on ivory satin', 'zabihi' ), '' ),
	);
	?>
	<section class="journal" id="journal" aria-labelledby="journal-title">
		<div class="section-head"><h2 id="journal-title" class="display"><?php esc_html_e( 'Notes from Paris', 'zabihi' ); ?></h2></div>
		<ul class="journal__track">
			<?php foreach ( $notes as $i => $note ) : ?>
				<li class="reveal"><figure>
					<div class="journal__img"><img src="<?php echo esc_url( $img . $note[0] . '-sm.jpg' ); ?>" alt="<?php echo esc_attr( $note[1] ); ?>" loading="lazy" width="676" height="900"<?php echo $note[2] ? ' style="--pos:' . esc_attr( $note[2] ) . '"' : ''; ?>></div>
					<figcaption><span><?php echo esc_html( sprintf( '%02d', $i + 1 ) ); ?></span><span><?php echo esc_html( $note[1] ); ?></span></figcaption>
				</figure></li>
			<?php endforeach; ?>
		</ul>
	</section>
	<?php
}

<?php
/**
 * "Homepage slides" — the full-screen images on the front page, editable in wp-admin.
 * Each slide: title, excerpt (short line), featured image, optional second image (desktop
 * diptych), small eyebrow line, link and button label. Order with the "Order" field.
 * Translate slides like any post with WPML/Polylang (enable the post type in their settings).
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register the post type.
 */
function zabihi_register_slides() {
	register_post_type(
		'zabihi_slide',
		array(
			'labels'              => array(
				'name'          => __( 'Homepage slides', 'zabihi' ),
				'singular_name' => __( 'Homepage slide', 'zabihi' ),
				'add_new'       => __( 'Add slide', 'zabihi' ),
				'add_new_item'  => __( 'Add slide', 'zabihi' ),
				'edit_item'     => __( 'Edit slide', 'zabihi' ),
			),
			'public'              => false,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'show_in_rest'        => false,
			'exclude_from_search' => true,
			'menu_icon'           => 'dashicons-images-alt2',
			'menu_position'       => 21,
			'supports'            => array( 'title', 'excerpt', 'thumbnail', 'page-attributes' ),
		)
	);
}
add_action( 'init', 'zabihi_register_slides' );

/**
 * Meta box.
 */
function zabihi_slide_meta_box() {
	add_meta_box( 'zabihi-slide', __( 'Slide details', 'zabihi' ), 'zabihi_slide_meta_box_html', 'zabihi_slide', 'normal', 'high' );
}
add_action( 'add_meta_boxes', 'zabihi_slide_meta_box' );

/**
 * Meta box markup.
 *
 * @param WP_Post $post Post.
 */
function zabihi_slide_meta_box_html( $post ) {
	wp_nonce_field( 'zabihi_slide_save', 'zabihi_slide_nonce' );
	$eyebrow = get_post_meta( $post->ID, '_zabihi_eyebrow', true );
	$link    = get_post_meta( $post->ID, '_zabihi_link', true );
	$cta     = get_post_meta( $post->ID, '_zabihi_cta', true );
	$image2  = (int) get_post_meta( $post->ID, '_zabihi_image2', true );
	?>
	<p class="description"><?php esc_html_e( 'Use the featured image for the main photo and the excerpt for the short line under the title.', 'zabihi' ); ?></p>
	<p>
		<label for="zabihi_eyebrow"><strong><?php esc_html_e( 'Small line above the title', 'zabihi' ); ?></strong></label><br>
		<input type="text" class="widefat" id="zabihi_eyebrow" name="zabihi_eyebrow" value="<?php echo esc_attr( $eyebrow ); ?>">
	</p>
	<p>
		<label for="zabihi_link"><strong><?php esc_html_e( 'Link (product, category or page URL)', 'zabihi' ); ?></strong></label><br>
		<input type="url" class="widefat" id="zabihi_link" name="zabihi_link" value="<?php echo esc_attr( $link ); ?>">
	</p>
	<p>
		<label for="zabihi_cta"><strong><?php esc_html_e( 'Button label', 'zabihi' ); ?></strong></label><br>
		<input type="text" class="widefat" id="zabihi_cta" name="zabihi_cta" value="<?php echo esc_attr( $cta ); ?>">
	</p>
	<div class="zabihi-image-field">
		<p><strong><?php esc_html_e( 'Second image (shown beside the featured image on desktop)', 'zabihi' ); ?></strong></p>
		<input type="hidden" name="zabihi_image2" value="<?php echo esc_attr( $image2 ? (string) $image2 : '' ); ?>">
		<div class="zabihi-image-preview" style="margin-bottom:8px">
			<?php
			if ( $image2 ) {
				echo wp_get_attachment_image( $image2, 'medium', false, array( 'style' => 'max-width:200px;height:auto' ) );
			}
			?>
		</div>
		<button type="button" class="button zabihi-image-choose"><?php esc_html_e( 'Choose image', 'zabihi' ); ?></button>
		<button type="button" class="button-link zabihi-image-remove"<?php echo $image2 ? '' : ' hidden'; ?>><?php esc_html_e( 'Remove image', 'zabihi' ); ?></button>
	</div>
	<?php
}

/**
 * Save meta.
 *
 * @param int $post_id Post ID.
 */
function zabihi_slide_save( $post_id ) {
	if ( ! isset( $_POST['zabihi_slide_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['zabihi_slide_nonce'] ) ), 'zabihi_slide_save' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	$text = array(
		'_zabihi_eyebrow' => 'zabihi_eyebrow',
		'_zabihi_cta'     => 'zabihi_cta',
	);
	foreach ( $text as $meta => $field ) {
		$value = isset( $_POST[ $field ] ) ? sanitize_text_field( wp_unslash( $_POST[ $field ] ) ) : '';
		update_post_meta( $post_id, $meta, $value );
	}
	$link = isset( $_POST['zabihi_link'] ) ? esc_url_raw( wp_unslash( $_POST['zabihi_link'] ) ) : '';
	update_post_meta( $post_id, '_zabihi_link', $link );
	$image2 = isset( $_POST['zabihi_image2'] ) ? absint( $_POST['zabihi_image2'] ) : 0;
	if ( $image2 ) {
		update_post_meta( $post_id, '_zabihi_image2', $image2 );
	} else {
		delete_post_meta( $post_id, '_zabihi_image2' );
	}
}
add_action( 'save_post_zabihi_slide', 'zabihi_slide_save' );

/**
 * Admin script for the image picker.
 *
 * @param string $hook Current admin page.
 */
function zabihi_slide_admin_assets( $hook ) {
	$screen = get_current_screen();
	if ( ! $screen || 'zabihi_slide' !== $screen->post_type || ! in_array( $hook, array( 'post.php', 'post-new.php' ), true ) ) {
		return;
	}
	wp_enqueue_media();
	wp_enqueue_script( 'zabihi-admin-slides', ZABIHI_URI . '/assets/js/admin-slides.js', array( 'jquery' ), ZABIHI_VERSION, true );
}
add_action( 'admin_enqueue_scripts', 'zabihi_slide_admin_assets' );

/**
 * Slides for the front page. Falls back to the photos bundled with the theme
 * until slides are created in wp-admin.
 *
 * @return array<int, array<string, mixed>>
 */
function zabihi_get_slides() {
	$posts = get_posts(
		array(
			'post_type'        => 'zabihi_slide',
			'post_status'      => 'publish',
			'posts_per_page'   => 8,
			'orderby'          => array(
				'menu_order' => 'ASC',
				'date'       => 'DESC',
			),
			'suppress_filters' => false, // Lets WPML/Polylang return the current language only.
		)
	);

	$slides = array();
	foreach ( $posts as $p ) {
		$thumb = get_post_thumbnail_id( $p );
		if ( ! $thumb ) {
			continue;
		}
		$slides[] = array(
			'title'   => get_the_title( $p ),
			'text'    => $p->post_excerpt,
			'eyebrow' => get_post_meta( $p->ID, '_zabihi_eyebrow', true ),
			'link'    => get_post_meta( $p->ID, '_zabihi_link', true ),
			'cta'     => get_post_meta( $p->ID, '_zabihi_cta', true ),
			'image'   => (int) $thumb,
			'image2'  => (int) get_post_meta( $p->ID, '_zabihi_image2', true ),
		);
	}

	if ( $slides ) {
		return $slides;
	}

	$shop = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : zabihi_home_url();
	$img  = ZABIHI_URI . '/assets/img/';
	return array(
		// Hero: Golestan on the steps beside Aseman at the Louvre — the two new pieces.
		array(
			'eyebrow' => __( 'New collection', 'zabihi' ),
			'title'   => __( 'The Paris Edit', 'zabihi' ),
			'text'    => '',
			'cta'     => __( 'Shop new arrivals', 'zabihi' ),
			'link'    => $shop,
			'src'     => $img . 'aseman-02.jpg',
			'src2'    => $img . 'golestan-05.jpg',
			'pos'     => array( '50% 35%', '50% 45%' ),
		),
		array(
			'eyebrow' => '',
			'title'   => __( 'Sky-blue jacquard', 'zabihi' ),
			'text'    => '',
			'cta'     => __( 'Introducing the Aseman kaftan', 'zabihi' ),
			'link'    => $shop,
			'src'     => $img . 'aseman-01.jpg',
			'src2'    => '',
			'pos'     => array( '50% 30%', '' ),
		),
		array(
			'eyebrow' => '',
			'title'   => __( 'Jacquard in turquoise and gold', 'zabihi' ),
			'text'    => '',
			'cta'     => __( 'Discover Golestan', 'zabihi' ),
			'link'    => $shop,
			'src'     => $img . 'golestan-03.jpg',
			'src2'    => '',
			'pos'     => array( '50% 30%', '' ),
		),
		array(
			'eyebrow' => '',
			'title'   => __( 'Evening cape', 'zabihi' ),
			'text'    => '',
			'cta'     => __( 'Discover Mahtab', 'zabihi' ),
			'link'    => $shop,
			'src'     => $img . 'mahtab-02.jpg',
			'src2'    => '',
			'pos'     => array( '50% 40%', '' ),
		),
	);
}

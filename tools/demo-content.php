<?php
/**
 * Creates the sample products (with photos), categories, the customer care and legal pages, and menus.
 * Prices / sizes / composition are PLACEHOLDERS — edit them in WooCommerce afterwards.
 *
 * Run on a site with the Zabihi theme + WooCommerce active:
 *   wp eval-file tools/demo-content.php
 * (Also used by tools/playground/blueprint.json for local testing.)
 *
 * Safe to re-run: existing products (same SKU) and pages (same slug) are skipped.
 */

if ( ! defined( 'ABSPATH' ) ) {
	require_once getenv( 'WP_LOAD' ) ? getenv( 'WP_LOAD' ) : '/wordpress/wp-load.php';
}
require_once ABSPATH . 'wp-admin/includes/image.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/media.php';

if ( ! class_exists( 'WooCommerce' ) ) {
	echo "WooCommerce is not active.\n";
	return;
}

$zabihi_img_dir = get_template_directory() . '/assets/img/';

/**
 * Import a bundled photo into the media library (once).
 */
$zabihi_import = function ( $name ) use ( $zabihi_img_dir ) {
	$existing = get_posts(
		array(
			'post_type'   => 'attachment',
			'meta_key'    => '_zabihi_source',
			'meta_value'  => $name,
			'numberposts' => 1,
			'fields'      => 'ids',
		)
	);
	if ( $existing ) {
		return (int) $existing[0];
	}
	$tmp = wp_tempnam( $name . '.jpg' );
	copy( $zabihi_img_dir . $name . '.jpg', $tmp );
	$id = media_handle_sideload(
		array(
			'name'     => 'zabihi-' . $name . '.jpg',
			'tmp_name' => $tmp,
		),
		0
	);
	if ( is_wp_error( $id ) ) {
		echo 'Image error: ' . $id->get_error_message() . "\n";
		return 0;
	}
	update_post_meta( $id, '_zabihi_source', $name );
	return (int) $id;
};

/**
 * Get or create a product category.
 */
$zabihi_cat = function ( $name ) {
	$term = get_term_by( 'name', $name, 'product_cat' );
	if ( $term ) {
		return (int) $term->term_id;
	}
	$res = wp_insert_term( $name, 'product_cat' );
	return is_wp_error( $res ) ? 0 : (int) $res['term_id'];
};

$zabihi_products = array(
	array(
		'sku'    => 'ZS-ASEMAN',
		'name'   => 'Aseman Kaftan',
		'cat'    => 'Kaftans',
		'price'  => '460',
		'sizes'  => array( 'S', 'M', 'L' ),
		'images' => array( 'aseman-01', 'aseman-04', 'aseman-03', 'aseman-02' ),
		'short'  => 'Pale sky-blue jacquard with a tonal floral pattern.',
		'desc'   => 'A long kaftan in pale sky-blue jacquard, woven with a tonal floral pattern. Wide sleeves and an easy, straight fall.',
		'comp'   => 'Jacquard (placeholder)',
		'care'   => 'Dry clean only (placeholder)',
	),
	array(
		'sku'    => 'ZS-GOLESTAN',
		'name'   => 'Golestan Kaftan',
		'cat'    => 'Kaftans',
		'price'  => '480',
		'sizes'  => array( 'S', 'M', 'L' ),
		'images' => array( 'golestan-03', 'golestan-04', 'golestan-08', 'golestan-09' ),
		'featured' => true, // the homepage two-up shows its last two gallery photos
		'short'  => 'Black jacquard with oversized turquoise and gold blooms.',
		'desc'   => 'A floor-length kaftan in black jacquard with oversized blooms in turquoise and gold. Sheer panels at the yoke and sleeves let the light through; the batwing cut moves freely.',
		'comp'   => 'Jacquard with metallic thread (placeholder)',
		'care'   => 'Dry clean only (placeholder)',
	),
	array(
		'sku'    => 'ZS-MAHTAB',
		'name'   => 'Mahtab Cape',
		'cat'    => 'Capes',
		'price'  => '420',
		'sizes'  => array( 'One size' ),
		'images' => array( 'mahtab-01', 'mahtab-03' ),
		'short'  => 'Ivory organza with raised gold-thread embroidery.',
		'desc'   => 'A cape-kaftan in ivory organza traced with raised gold-thread embroidery. Cut wide and light, to wear open over trousers or a slip dress.',
		'comp'   => 'Organza with gold-thread embroidery (placeholder)',
		'care'   => 'Dry clean only (placeholder)',
	),
);

foreach ( $zabihi_products as $data ) {
	if ( wc_get_product_id_by_sku( $data['sku'] ) ) {
		echo "Skip {$data['sku']} (exists)\n";
		continue;
	}
	$image_ids = array_filter( array_map( $zabihi_import, $data['images'] ) );

	$product = new WC_Product_Variable();
	$product->set_name( $data['name'] );
	$product->set_sku( $data['sku'] );
	$product->set_status( 'publish' );
	$product->set_featured( ! empty( $data['featured'] ) );
	$product->set_short_description( $data['short'] );
	$product->set_description( $data['desc'] );
	$product->set_category_ids( array_filter( array( $zabihi_cat( $data['cat'] ) ) ) );
	$product->set_image_id( (int) array_shift( $image_ids ) );
	$product->set_gallery_image_ids( $image_ids );

	$size = new WC_Product_Attribute();
	$size->set_name( 'Size' );
	$size->set_options( $data['sizes'] );
	$size->set_visible( false );
	$size->set_variation( true );

	$comp = new WC_Product_Attribute();
	$comp->set_name( 'Composition' );
	$comp->set_options( array( $data['comp'] ) );
	$comp->set_visible( true );

	$care = new WC_Product_Attribute();
	$care->set_name( 'Care' );
	$care->set_options( array( $data['care'] ) );
	$care->set_visible( true );

	$product->set_attributes( array( $size, $comp, $care ) );
	$parent_id = $product->save();

	foreach ( $data['sizes'] as $s ) {
		$v = new WC_Product_Variation();
		$v->set_parent_id( $parent_id );
		$v->set_attributes( array( 'size' => $s ) );
		$v->set_regular_price( $data['price'] );
		$v->set_manage_stock( false );
		$v->set_stock_status( 'instock' );
		$v->save();
	}
	WC_Product_Variable::sync( $parent_id );
	echo "Created {$data['name']} (#{$parent_id})\n";
}

/* Primary menu: shop + categories (only if no menu is assigned yet). */
$locations = get_theme_mod( 'nav_menu_locations', array() );
if ( empty( $locations['primary'] ) ) {
	$menu_id = wp_create_nav_menu( 'Main menu ' . wp_generate_password( 4, false ) );
	if ( ! is_wp_error( $menu_id ) ) {
		wp_update_nav_menu_item(
			$menu_id,
			0,
			array(
				'menu-item-title'  => 'Shop all',
				'menu-item-url'    => wc_get_page_permalink( 'shop' ),
				'menu-item-status' => 'publish',
			)
		);
		foreach ( array( 'Kaftans', 'Capes' ) as $c ) {
			$term = get_term_by( 'name', $c, 'product_cat' );
			if ( $term ) {
				wp_update_nav_menu_item(
					$menu_id,
					0,
					array(
						'menu-item-title'     => $c,
						'menu-item-object'    => 'product_cat',
						'menu-item-object-id' => $term->term_id,
						'menu-item-type'      => 'taxonomy',
						'menu-item-status'    => 'publish',
					)
				);
			}
		}
		$locations['primary'] = $menu_id;
		set_theme_mod( 'nav_menu_locations', $locations );
	}
}

/*
 * Customer care and legal pages: headings only, in the site language, waiting for the client's text.
 * Fill them in under Pages (the preview shows the same skeleton, see INFO in preview/js/app.js).
 */
$zabihi_size_chart = function () {
	$cols = array( __( 'Bust', 'zabihi' ), __( 'Waist', 'zabihi' ), __( 'Hips', 'zabihi' ), __( 'Length', 'zabihi' ) );
	$html = '<thead><tr><th>' . esc_html__( 'Size', 'zabihi' ) . '</th>';
	foreach ( $cols as $col ) {
		$html .= '<th>' . esc_html( $col ) . '</th>';
	}
	$html .= '</tr></thead><tbody>';
	foreach ( array( 'S', 'M', 'L', __( 'One size', 'zabihi' ) ) as $size ) {
		$html .= '<tr><td>' . esc_html( $size ) . '</td>' . str_repeat( '<td>–</td>', count( $cols ) ) . '</tr>';
	}
	return "<!-- wp:table {\"hasFixedLayout\":false} -->\n<figure class=\"wp-block-table\"><table>" . $html . "</tbody></table></figure>\n<!-- /wp:table -->\n\n";
};

$zabihi_todo = "<!-- wp:paragraph -->\n<p>" . esc_html__( 'Text coming soon.', 'zabihi' ) . "</p>\n<!-- /wp:paragraph -->\n\n";

/* Menu location => page slug => title and sections (heading => content). '' = no menu: footer.php links the payment page itself. */
$zabihi_pages = array(
	'footer' => array(
		'shipping'   => array(
			'title'    => __( 'Shipping', 'zabihi' ),
			'sections' => array(
				__( 'Where we deliver', 'zabihi' )          => $zabihi_todo,
				__( 'Delivery time', 'zabihi' )             => $zabihi_todo,
				__( 'Shipping costs and duties', 'zabihi' ) => $zabihi_todo,
			),
		),
		'returns'    => array(
			'title'    => __( 'Returns', 'zabihi' ),
			'sections' => array(
				__( 'Return conditions', 'zabihi' )     => $zabihi_todo,
				__( 'How to return an item', 'zabihi' ) => $zabihi_todo,
				__( 'Refunds', 'zabihi' )               => $zabihi_todo,
			),
		),
		'size-guide' => array(
			'title'    => __( 'Size guide', 'zabihi' ),
			'sections' => array(
				__( 'Size chart (cm)', 'zabihi' ) => $zabihi_size_chart(),
				__( 'How to measure', 'zabihi' )  => $zabihi_todo,
			),
		),
	),
	''       => array(
		'payment' => array(
			'title'    => __( 'Payment', 'zabihi' ),
			'sections' => array(
				__( 'Accepted payment methods', 'zabihi' ) => $zabihi_todo,
				__( 'Currencies', 'zabihi' )               => $zabihi_todo,
				__( 'Payment security', 'zabihi' )         => $zabihi_todo,
			),
		),
	),
	'legal'  => array(
		'legal-notice'   => array(
			'title'    => __( 'Legal notice', 'zabihi' ),
			'sections' => array(
				__( 'Company details', 'zabihi' ) => $zabihi_todo,
				__( 'Contact', 'zabihi' )         => $zabihi_todo,
				__( 'Website hosting', 'zabihi' ) => $zabihi_todo,
			),
		),
		'privacy-policy' => array(
			'title'    => __( 'Privacy policy', 'zabihi' ),
			'sections' => array(
				__( 'Data we collect', 'zabihi' )      => $zabihi_todo,
				__( 'How we use your data', 'zabihi' ) => $zabihi_todo,
				__( 'Cookies', 'zabihi' )              => $zabihi_todo,
				__( 'Your rights', 'zabihi' )          => $zabihi_todo,
			),
		),
		'terms-of-sale'  => array(
			'title'    => __( 'Terms of sale', 'zabihi' ),
			'sections' => array(
				__( 'Orders and prices', 'zabihi' )   => $zabihi_todo,
				__( 'Payment', 'zabihi' )             => $zabihi_todo,
				__( 'Delivery', 'zabihi' )            => $zabihi_todo,
				__( 'Right of withdrawal', 'zabihi' ) => $zabihi_todo,
			),
		),
	),
);

/**
 * Get or create a page. Returns its ID, or 0 if it can't go in a menu yet (error, or an existing draft).
 */
$zabihi_page = function ( $slug, $data ) {
	$existing = get_page_by_path( $slug );
	// A new WordPress comes with a sample "Privacy Policy" draft: replace it, but only if nobody has edited it.
	$is_sample = $existing && 'draft' === $existing->post_status
		&& (int) get_option( 'wp_page_for_privacy_policy' ) === $existing->ID
		&& $existing->post_date === $existing->post_modified;

	if ( $existing && ! $is_sample ) {
		echo "Skip page {$slug} (exists, {$existing->post_status})\n";
		return 'publish' === $existing->post_status ? $existing->ID : 0;
	}

	$content = '';
	foreach ( $data['sections'] as $heading => $body ) {
		$content .= "<!-- wp:heading -->\n<h2 class=\"wp-block-heading\">" . esc_html( $heading ) . "</h2>\n<!-- /wp:heading -->\n\n" . $body;
	}
	$page_id = wp_insert_post(
		wp_slash(
			array(
				'ID'           => $is_sample ? $existing->ID : 0,
				'post_type'    => 'page',
				'post_status'  => 'publish',
				'post_name'    => $slug,
				'post_title'   => $data['title'],
				'post_content' => trim( $content ),
			)
		),
		true
	);
	if ( is_wp_error( $page_id ) ) {
		echo "Page error ({$slug}): " . $page_id->get_error_message() . "\n";
		return 0;
	}
	echo "Created page {$slug} (#{$page_id})\n";
	return $page_id;
};

/* Create the pages, and a footer and a legal menu with them (only where no menu is assigned yet). */
foreach ( $zabihi_pages as $location => $pages ) {
	$page_ids = array();
	foreach ( $pages as $slug => $data ) {
		$page_ids[ $slug ] = $zabihi_page( $slug, $data );
	}
	$page_ids = array_filter( $page_ids );

	// The create-account form and the checkout link to this page.
	if ( ! empty( $page_ids['privacy-policy'] ) && ! get_option( 'wp_page_for_privacy_policy' ) ) {
		update_option( 'wp_page_for_privacy_policy', $page_ids['privacy-policy'] );
	}

	$locations = get_theme_mod( 'nav_menu_locations', array() );
	if ( '' === $location || ! empty( $locations[ $location ] ) || ! $page_ids ) {
		continue;
	}
	$menu_id = wp_create_nav_menu( ucfirst( $location ) . ' menu ' . wp_generate_password( 4, false ) );
	if ( is_wp_error( $menu_id ) ) {
		continue;
	}
	foreach ( $page_ids as $page_id ) {
		wp_update_nav_menu_item(
			$menu_id,
			0,
			array(
				'menu-item-object'    => 'page',
				'menu-item-object-id' => $page_id,
				'menu-item-type'      => 'post_type',
				'menu-item-status'    => 'publish',
			)
		);
	}
	$locations[ $location ] = $menu_id;
	set_theme_mod( 'nav_menu_locations', $locations );
}

/* Prices are entered including VAT (required for consumer prices in France). */
update_option( 'woocommerce_prices_include_tax', 'yes' );
update_option( 'woocommerce_currency', 'EUR' );

echo "Done.\n";

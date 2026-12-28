<?php
/**
 * Creates the two sample products (with photos), categories and menus.
 * Prices / sizes / composition are PLACEHOLDERS — edit them in WooCommerce afterwards.
 *
 * Run on a site with the Zabihi theme + WooCommerce active:
 *   wp eval-file tools/demo-content.php
 * (Also used by tools/playground/blueprint.json for local testing.)
 *
 * Safe to re-run: existing products with the same SKU are skipped.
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
		'images' => array( 'golestan-03', 'golestan-04', 'golestan-06', 'golestan-08', 'golestan-09' ),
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

/* Prices are entered including VAT (required for consumer prices in France). */
update_option( 'woocommerce_prices_include_tax', 'yes' );
update_option( 'woocommerce_currency', 'EUR' );

echo "Done.\n";

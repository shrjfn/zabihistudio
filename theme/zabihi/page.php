<?php
/**
 * Pages (About, legal pages, and WooCommerce cart/checkout/account).
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
get_header();
$zabihi_wide = zabihi_is_shop_utility_page();
$zabihi_auth = zabihi_is_auth_page(); // the log-in tabs act as the visible title
?>
<main id="main" class="site-main" tabindex="-1">
	<?php
	while ( have_posts() ) :
		the_post();
		?>
		<article id="post-<?php the_ID(); ?>" <?php post_class( $zabihi_auth ? 'page-wide page-auth' : ( $zabihi_wide ? 'page-wide' : 'prose' ) ); ?>>
			<?php if ( $zabihi_wide ) : ?>
				<h1 class="<?php echo $zabihi_auth ? 'screen-reader-text' : 'page-title'; ?>"><?php the_title(); ?></h1>
			<?php else : ?>
				<h1><?php the_title(); ?></h1>
			<?php endif; ?>
			<?php
			the_content();
			wp_link_pages(
				array(
					'before' => '<nav class="page-links">' . esc_html__( 'Pages:', 'zabihi' ),
					'after'  => '</nav>',
				)
			);
			?>
		</article>
	<?php endwhile; ?>
</main>
<?php
get_footer();

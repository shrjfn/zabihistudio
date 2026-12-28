<?php
/**
 * 404.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
get_header();
?>
<main id="main" class="site-main" tabindex="-1">
	<section class="not-found">
		<h1><?php esc_html_e( 'Page not found', 'zabihi' ); ?></h1>
		<p class="muted"><?php esc_html_e( 'The page you are looking for does not exist or has moved.', 'zabihi' ); ?></p>
		<a class="btn" href="<?php echo esc_url( zabihi_home_url() ); ?>"><?php esc_html_e( 'Back to home', 'zabihi' ); ?></a>
	</section>
</main>
<?php
get_footer();

<?php
/**
 * Footer, laid out like the reference site: "Subscribe for updates" and three link columns
 * on the surface colour, then the wordmark across the full width.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
$zabihi_newsletter = trim( (string) get_theme_mod( 'zabihi_newsletter_shortcode', '' ) );
$zabihi_instagram  = zabihi_instagram_url();
$zabihi_whatsapp   = zabihi_whatsapp_url();
?>
<footer class="site-footer">
	<div class="footer-top">
		<div class="footer-news">
			<h2><?php esc_html_e( 'Subscribe for updates', 'zabihi' ); ?></h2>
			<?php if ( $zabihi_newsletter ) : ?>
				<?php echo do_shortcode( $zabihi_newsletter ); // phpcs:ignore WordPress.Security.EscapeOutput -- shortcode output. ?>
			<?php endif; ?>
			<p class="news-form__note"><?php esc_html_e( 'Be the first to see new pieces and private previews.', 'zabihi' ); ?></p>
		</div>

		<div class="footer-cols">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'footer',
					'container'      => false,
					'depth'          => 1,
					'fallback_cb'    => false,
				)
			);
			wp_nav_menu(
				array(
					'theme_location' => 'legal',
					'container'      => false,
					'depth'          => 1,
					'fallback_cb'    => false,
				)
			);
			?>
			<ul>
				<?php if ( $zabihi_instagram ) : ?>
					<li><a href="<?php echo esc_url( $zabihi_instagram ); ?>" target="_blank" rel="noopener">Instagram</a></li>
				<?php endif; ?>
				<?php if ( $zabihi_whatsapp ) : ?>
					<li><a href="<?php echo esc_url( $zabihi_whatsapp ); ?>" target="_blank" rel="noopener">WhatsApp</a></li>
				<?php endif; ?>
				<?php if ( count( zabihi_languages() ) > 1 ) : ?>
					<li><?php zabihi_language_switcher( 'names' ); ?></li>
				<?php endif; ?>
				<?php if ( zabihi_has_currency_switcher() ) : ?>
					<li><?php zabihi_currency_switcher(); ?></li>
				<?php endif; ?>
				<li>&copy; <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?></li>
			</ul>
		</div>
	</div>

	<div class="footer-wordmark" aria-hidden="true">ZABIHI</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>

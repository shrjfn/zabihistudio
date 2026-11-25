<?php
/**
 * Footer: newsletter, customer care, social, payment, languages, legal, wordmark.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
$zabihi_newsletter = trim( (string) get_theme_mod( 'zabihi_newsletter_shortcode', '' ) );
$zabihi_instagram  = zabihi_instagram_url();
$zabihi_whatsapp   = zabihi_whatsapp_url();
?>
<footer class="site-footer">
	<?php if ( $zabihi_newsletter ) : ?>
		<div class="footer-news reveal">
			<h2><?php esc_html_e( 'Join our newsletter', 'zabihi' ); ?></h2>
			<p><?php esc_html_e( 'Be the first to see new pieces and private previews.', 'zabihi' ); ?></p>
			<?php echo do_shortcode( $zabihi_newsletter ); // phpcs:ignore WordPress.Security.EscapeOutput -- shortcode output. ?>
		</div>
	<?php endif; ?>

	<div class="footer-cols">
		<div>
			<h3 class="ui"><?php esc_html_e( 'Customer care', 'zabihi' ); ?></h3>
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'footer',
					'container'      => false,
					'depth'          => 1,
					'fallback_cb'    => false,
				)
			);
			?>
		</div>
		<?php if ( $zabihi_instagram || $zabihi_whatsapp ) : ?>
			<div>
				<h3 class="ui"><?php esc_html_e( 'Follow us', 'zabihi' ); ?></h3>
				<ul>
					<?php if ( $zabihi_instagram ) : ?>
						<li><a href="<?php echo esc_url( $zabihi_instagram ); ?>" target="_blank" rel="noopener">Instagram</a></li>
					<?php endif; ?>
					<?php if ( $zabihi_whatsapp ) : ?>
						<li><a href="<?php echo esc_url( $zabihi_whatsapp ); ?>" target="_blank" rel="noopener">WhatsApp</a></li>
					<?php endif; ?>
				</ul>
			</div>
		<?php endif; ?>
		<div>
			<h3 class="ui"><?php esc_html_e( 'Payment', 'zabihi' ); ?></h3>
			<p><?php esc_html_e( 'Secure payment by card, Apple Pay and Google Pay.', 'zabihi' ); ?></p>
			<p class="muted"><?php esc_html_e( 'Delivery to France and the United Arab Emirates.', 'zabihi' ); ?></p>
		</div>
		<?php if ( count( zabihi_languages() ) > 1 ) : ?>
			<div>
				<h3 class="ui"><?php esc_html_e( 'Language', 'zabihi' ); ?></h3>
				<?php zabihi_language_switcher( 'names' ); ?>
			</div>
		<?php endif; ?>
	</div>

	<div class="footer-legal">
		<?php
		wp_nav_menu(
			array(
				'theme_location' => 'legal',
				'container'      => false,
				'depth'          => 1,
				'fallback_cb'    => false,
			)
		);
		?>
		<span>&copy; <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?>. <?php esc_html_e( 'All rights reserved.', 'zabihi' ); ?></span>
	</div>

	<div class="footer-wordmark" aria-hidden="true">ZABIHI</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>

<?php
/**
 * Footer: customer care, social, payment, languages, legal, wordmark.
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
$zabihi_instagram  = zabihi_instagram_url();
$zabihi_whatsapp   = zabihi_whatsapp_url();
$zabihi_payment    = zabihi_page_url( 'payment' );
?>
<footer class="site-footer">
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
			<?php if ( $zabihi_payment ) : ?>
				<p><a href="<?php echo esc_url( $zabihi_payment ); ?>"><?php esc_html_e( 'Secure payment by bank card', 'zabihi' ); ?></a></p>
			<?php else : ?>
				<p><?php esc_html_e( 'Secure payment by bank card', 'zabihi' ); ?></p>
			<?php endif; ?>
		</div>
		<?php if ( count( zabihi_languages() ) > 1 || zabihi_has_currency_switcher() ) : ?>
			<div class="footer-options">
				<?php if ( count( zabihi_languages() ) > 1 ) : ?>
					<h3 class="ui"><?php esc_html_e( 'Language', 'zabihi' ); ?></h3>
					<?php zabihi_language_switcher( 'names' ); ?>
				<?php endif; ?>
				<?php if ( zabihi_has_currency_switcher() ) : ?>
					<h3 class="ui"><?php esc_html_e( 'Currency', 'zabihi' ); ?></h3>
					<?php zabihi_currency_switcher(); ?>
				<?php endif; ?>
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

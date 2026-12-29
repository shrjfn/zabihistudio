<?php
/**
 * Log in / create account: one form at a time with two tabs, beside the studio's card.
 *
 * Overrides woocommerce/templates/myaccount/form-login.php. The field names, nonces and hooks are
 * WooCommerce's own, so it does the actual log-in, registration and error messages.
 * The tabs are plain links (?view=register); account.js swaps the forms without a page load.
 *
 * @package Zabihi
 * @version 9.9.0
 */

defined( 'ABSPATH' ) || exit;

$zabihi_can_register = 'yes' === get_option( 'woocommerce_enable_myaccount_registration' );
$zabihi_own_password = 'no' === get_option( 'woocommerce_registration_generate_password' );
$zabihi_own_username = 'no' === get_option( 'woocommerce_registration_generate_username' );
$zabihi_login_url    = wc_get_page_permalink( 'myaccount' );

// phpcs:disable WordPress.Security.NonceVerification -- only refills the form; WooCommerce checks the nonce when it handles the post.
$zabihi_is_register = $zabihi_can_register && ( isset( $_POST['register'] ) || ( ! isset( $_POST['login'] ) && isset( $_GET['view'] ) && 'register' === $_GET['view'] ) );
$zabihi_username    = ! empty( $_POST['username'] ) && is_string( $_POST['username'] ) ? sanitize_text_field( wp_unslash( $_POST['username'] ) ) : '';
$zabihi_email       = ! empty( $_POST['email'] ) && is_string( $_POST['email'] ) ? sanitize_text_field( wp_unslash( $_POST['email'] ) ) : '';
// phpcs:enable
?>
<div class="auth">
	<div class="auth__panel">
		<div class="auth__tabs">
			<a href="<?php echo esc_url( $zabihi_login_url ); ?>" data-auth="login"<?php echo $zabihi_is_register ? '' : ' aria-current="true"'; ?>><?php esc_html_e( 'Log in', 'zabihi' ); ?></a>
			<?php if ( $zabihi_can_register ) : ?>
				<a href="<?php echo esc_url( add_query_arg( 'view', 'register', $zabihi_login_url ) ); ?>" data-auth="register"<?php echo $zabihi_is_register ? ' aria-current="true"' : ''; ?>><?php esc_html_e( 'Create account', 'zabihi' ); ?></a>
			<?php endif; ?>
		</div>

		<?php do_action( 'woocommerce_before_customer_login_form' ); ?>

		<div id="auth-login"<?php echo $zabihi_is_register ? ' hidden' : ''; ?>>
			<form class="woocommerce-form woocommerce-form-login login" method="post" action="<?php echo esc_url( $zabihi_login_url ); ?>">
				<?php do_action( 'woocommerce_login_form_start' ); ?>

				<p class="woocommerce-form-row form-row form-row-wide">
					<label for="username"><?php esc_html_e( 'Email or username', 'zabihi' ); ?></label>
					<input type="text" class="woocommerce-Input woocommerce-Input--text input-text" name="username" id="username" autocomplete="username" autocapitalize="none" spellcheck="false" dir="ltr" value="<?php echo esc_attr( $zabihi_is_register ? '' : $zabihi_username ); ?>" required>
				</p>
				<p class="woocommerce-form-row form-row form-row-wide">
					<label for="password"><?php esc_html_e( 'Password', 'zabihi' ); ?></label>
					<input type="password" class="woocommerce-Input woocommerce-Input--text input-text" name="password" id="password" autocomplete="current-password" dir="ltr" required>
				</p>

				<?php do_action( 'woocommerce_login_form' ); ?>

				<div class="auth__row">
					<label class="woocommerce-form__label woocommerce-form__label-for-checkbox woocommerce-form-login__rememberme">
						<input class="woocommerce-form__input woocommerce-form__input-checkbox" name="rememberme" type="checkbox" id="rememberme" value="forever"> <span><?php esc_html_e( 'Remember me', 'zabihi' ); ?></span>
					</label>
					<a class="woocommerce-LostPassword" href="<?php echo esc_url( wp_lostpassword_url() ); ?>"><?php esc_html_e( 'Forgot your password?', 'zabihi' ); ?></a>
				</div>

				<?php wp_nonce_field( 'woocommerce-login', 'woocommerce-login-nonce' ); ?>
				<button type="submit" class="woocommerce-button button alt woocommerce-form-login__submit" name="login" value="1"><?php esc_html_e( 'Log in', 'zabihi' ); ?></button>

				<?php do_action( 'woocommerce_login_form_end' ); ?>
			</form>
		</div>

		<?php if ( $zabihi_can_register ) : ?>
			<div id="auth-register"<?php echo $zabihi_is_register ? '' : ' hidden'; ?>>
				<form class="woocommerce-form woocommerce-form-register register" method="post" action="<?php echo esc_url( add_query_arg( 'view', 'register', $zabihi_login_url ) ); ?>" <?php do_action( 'woocommerce_register_form_tag' ); ?>>
					<p class="auth__intro"><?php esc_html_e( 'Follow your orders and check out faster.', 'zabihi' ); ?></p>

					<?php do_action( 'woocommerce_register_form_start' ); ?>

					<?php if ( $zabihi_own_username ) : ?>
						<p class="woocommerce-form-row form-row form-row-wide">
							<label for="reg_username"><?php esc_html_e( 'Username', 'zabihi' ); ?></label>
							<input type="text" class="woocommerce-Input woocommerce-Input--text input-text" name="username" id="reg_username" autocomplete="username" autocapitalize="none" spellcheck="false" dir="ltr" value="<?php echo esc_attr( $zabihi_is_register ? $zabihi_username : '' ); ?>" required>
						</p>
					<?php endif; ?>

					<p class="woocommerce-form-row form-row form-row-wide">
						<label for="reg_email"><?php esc_html_e( 'Email address', 'zabihi' ); ?></label>
						<input type="email" class="woocommerce-Input woocommerce-Input--text input-text" name="email" id="reg_email" autocomplete="email" dir="ltr" value="<?php echo esc_attr( $zabihi_email ); ?>" required>
					</p>

					<?php if ( $zabihi_own_password ) : ?>
						<p class="woocommerce-form-row form-row form-row-wide">
							<label for="reg_password"><?php esc_html_e( 'Password', 'zabihi' ); ?></label>
							<input type="password" class="woocommerce-Input woocommerce-Input--text input-text" name="password" id="reg_password" autocomplete="new-password" dir="ltr" required>
						</p>
					<?php else : ?>
						<p class="auth__intro"><?php esc_html_e( 'A link to set a password will be sent to your email address.', 'zabihi' ); ?></p>
					<?php endif; ?>

					<?php do_action( 'woocommerce_register_form' ); // Prints the privacy text. ?>

					<?php wp_nonce_field( 'woocommerce-register', 'woocommerce-register-nonce' ); ?>
					<button type="submit" class="woocommerce-Button woocommerce-button button alt woocommerce-form-register__submit" name="register" value="1"><?php esc_html_e( 'Create account', 'zabihi' ); ?></button>

					<?php do_action( 'woocommerce_register_form_end' ); ?>
				</form>
			</div>
		<?php endif; ?>

		<?php do_action( 'woocommerce_after_customer_login_form' ); ?>
	</div>

	<div class="auth__media" aria-hidden="true">
		<img src="<?php echo esc_url( ZABIHI_URI . '/assets/img/wordmark-card.jpg' ); ?>" alt="" width="1800" height="1391">
	</div>
</div>

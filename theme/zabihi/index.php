<?php
/**
 * Fallback template (blog, archives, search results for posts, single posts).
 *
 * @package Zabihi
 */

defined( 'ABSPATH' ) || exit;
get_header();
?>
<main id="main" class="site-main" tabindex="-1">
	<?php if ( is_singular() ) : ?>
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<article id="post-<?php the_ID(); ?>" <?php post_class( 'prose' ); ?>>
				<h1><?php the_title(); ?></h1>
				<?php the_content(); ?>
			</article>
		<?php endwhile; ?>
	<?php else : ?>
		<div class="page-head">
			<h1 class="page-title">
				<?php
				if ( is_search() ) {
					/* translators: %s: search query */
					printf( esc_html__( 'Search results for “%s”', 'zabihi' ), esc_html( get_search_query() ) );
				} else {
					echo esc_html( wp_strip_all_tags( get_the_archive_title() ) );
				}
				?>
			</h1>
		</div>
		<?php if ( have_posts() ) : ?>
			<ul class="entry-list">
				<?php
				while ( have_posts() ) :
					the_post();
					?>
					<li <?php post_class(); ?>>
						<?php if ( has_post_thumbnail() ) : ?>
							<a href="<?php the_permalink(); ?>"><?php the_post_thumbnail( 'large' ); ?></a>
						<?php endif; ?>
						<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
						<?php the_excerpt(); ?>
						<a class="ui" href="<?php the_permalink(); ?>"><?php esc_html_e( 'Read more', 'zabihi' ); ?></a>
					</li>
				<?php endwhile; ?>
			</ul>
			<div class="prose"><?php the_posts_pagination(); ?></div>
		<?php else : ?>
			<p class="prose muted"><?php esc_html_e( 'Nothing found.', 'zabihi' ); ?></p>
		<?php endif; ?>
	<?php endif; ?>
</main>
<?php
get_footer();

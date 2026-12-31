export interface WpPluginFile {
  path: string;
  title: string;
  description: string;
  language: 'php' | 'txt';
  content: string;
}

export const CURRENT_PLUGIN_VERSION = '1.0.0';

function escapePhpSingleQuote(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export function buildWpPluginFiles(baseUrl: string, unifiedKey: string): WpPluginFile[] {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const defaultApiUrl = `${cleanBase}/api/wp-plugin/generate`;
  const phpApiUrl = escapePhpSingleQuote(defaultApiUrl);
  const phpUnifiedKey = escapePhpSingleQuote(unifiedKey.trim());

  const mainPluginPhp = `<?php
/**
 * Plugin Name:       SEO Category & Blog Studio (Tiroojh Edition)
 * Plugin URI:        ${cleanBase}
 * Description:       بروزرسانی و نگارش جدید محتوای سئو شده برای دسته‌بندی محصولات ووکامرس (product_cat) و مقالات وبلاگ وردپرس مطابق تمام قوانین سئو تیروژ، بدون نیم‌فاصله، با اتصال کلید API واحد و بکاپ یک‌کلیکی.
 * Version:           ${CURRENT_PLUGIN_VERSION}
 * Requires at least: 5.8
 * Requires PHP:      7.4
 * Author:            Tiroojh SEO Studio
 * Text Domain:       seo-cat-blog-studio
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'SCACB_VERSION', '${CURRENT_PLUGIN_VERSION}' );
define( 'SCACB_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'SCACB_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'SCACB_DEFAULT_API_URL', '${phpApiUrl}' );
define( 'SCACB_DEFAULT_SYNC_KEY', '${phpUnifiedKey}' );

require_once SCACB_PLUGIN_DIR . 'includes/class-scacb-sanitizer.php';
require_once SCACB_PLUGIN_DIR . 'includes/class-scacb-extractor.php';
require_once SCACB_PLUGIN_DIR . 'includes/class-scacb-api.php';
require_once SCACB_PLUGIN_DIR . 'includes/class-scacb-admin.php';

/**
 * Returns the single Unified Connection Key used across both Studio and WordPress.
 */
function scacb_get_unified_key() {
	$key = trim( (string) get_option( 'scacb_sync_secret', '' ) );
	if ( '' === $key && '' !== SCACB_DEFAULT_SYNC_KEY ) {
		$key = SCACB_DEFAULT_SYNC_KEY;
		update_option( 'scacb_sync_secret', $key );
	}
	if ( '' === $key ) {
		if ( function_exists( 'wp_generate_password' ) ) {
			$key = 'scacb_' . wp_generate_password( 28, false, false );
		} else {
			$key = 'scacb_' . bin2hex( random_bytes( 14 ) );
		}
		update_option( 'scacb_sync_secret', $key );
	}
	return $key;
}

/**
 * Activation defaults.
 */
function scacb_activate_plugin() {
	if ( false === get_option( 'scacb_api_url' ) ) {
		add_option( 'scacb_api_url', SCACB_DEFAULT_API_URL );
	}
	if ( false === get_option( 'scacb_default_paragraphs' ) ) {
		add_option( 'scacb_default_paragraphs', 3 );
	}
	if ( false === get_option( 'scacb_default_output_mode' ) ) {
		add_option( 'scacb_default_output_mode', 'tiroojh_merged' );
	}
	if ( false === get_option( 'scacb_display_theme' ) ) {
		add_option( 'scacb_display_theme', 'editorial_magazine' );
	}
	if ( false === get_option( 'scacb_default_merge_mode' ) ) {
		add_option( 'scacb_default_merge_mode', 'append_only' );
	}
	if ( false === get_option( 'scacb_store_name' ) ) {
		$site_title = get_bloginfo( 'name' );
		add_option( 'scacb_store_name', ! empty( $site_title ) ? $site_title : 'فروشگاه لوازم آرایشی تیروژ' );
	}
	if ( false === get_option( 'scacb_brand_niche' ) ) {
		add_option( 'scacb_brand_niche', 'فروشگاه تخصصی لوازم آرایشی، مراقبت پوست و مو' );
	}
	if ( false === get_option( 'scacb_default_status' ) ) {
		add_option( 'scacb_default_status', 'draft' );
	}
	if ( false === get_option( 'scacb_history' ) ) {
		add_option( 'scacb_history', array() );
	}
	if ( false === get_option( 'scacb_sync_jobs' ) ) {
		add_option( 'scacb_sync_jobs', array() );
	}
	if ( '' !== SCACB_DEFAULT_SYNC_KEY && '' === trim( (string) get_option( 'scacb_sync_secret', '' ) ) ) {
		update_option( 'scacb_sync_secret', SCACB_DEFAULT_SYNC_KEY );
	} else {
		scacb_get_unified_key();
	}
}
register_activation_hook( __FILE__, 'scacb_activate_plugin' );

/**
 * Allow safe rich HTML inside WooCommerce product category descriptions when displaying on frontend.
 */
add_filter( 'term_description', function ( $value ) {
	if ( is_string( $value ) && false !== strpos( $value, 'scacb-tiroojh-wrap' ) ) {
		return $value;
	}
	return $value;
}, 5 );

/**
 * Frontend protective CSS for Tiroojh visual cards inside WooCommerce category descriptions and blog posts.
 */
function scacb_output_frontend_styles() {
	if ( is_admin() ) {
		return;
	}
	?>
	<style id="scacb-tiroojh-frontend-css">
		.scacb-tiroojh-wrap,
		.scacb-tiroojh-wrap * {
			box-sizing: border-box;
		}
		.scacb-tiroojh-wrap {
			direction: rtl;
			text-align: right;
			width: 100%;
			max-width: 100%;
			clear: both;
		}
		.scacb-tiroojh-wrap p:empty {
			display: none !important;
			margin: 0 !important;
			padding: 0 !important;
		}
		.scacb-tiroojh-wrap svg {
			max-width: none !important;
			flex-shrink: 0;
			display: inline-block;
			vertical-align: middle;
		}
		.scacb-tiroojh-wrap table {
			width: 100%;
			border-collapse: collapse;
			border: none;
			margin: 0;
		}
		.scacb-tiroojh-wrap th,
		.scacb-tiroojh-wrap td {
			border: none;
			background: transparent;
		}
		.scacb-tiroojh-existing {
			border: 1.5px solid #dc143c;
			border-radius: 14px;
			padding: 16px 14px;
			margin: 14px 0;
			background-color: #ffffff;
			color: #262626;
			line-height: 1.9;
		}
		.scacb-tiroojh-existing h2,
		.scacb-tiroojh-existing h3 {
			color: #dc143c;
			font-size: 17px;
			font-weight: 600;
			line-height: 1.55;
			margin: 14px 0 10px 0;
			padding-bottom: 6px;
			border-bottom: 1px solid #f5c2cc;
		}
		.scacb-tiroojh-existing h2:first-child,
		.scacb-tiroojh-existing h3:first-child {
			margin-top: 0;
		}
		.scacb-tiroojh-existing p {
			line-height: 1.9;
			margin: 0 0 12px 0;
			color: #262626;
		}
		.scacb-tiroojh-existing ul,
		.scacb-tiroojh-existing ol {
			margin: 0 0 14px 0;
			padding-right: 22px;
			line-height: 1.9;
		}
		.scacb-tiroojh-existing img {
			max-width: 100%;
			height: auto;
			border-radius: 12px;
			margin: 12px auto;
			display: block;
		}
	</style>
	<?php
}
add_action( 'wp_head', 'scacb_output_frontend_styles', 99 );

/**
 * Declare WooCommerce HPOS compatibility cleanly.
 */
add_action( 'before_woocommerce_init', function () {
	if ( class_exists( '\\Automattic\\WooCommerce\\Utilities\\FeaturesUtil' ) ) {
		\\Automattic\\WooCommerce\\Utilities\\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );
	}
} );

/**
 * Boot Admin UI.
 */
function scacb_boot_plugin() {
	$admin = new SCACB_Admin();
	$admin->init();
}
add_action( 'plugins_loaded', 'scacb_boot_plugin' );

/**
 * Verify Unified Connection Key on all REST endpoints (/wp-json/scacb/v1/*).
 */
function scacb_verify_rest_sync_permission( $request ) {
	$provided = '';
	if ( $request instanceof WP_REST_Request ) {
		$provided = trim( (string) $request->get_header( 'X-SCACB-Sync-Key' ) );
		if ( '' === $provided ) {
			$provided = trim( (string) $request->get_param( 'sync_key' ) );
		}
	}

	$stored_key = scacb_get_unified_key();
	if ( '' !== $stored_key && '' !== $provided && hash_equals( $stored_key, $provided ) ) {
		update_option( 'scacb_last_app_heartbeat', time(), false );
		return true;
	}

	return new WP_Error(
		'scacb_unauthorized',
		'کلید اتصال واحد (Unified API Key) مطابقت ندارد.',
		array( 'status' => 401 )
	);
}

/**
 * Register REST API routes for WooCommerce Product Categories & WordPress Blog (Update + Create + Rollback + Queue).
 */
add_action( 'rest_api_init', function () {
	// 1. Handshake & live status
	register_rest_route( 'scacb/v1', '/status', array(
		'methods'             => 'GET',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function () {
			$woo_active = taxonomy_exists( 'product_cat' );
			$cat_count  = $woo_active ? (int) wp_count_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => false ) ) : 0;
			$post_counts = wp_count_posts( 'post' );
			$blog_count = (int) ( $post_counts->publish ?? 0 ) + (int) ( $post_counts->draft ?? 0 );

			return rest_ensure_response( array(
				'ok'                => true,
				'plugin'            => 'seo-cat-blog-studio',
				'version'           => SCACB_VERSION,
				'site_name'         => get_bloginfo( 'name' ),
				'site_url'          => home_url( '/' ),
				'woo_active'        => $woo_active,
				'product_cat_count' => $cat_count,
				'blog_post_count'   => $blog_count,
				'timestamp'         => time(),
			) );
		},
	) );

	// 2. List all WooCommerce Product Categories (product_cat)
	register_rest_route( 'scacb/v1', '/product-categories', array(
		'methods'             => 'GET',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function ( $request ) {
			$search = sanitize_text_field( (string) $request->get_param( 'search' ) );
			return rest_ensure_response( SCACB_Extractor::list_product_categories( $search ) );
		},
	) );

	// 3. List all WordPress Blog Categories (category)
	register_rest_route( 'scacb/v1', '/blog-categories', array(
		'methods'             => 'GET',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function () {
			return rest_ensure_response( SCACB_Extractor::list_blog_categories() );
		},
	) );

	// 4. List WordPress Blog Posts (with category/search/status filters)
	register_rest_route( 'scacb/v1', '/blog-posts', array(
		'methods'             => 'POST',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function ( $request ) {
			$result = SCACB_Extractor::list_blog_posts( array(
				'category_id' => absint( $request->get_param( 'category_id' ) ),
				'search'      => sanitize_text_field( (string) $request->get_param( 'search' ) ),
				'status'      => sanitize_key( (string) $request->get_param( 'status' ) ),
				'per_page'    => absint( $request->get_param( 'per_page' ) ),
			) );
			return rest_ensure_response( $result );
		},
	) );

	// 5. Extract full content for a Product Category (term_id or url) or Blog Post (post_id or url)
	register_rest_route( 'scacb/v1', '/extract', array(
		'methods'             => 'POST',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function ( $request ) {
			$domain  = sanitize_key( (string) $request->get_param( 'domain' ) );
			$url     = esc_url_raw( (string) $request->get_param( 'url' ) );
			$item_id = absint( $request->get_param( 'id' ) );

			if ( 'product_cat' === $domain ) {
				$data = SCACB_Extractor::extract_product_category( $item_id, $url );
			} elseif ( 'blog_post' === $domain ) {
				$data = SCACB_Extractor::extract_blog_post( $item_id, $url );
			} else {
				// Auto-detect by URL
				$data = SCACB_Extractor::extract_auto_by_url( $url );
			}

			if ( is_wp_error( $data ) ) {
				return $data;
			}
			return rest_ensure_response( $data );
		},
	) );

	// 6. Sync WooCommerce Product Category (Update existing OR Create brand-new category)
	register_rest_route( 'scacb/v1', '/sync-category', array(
		'methods'             => 'POST',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function ( $request ) {
			$action      = sanitize_key( (string) $request->get_param( 'action' ) );
			$action      = ( 'create' === $action ) ? 'create' : 'update';
			$term_id     = absint( $request->get_param( 'term_id' ) );
			$url         = esc_url_raw( (string) $request->get_param( 'url' ) );
			$name        = sanitize_text_field( (string) $request->get_param( 'name' ) );
			$slug        = sanitize_title( (string) $request->get_param( 'slug' ) );
			$parent_id   = absint( $request->get_param( 'parent_id' ) );
			$html        = (string) $request->get_param( 'html' );
			$output_mode = ( 'pure_paragraphs' === $request->get_param( 'output_mode' ) ) ? 'pure_paragraphs' : 'tiroojh_merged';
			$raw_merge   = sanitize_key( (string) $request->get_param( 'merge_mode' ) );
			$merge_mode  = in_array( $raw_merge, array( 'append_only', 'merge_styled', 'smart_merge' ), true ) ? $raw_merge : 'append_only';

			$options = array(
				'action'            => $action,
				'term_id'           => $term_id,
				'url'               => $url,
				'name'              => $name,
				'slug'              => $slug,
				'parent_id'         => $parent_id,
				'output_mode'       => $output_mode,
				'merge_mode'        => $merge_mode,
				'meta_description'  => sanitize_text_field( (string) $request->get_param( 'meta_description' ) ),
				'english_name'      => sanitize_text_field( (string) $request->get_param( 'english_name' ) ),
				'focus_keyword'     => sanitize_text_field( (string) $request->get_param( 'focus_keyword' ) ),
				'short_description' => (string) $request->get_param( 'short_description' ),
				'update_seo_meta'   => (bool) $request->get_param( 'update_seo_meta' ),
				'update_short_desc' => (bool) $request->get_param( 'update_short_desc' ),
			);

			$result = SCACB_Admin::sync_product_category( $html, $options, true );
			if ( is_wp_error( $result ) ) {
				return $result;
			}
			return rest_ensure_response( $result );
		},
	) );

	// 7. Sync WordPress Blog Post (Update existing OR Create brand-new blog article)
	register_rest_route( 'scacb/v1', '/sync-blog', array(
		'methods'             => 'POST',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function ( $request ) {
			$action      = sanitize_key( (string) $request->get_param( 'action' ) );
			$action      = ( 'create' === $action ) ? 'create' : 'update';
			$post_id     = absint( $request->get_param( 'post_id' ) );
			$url         = esc_url_raw( (string) $request->get_param( 'url' ) );
			$title       = sanitize_text_field( (string) $request->get_param( 'title' ) );
			$slug        = sanitize_title( (string) $request->get_param( 'slug' ) );
			$raw_status  = sanitize_key( (string) $request->get_param( 'post_status' ) );
			$post_status = in_array( $raw_status, array( 'publish', 'draft', 'keep' ), true ) ? $raw_status : 'draft';
			$html        = (string) $request->get_param( 'html' );
			$output_mode = ( 'pure_paragraphs' === $request->get_param( 'output_mode' ) ) ? 'pure_paragraphs' : 'tiroojh_merged';
			$raw_merge   = sanitize_key( (string) $request->get_param( 'merge_mode' ) );
			$merge_mode  = in_array( $raw_merge, array( 'append_only', 'merge_styled', 'smart_merge' ), true ) ? $raw_merge : 'append_only';
			$cat_ids_raw = $request->get_param( 'category_ids' );
			$cat_ids     = is_array( $cat_ids_raw ) ? array_values( array_filter( array_map( 'absint', $cat_ids_raw ) ) ) : array();
			$tags_raw    = $request->get_param( 'tags' );
			$tags        = is_array( $tags_raw ) ? array_values( array_filter( array_map( 'sanitize_text_field', $tags_raw ) ) ) : array();

			$options = array(
				'action'            => $action,
				'post_id'           => $post_id,
				'url'               => $url,
				'title'             => $title,
				'slug'              => $slug,
				'post_status'       => $post_status,
				'category_ids'      => $cat_ids,
				'tags'              => $tags,
				'output_mode'       => $output_mode,
				'merge_mode'        => $merge_mode,
				'meta_description'  => sanitize_text_field( (string) $request->get_param( 'meta_description' ) ),
				'english_name'      => sanitize_text_field( (string) $request->get_param( 'english_name' ) ),
				'focus_keyword'     => sanitize_text_field( (string) $request->get_param( 'focus_keyword' ) ),
				'short_description' => (string) $request->get_param( 'short_description' ),
				'update_seo_meta'   => (bool) $request->get_param( 'update_seo_meta' ),
				'update_short_desc' => (bool) $request->get_param( 'update_short_desc' ),
			);

			$result = SCACB_Admin::sync_blog_post( $html, $options, true );
			if ( is_wp_error( $result ) ) {
				return $result;
			}
			return rest_ensure_response( $result );
		},
	) );

	// 8. One-click backup rollback for Product Category or Blog Post
	register_rest_route( 'scacb/v1', '/restore-backup', array(
		'methods'             => 'POST',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function ( $request ) {
			$domain  = sanitize_key( (string) $request->get_param( 'domain' ) );
			$item_id = absint( $request->get_param( 'id' ) );
			$res     = SCACB_Admin::restore_backup_item( $domain, $item_id, true );
			if ( is_wp_error( $res ) ) {
				return $res;
			}
			return rest_ensure_response( $res );
		},
	) );

	// 9. Reverse-Sync Queue: Pending jobs created inside WP Admin
	register_rest_route( 'scacb/v1', '/jobs/pending', array(
		'methods'             => 'GET',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function () {
			$jobs    = get_option( 'scacb_sync_jobs', array() );
			$pending = array();
			$now     = time();
			$changed = false;

			if ( is_array( $jobs ) ) {
				foreach ( $jobs as $id => $job ) {
					$created = isset( $job['created_at'] ) ? (int) $job['created_at'] : 0;
					if ( $now - $created > 900 ) {
						unset( $jobs[ $id ] );
						$changed = true;
						continue;
					}
					if ( isset( $job['status'] ) && 'pending' === $job['status'] ) {
						$jobs[ $id ]['status']     = 'processing';
						$jobs[ $id ]['claimed_at'] = $now;
						$changed                   = true;
						$pending[]                 = array(
							'job_id'  => $id,
							'payload' => isset( $job['payload'] ) ? $job['payload'] : array(),
						);
					}
				}
				if ( $changed ) {
					update_option( 'scacb_sync_jobs', $jobs, false );
				}
			}

			return rest_ensure_response( array(
				'ok'   => true,
				'jobs' => $pending,
			) );
		},
	) );

	// 10. Reverse-Sync Queue: Complete job & optionally auto-apply to Category or Blog
	register_rest_route( 'scacb/v1', '/jobs/complete', array(
		'methods'             => 'POST',
		'permission_callback' => 'scacb_verify_rest_sync_permission',
		'callback'            => function ( $request ) {
			$job_id = sanitize_text_field( (string) $request->get_param( 'job_id' ) );
			$error  = sanitize_text_field( (string) $request->get_param( 'error' ) );
			$result = $request->get_param( 'result' );

			if ( '' === $job_id ) {
				return new WP_Error( 'scacb_missing_job', 'شناسه درخواست نامعتبر است.', array( 'status' => 400 ) );
			}

			$jobs = get_option( 'scacb_sync_jobs', array() );
			if ( ! is_array( $jobs ) || ! isset( $jobs[ $job_id ] ) ) {
				return new WP_Error( 'scacb_job_not_found', 'درخواست مورد نظر یافت نشد.', array( 'status' => 404 ) );
			}

			if ( '' !== $error ) {
				$jobs[ $job_id ]['status'] = 'failed';
				$jobs[ $job_id ]['error']  = $error;
				update_option( 'scacb_sync_jobs', $jobs, false );
				return rest_ensure_response( array( 'ok' => true, 'status' => 'failed' ) );
			}

			$output_mode = ( is_array( $result ) && isset( $result['outputMode'] ) && 'pure_paragraphs' === $result['outputMode'] )
				? 'pure_paragraphs'
				: 'tiroojh_merged';
			$raw_html    = is_array( $result ) && isset( $result['html'] ) ? (string) $result['html'] : '';
			$clean_html  = SCACB_Sanitizer::clean_html_source( $raw_html, $output_mode );

			if ( '' === trim( $clean_html ) ) {
				$jobs[ $job_id ]['status'] = 'failed';
				$jobs[ $job_id ]['error']  = 'خروجی خالی از اپلیکیشن دریافت شد.';
				update_option( 'scacb_sync_jobs', $jobs, false );
				return rest_ensure_response( array( 'ok' => true, 'status' => 'failed' ) );
			}

			$raw_short   = is_array( $result ) && isset( $result['shortDescriptionHtml'] ) ? (string) $result['shortDescriptionHtml'] : '';
			$clean_short = '' !== trim( $raw_short ) ? SCACB_Sanitizer::clean_html_source( $raw_short, 'tiroojh_merged' ) : '';
			$meta_desc   = is_array( $result ) && isset( $result['metaDescription'] ) ? SCACB_Sanitizer::remove_zwnj( sanitize_text_field( (string) $result['metaDescription'] ) ) : '';
			$eng_name    = is_array( $result ) && isset( $result['englishName'] ) ? sanitize_text_field( (string) $result['englishName'] ) : '';
			$main_kws    = is_array( $result ) && isset( $result['mainKeywords'] ) ? (array) $result['mainKeywords'] : array();
			$sec_kws     = is_array( $result ) && isset( $result['secondaryKeywords'] ) ? (array) $result['secondaryKeywords'] : array();

			$formatted = array(
				'html'                 => $clean_html,
				'output_mode'          => $output_mode,
				'zwnj_count'           => SCACB_Sanitizer::count_zwnj( $clean_html ),
				'word_count'           => isset( $result['wordCount'] ) ? absint( $result['wordCount'] ) : count( preg_split( '/\\s+/u', wp_strip_all_tags( $clean_html ), -1, PREG_SPLIT_NO_EMPTY ) ),
				'novelty'              => isset( $result['noveltyScore'] ) ? (float) $result['noveltyScore'] : 100,
				'keywordsUsed'         => isset( $result['keywordsUsed'] ) ? (array) $result['keywordsUsed'] : array(),
				'metaDescription'      => $meta_desc,
				'englishName'          => $eng_name,
				'shortDescriptionHtml' => $clean_short,
				'mainKeywords'         => $main_kws,
				'secondaryKeywords'    => $sec_kws,
			);

			$job_meta = $jobs[ $job_id ];
			if ( ! empty( $job_meta['auto_apply'] ) ) {
				$domain = isset( $job_meta['domain'] ) ? sanitize_key( (string) $job_meta['domain'] ) : 'product_cat';
				$common = array(
					'action'            => isset( $job_meta['action'] ) ? sanitize_key( (string) $job_meta['action'] ) : 'update',
					'output_mode'       => $output_mode,
					'merge_mode'        => isset( $job_meta['merge_mode'] ) ? sanitize_key( (string) $job_meta['merge_mode'] ) : 'append_only',
					'meta_description'  => $meta_desc,
					'english_name'      => $eng_name,
					'focus_keyword'     => ! empty( $main_kws[0] ) ? (string) $main_kws[0] : '',
					'short_description' => $clean_short,
					'update_seo_meta'   => ! empty( $job_meta['update_seo_meta'] ),
					'update_short_desc' => ! empty( $job_meta['update_short_desc'] ),
				);
				if ( 'product_cat' === $domain ) {
					$common['term_id']   = isset( $job_meta['item_id'] ) ? absint( $job_meta['item_id'] ) : 0;
					$common['name']      = isset( $job_meta['title'] ) ? sanitize_text_field( (string) $job_meta['title'] ) : '';
					$common['parent_id'] = isset( $job_meta['parent_id'] ) ? absint( $job_meta['parent_id'] ) : 0;
					$applied = SCACB_Admin::sync_product_category( $clean_html, $common, true );
				} else {
					$common['post_id']      = isset( $job_meta['item_id'] ) ? absint( $job_meta['item_id'] ) : 0;
					$common['title']        = isset( $job_meta['title'] ) ? sanitize_text_field( (string) $job_meta['title'] ) : '';
					$common['post_status']  = isset( $job_meta['post_status'] ) ? sanitize_key( (string) $job_meta['post_status'] ) : 'draft';
					$common['category_ids'] = isset( $job_meta['category_ids'] ) && is_array( $job_meta['category_ids'] ) ? $job_meta['category_ids'] : array();
					$applied = SCACB_Admin::sync_blog_post( $clean_html, $common, true );
				}
				if ( ! is_wp_error( $applied ) ) {
					$formatted['auto_uploaded'] = $applied;
				}
			}

			$jobs[ $job_id ]['status']       = 'completed';
			$jobs[ $job_id ]['result']       = $formatted;
			$jobs[ $job_id ]['completed_at'] = time();
			update_option( 'scacb_sync_jobs', $jobs, false );

			return rest_ensure_response( array( 'ok' => true, 'status' => 'completed' ) );
		},
	) );
} );
`;

  const sanitizerPhp = `<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Strict Sanitizer: zero half-spaces (U+200C), safe CSS Grid/Flex allowlist,
 * safe inline SVG allowlist, wpautop-proof compaction, and preserved media extraction.
 */
class SCACB_Sanitizer {

	public static function remove_zwnj( $text ) {
		$text = (string) $text;
		$text = preg_replace( '/&zwnj;|&#8204;|&#x200c;|&#x200C;|&zwj;|&#8205;|&#x200d;|&#x200D;|&shy;/i', ' ', $text );
		$text = preg_replace( '/[\\x{200B}-\\x{200D}\\x{FEFF}\\x{00AD}]/u', ' ', $text );
		$text = preg_replace( '/[\\x{3000}-\\x{303F}\\x{3040}-\\x{30FF}\\x{3400}-\\x{4DBF}\\x{4E00}-\\x{9FFF}\\x{AC00}-\\x{D7AF}\\x{FF00}-\\x{FFEF}]+/u', ' ', $text );
		$text = preg_replace( '/&nbsp;|&#160;|\\x{00A0}/iu', ' ', $text );
		$text = preg_replace( '/[ \\t]{2,}/', ' ', $text );
		return $text;
	}

	public static function filter_safe_style_css( $styles ) {
		$extra = array(
			'background',
			'background-color',
			'color',
			'border',
			'border-radius',
			'border-right',
			'border-left',
			'border-top',
			'border-bottom',
			'border-color',
			'padding',
			'padding-right',
			'padding-left',
			'padding-top',
			'padding-bottom',
			'margin',
			'margin-right',
			'margin-left',
			'margin-top',
			'margin-bottom',
			'display',
			'grid-template-columns',
			'gap',
			'flex',
			'flex-direction',
			'flex-wrap',
			'flex-shrink',
			'align-items',
			'justify-content',
			'min-width',
			'max-width',
			'width',
			'height',
			'font-size',
			'font-weight',
			'line-height',
			'text-align',
			'letter-spacing',
			'word-break',
			'box-sizing',
			'vertical-align',
			'border-collapse',
			'table-layout',
			'overflow',
			'overflow-x',
			'white-space',
			'align-self',
			'opacity',
		);
		return array_unique( array_merge( (array) $styles, $extra ) );
	}

	public static function allow_safe_grid_css( $allow_css, $css_test_string ) {
		if ( $allow_css ) {
			return true;
		}
		$css = strtolower( (string) $css_test_string );
		if ( preg_match( '/(expression|javascript|vbscript|url\\s*\\(|@import|behavior|moz-binding)/i', $css ) ) {
			return false;
		}
		if ( preg_match( '/\\b(repeat|minmax|min|max|calc|rgb|rgba)\\s*\\(/i', $css ) ) {
			return true;
		}
		return $allow_css;
	}

	public static function get_allowed_structured_html() {
		$allowed     = wp_kses_allowed_html( 'post' );
		$layout_tags = array( 'div', 'span', 'p', 'h2', 'h3', 'ul', 'ol', 'li', 'strong', 'table', 'thead', 'tbody', 'tr', 'th', 'td' );
		foreach ( $layout_tags as $tag ) {
			if ( ! isset( $allowed[ $tag ] ) || ! is_array( $allowed[ $tag ] ) ) {
				$allowed[ $tag ] = array();
			}
			$allowed[ $tag ]['style'] = true;
			$allowed[ $tag ]['class'] = true;
			$allowed[ $tag ]['dir']   = true;
		}

		$svg_common = array(
			'fill'            => true,
			'stroke'          => true,
			'stroke-width'    => true,
			'stroke-linecap'  => true,
			'stroke-linejoin' => true,
			'opacity'         => true,
		);
		$allowed['svg'] = array_merge(
			$svg_common,
			array(
				'xmlns'   => true,
				'width'   => true,
				'height'  => true,
				'viewbox' => true,
				'style'   => true,
				'class'   => true,
			)
		);
		$allowed['path']     = array_merge( $svg_common, array( 'd' => true ) );
		$allowed['circle']   = array_merge( $svg_common, array( 'cx' => true, 'cy' => true, 'r' => true ) );
		$allowed['rect']     = array_merge( $svg_common, array( 'x' => true, 'y' => true, 'width' => true, 'height' => true, 'rx' => true, 'ry' => true ) );
		$allowed['line']     = array_merge( $svg_common, array( 'x1' => true, 'y1' => true, 'x2' => true, 'y2' => true ) );
		$allowed['polyline'] = array_merge( $svg_common, array( 'points' => true ) );
		$allowed['polygon']  = array_merge( $svg_common, array( 'points' => true ) );
		$allowed['g']        = $svg_common;

		return $allowed;
	}

	public static function clean_html_source( $raw_html, $mode = 'tiroojh_merged' ) {
		$text = (string) $raw_html;
		$text = preg_replace( '/^\`\`\`[a-zA-Z]*\\s*/m', '', $text );
		$text = str_replace( '\`\`\`', '', $text );
		$text = preg_replace( '/<!--([\\s\\S]*?)-->/', '', $text );
		$text = preg_replace( '/<(script|style|noscript|iframe)\\b[^>]*>([\\s\\S]*?)<\\/\\1>/i', '', $text );
		$text = preg_replace( '/_{0,2}STRONG_TOKEN_\\d+_{0,2}/i', '', $text );
		$text = self::remove_zwnj( $text );

		if ( 'pure_paragraphs' === $mode ) {
			$allowed_html = array( 'p' => array() );
			$clean        = wp_kses( $text, $allowed_html );
			$paragraphs   = array();

			if ( preg_match_all( '/<p>([\\s\\S]*?)<\\/p>/i', $clean, $matches ) && ! empty( $matches[1] ) ) {
				foreach ( $matches[1] as $inner ) {
					$inner = trim( preg_replace( '/\\s+/u', ' ', wp_strip_all_tags( $inner ) ) );
					$inner = self::remove_zwnj( $inner );
					if ( '' !== $inner ) {
						$paragraphs[] = '<p>' . $inner . '</p>';
					}
				}
			} else {
				$lines = preg_split( '/\\r\\n\\r\\n|\\n\\n|\\r\\r/', wp_strip_all_tags( $clean ) );
				foreach ( (array) $lines as $line ) {
					$line = trim( preg_replace( '/\\s+/u', ' ', $line ) );
					$line = self::remove_zwnj( $line );
					if ( '' !== $line ) {
						$paragraphs[] = '<p>' . $line . '</p>';
					}
				}
			}
			return implode( "\\n\\n", $paragraphs );
		}

		add_filter( 'safe_style_css', array( __CLASS__, 'filter_safe_style_css' ), 99 );
		add_filter( 'safecss_filter_attr_allow_css', array( __CLASS__, 'allow_safe_grid_css' ), 99, 2 );
		$clean = wp_kses( $text, self::get_allowed_structured_html() );
		remove_filter( 'safecss_filter_attr_allow_css', array( __CLASS__, 'allow_safe_grid_css' ), 99 );
		remove_filter( 'safe_style_css', array( __CLASS__, 'filter_safe_style_css' ), 99 );

		$clean = str_ireplace( 'viewbox=', 'viewBox=', $clean );
		$clean = preg_replace( '/>\\s+</u', '><', $clean );
		$clean = preg_replace( '/\\r?\\n+/', ' ', $clean );
		return trim( self::remove_zwnj( $clean ) );
	}

	public static function extract_preserved_media_html( $existing_raw ) {
		$existing_raw = (string) $existing_raw;
		if ( '' === trim( $existing_raw ) ) {
			return '';
		}
		$media_blocks = array();
		if ( preg_match_all( '/<figure\\b[^>]*>[\\s\\S]*?<\\/figure>/i', $existing_raw, $figs ) ) {
			foreach ( $figs[0] as $fig ) {
				$media_blocks[] = $fig;
			}
		}
		$without_figs = preg_replace( '/<figure\\b[^>]*>[\\s\\S]*?<\\/figure>/i', '', $existing_raw );
		if ( preg_match_all( '/<img\\b[^>]*>/i', (string) $without_figs, $imgs ) ) {
			foreach ( $imgs[0] as $img ) {
				$media_blocks[] = '<p style="text-align:center;">' . $img . '</p>';
			}
		}
		if ( preg_match_all( '/<video\\b[^>]*>[\\s\\S]*?<\\/video>/i', (string) $without_figs, $vids ) ) {
			foreach ( $vids[0] as $vid ) {
				$media_blocks[] = $vid;
			}
		}
		if ( empty( $media_blocks ) ) {
			return '';
		}
		return '<div class="scacb-tiroojh-wrap scacb-tiroojh-media" dir="rtl" style="border: 1.5px solid #dc143c; border-radius: 14px; padding: 16px 14px; margin: 14px 0; background-color: #ffffff; box-sizing: border-box;">' . implode( '', $media_blocks ) . '</div>';
	}

	public static function count_zwnj( $text ) {
		if ( preg_match_all( '/[\\x{200B}-\\x{200D}\\x{FEFF}]/u', (string) $text, $m ) ) {
			return count( $m[0] );
		}
		return 0;
	}
}
`;

  const extractorPhp = `<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Extracts WooCommerce product categories (product_cat) and WordPress blog posts (post)
 * directly from WordPress database, including Yoast/RankMath meta and sample products.
 */
class SCACB_Extractor {

	public static function count_words_clean( $html ) {
		$plain = trim( preg_replace( '/\\s+/u', ' ', wp_strip_all_tags( (string) $html ) ) );
		if ( '' === $plain ) {
			return 0;
		}
		return count( preg_split( '/\\s+/u', $plain, -1, PREG_SPLIT_NO_EMPTY ) );
	}

	public static function get_term_seo_meta( $term_id, $taxonomy = 'product_cat' ) {
		$meta_desc = (string) get_term_meta( $term_id, 'rank_math_description', true );
		$focus_kw  = (string) get_term_meta( $term_id, 'rank_math_focus_keyword', true );

		$yoast_tax = get_option( 'wpseo_taxonomy_meta', array() );
		if ( is_array( $yoast_tax ) && isset( $yoast_tax[ $taxonomy ][ $term_id ] ) ) {
			$yt = $yoast_tax[ $taxonomy ][ $term_id ];
			if ( '' === $meta_desc && ! empty( $yt['wpseo_desc'] ) ) {
				$meta_desc = (string) $yt['wpseo_desc'];
			}
			if ( '' === $focus_kw && ! empty( $yt['wpseo_focuskw'] ) ) {
				$focus_kw = (string) $yt['wpseo_focuskw'];
			}
		}

		$eng_name = (string) get_term_meta( $term_id, 'cat_en_name', true );
		if ( '' === $eng_name ) {
			$eng_name = (string) get_term_meta( $term_id, 'english_name', true );
		}

		return array(
			'metaDescription' => trim( $meta_desc ),
			'focusKeyword'    => trim( $focus_kw ),
			'englishName'     => trim( $eng_name ),
		);
	}

	public static function list_product_categories( $search = '' ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return array( 'ok' => true, 'woo_active' => false, 'categories' => array() );
		}

		$args = array(
			'taxonomy'   => 'product_cat',
			'hide_empty' => false,
			'orderby'    => 'name',
			'order'      => 'ASC',
		);
		if ( '' !== $search ) {
			$args['search'] = $search;
		}

		$terms = get_terms( $args );
		if ( is_wp_error( $terms ) || ! is_array( $terms ) ) {
			return array( 'ok' => true, 'woo_active' => true, 'categories' => array() );
		}

		$name_by_id = array();
		foreach ( $terms as $t ) {
			$name_by_id[ (int) $t->term_id ] = $t->name;
		}

		$out = array();
		foreach ( $terms as $t ) {
			$link = get_term_link( $t );
			if ( is_wp_error( $link ) ) {
				continue;
			}
			$seo        = self::get_term_seo_meta( (int) $t->term_id, 'product_cat' );
			$desc_plain = trim( preg_replace( '/\\s+/u', ' ', wp_strip_all_tags( (string) $t->description ) ) );
			$has_backup = '' !== (string) get_term_meta( (int) $t->term_id, '_scacb_backup_description', true );

			$out[] = array(
				'id'                 => (int) $t->term_id,
				'name'               => (string) $t->name,
				'slug'               => (string) $t->slug,
				'parentId'           => (int) $t->parent,
				'parentName'         => ( $t->parent && isset( $name_by_id[ (int) $t->parent ] ) ) ? (string) $name_by_id[ (int) $t->parent ] : '',
				'count'              => (int) $t->count,
				'url'                => (string) $link,
				'editUrl'            => admin_url( 'term.php?taxonomy=product_cat&tag_ID=' . (int) $t->term_id . '&post_type=product' ),
				'wordCount'          => self::count_words_clean( $t->description ),
				'descriptionPreview' => mb_substr( $desc_plain, 0, 140 ),
				'hasBackup'          => $has_backup,
				'metaDescription'    => $seo['metaDescription'],
				'focusKeyword'       => $seo['focusKeyword'],
				'englishName'        => $seo['englishName'],
			);
		}

		return array(
			'ok'         => true,
			'woo_active' => true,
			'total'      => count( $out ),
			'categories' => $out,
		);
	}

	public static function list_blog_categories() {
		$terms = get_terms( array(
			'taxonomy'   => 'category',
			'hide_empty' => false,
			'orderby'    => 'name',
			'order'      => 'ASC',
		) );
		$out = array();
		if ( ! is_wp_error( $terms ) && is_array( $terms ) ) {
			foreach ( $terms as $t ) {
				$link = get_term_link( $t );
				if ( is_wp_error( $link ) ) {
					continue;
				}
				$out[] = array(
					'id'    => (int) $t->term_id,
					'name'  => (string) $t->name,
					'slug'  => (string) $t->slug,
					'count' => (int) $t->count,
					'url'   => (string) $link,
				);
			}
		}
		return array( 'ok' => true, 'categories' => $out );
	}

	public static function list_blog_posts( $args = array() ) {
		$category_id = isset( $args['category_id'] ) ? absint( $args['category_id'] ) : 0;
		$search      = isset( $args['search'] ) ? sanitize_text_field( (string) $args['search'] ) : '';
		$status      = isset( $args['status'] ) ? sanitize_key( (string) $args['status'] ) : 'any';
		$per_page    = isset( $args['per_page'] ) && absint( $args['per_page'] ) > 0 ? min( 120, absint( $args['per_page'] ) ) : 80;

		$statuses = array( 'publish', 'draft', 'pending', 'future', 'private' );
		if ( in_array( $status, array( 'publish', 'draft', 'pending' ), true ) ) {
			$statuses = array( $status );
		}

		$query_args = array(
			'post_type'      => 'post',
			'post_status'    => $statuses,
			'posts_per_page' => $per_page,
			'orderby'        => 'date',
			'order'          => 'DESC',
		);
		if ( $category_id > 0 ) {
			$query_args['cat'] = $category_id;
		}
		if ( '' !== $search ) {
			$query_args['s'] = $search;
		}

		$q     = new WP_Query( $query_args );
		$items = array();
		if ( $q->have_posts() ) {
			foreach ( $q->posts as $p ) {
				$pid  = (int) $p->ID;
				$cats = array();
				$post_cats = wp_get_post_terms( $pid, 'category' );
				if ( ! is_wp_error( $post_cats ) && is_array( $post_cats ) ) {
					foreach ( $post_cats as $c ) {
						$cats[] = array( 'id' => (int) $c->term_id, 'name' => (string) $c->name );
					}
				}
				$meta_desc = (string) get_post_meta( $pid, 'rank_math_description', true );
				if ( '' === $meta_desc ) {
					$meta_desc = (string) get_post_meta( $pid, '_yoast_wpseo_metadesc', true );
				}
				$focus_kw = (string) get_post_meta( $pid, 'rank_math_focus_keyword', true );
				if ( '' === $focus_kw ) {
					$focus_kw = (string) get_post_meta( $pid, '_yoast_wpseo_focuskw', true );
				}
				$thumb = get_the_post_thumbnail_url( $pid, 'thumbnail' );

				$items[] = array(
					'id'              => $pid,
					'title'           => get_the_title( $pid ),
					'slug'            => (string) $p->post_name,
					'url'             => get_permalink( $pid ),
					'editUrl'         => admin_url( 'post.php?post=' . $pid . '&action=edit' ),
					'status'          => (string) $p->post_status,
					'wordCount'       => self::count_words_clean( $p->post_content ),
					'date'            => get_the_date( 'Y-m-d', $pid ),
					'categories'      => $cats,
					'hasBackup'       => '' !== (string) get_post_meta( $pid, '_scacb_backup_content', true ),
					'metaDescription' => trim( $meta_desc ),
					'focusKeyword'    => trim( $focus_kw ),
					'thumb'           => $thumb ? (string) $thumb : '',
				);
			}
		}

		return array(
			'ok'    => true,
			'total' => count( $items ),
			'posts' => $items,
		);
	}

	public static function resolve_product_cat_by_url( $url ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return null;
		}
		$path = wp_parse_url( $url, PHP_URL_PATH );
		if ( ! is_string( $path ) || '' === trim( $path, '/' ) ) {
			return null;
		}
		$segments = array_values( array_filter( explode( '/', trim( $path, '/' ) ) ) );
		for ( $i = count( $segments ) - 1; $i >= 0; $i-- ) {
			$raw_slug = $segments[ $i ];
			$decoded  = rawurldecode( $raw_slug );
			foreach ( array( $raw_slug, sanitize_title( $decoded ), $decoded ) as $cand ) {
				if ( '' === $cand ) {
					continue;
				}
				$term = get_term_by( 'slug', $cand, 'product_cat' );
				if ( $term instanceof WP_Term ) {
					return $term;
				}
			}
		}
		return null;
	}

	public static function extract_product_category( $term_id = 0, $url = '' ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return new WP_Error( 'scacb_no_woo', 'ووکامرس روی این سایت فعال نیست.' );
		}
		$term = null;
		if ( $term_id > 0 ) {
			$t = get_term( $term_id, 'product_cat' );
			if ( $t instanceof WP_Term ) {
				$term = $t;
			}
		}
		if ( ! ( $term instanceof WP_Term ) && '' !== $url ) {
			$term = self::resolve_product_cat_by_url( $url );
		}
		if ( ! ( $term instanceof WP_Term ) ) {
			return new WP_Error( 'scacb_cat_not_found', 'دسته‌بندی محصول مورد نظر در ووکامرس پیدا نشد.', array( 'status' => 404 ) );
		}

		$seo = self::get_term_seo_meta( (int) $term->term_id, 'product_cat' );

		// Fetch sample product titles in this category so AI writes accurate domain-grounded copy
		$sample_products = array();
		$prod_q = new WP_Query( array(
			'post_type'      => 'product',
			'post_status'    => 'publish',
			'posts_per_page' => 8,
			'tax_query'      => array(
				array(
					'taxonomy' => 'product_cat',
					'field'    => 'term_id',
					'terms'    => array( (int) $term->term_id ),
				),
			),
		) );
		if ( $prod_q->have_posts() ) {
			foreach ( $prod_q->posts as $prod ) {
				$sample_products[] = get_the_title( $prod->ID );
			}
		}

		// Collect child category names as secondary keyword hints
		$keywords = array();
		if ( '' !== $seo['focusKeyword'] ) {
			$keywords[] = $seo['focusKeyword'];
		}
		$children = get_terms( array(
			'taxonomy'   => 'product_cat',
			'parent'     => (int) $term->term_id,
			'hide_empty' => false,
		) );
		if ( ! is_wp_error( $children ) && is_array( $children ) ) {
			foreach ( array_slice( $children, 0, 6 ) as $child ) {
				$keywords[] = (string) $child->name;
			}
		}

		$link = get_term_link( $term );
		$plain_desc = trim( preg_replace( '/\\s+/u', ' ', wp_strip_all_tags( (string) $term->description ) ) );

		return array(
			'domain'          => 'product_cat',
			'id'              => (int) $term->term_id,
			'url'             => is_wp_error( $link ) ? $url : (string) $link,
			'title'           => (string) $term->name,
			'slug'            => (string) $term->slug,
			'parentId'        => (int) $term->parent,
			'keywords'        => array_values( array_unique( array_filter( $keywords ) ) ),
			'existingContent' => $plain_desc,
			'wordCount'       => self::count_words_clean( $plain_desc ),
			'metaDescription' => $seo['metaDescription'],
			'englishName'     => $seo['englishName'],
			'sampleProducts'  => $sample_products,
			'hasBackup'       => '' !== (string) get_term_meta( (int) $term->term_id, '_scacb_backup_description', true ),
			'sourceMethod'    => 'WordPress WooCommerce Taxonomy DB',
		);
	}

	public static function extract_blog_post( $post_id = 0, $url = '' ) {
		if ( $post_id <= 0 && '' !== $url ) {
			$post_id = url_to_postid( $url );
			if ( $post_id <= 0 ) {
				$path = wp_parse_url( $url, PHP_URL_PATH );
				if ( is_string( $path ) ) {
					$segments = array_values( array_filter( explode( '/', trim( $path, '/' ) ) ) );
					$last     = end( $segments );
					if ( is_string( $last ) && '' !== $last ) {
						$found = get_page_by_path( rawurldecode( $last ), OBJECT, 'post' );
						if ( $found instanceof WP_Post ) {
							$post_id = (int) $found->ID;
						}
					}
				}
			}
		}

		$post = $post_id > 0 ? get_post( $post_id ) : null;
		if ( ! ( $post instanceof WP_Post ) || 'post' !== $post->post_type ) {
			return new WP_Error( 'scacb_post_not_found', 'مقاله وبلاگ مورد نظر پیدا نشد.', array( 'status' => 404 ) );
		}

		$pid      = (int) $post->ID;
		$keywords = array();
		foreach ( array( 'rank_math_focus_keyword', '_yoast_wpseo_focuskw' ) as $mk ) {
			$val = trim( (string) get_post_meta( $pid, $mk, true ) );
			if ( '' !== $val ) {
				foreach ( explode( ',', $val ) as $kw ) {
					$kw = trim( $kw );
					if ( '' !== $kw ) {
						$keywords[] = $kw;
					}
				}
			}
		}
		$tags = wp_get_post_terms( $pid, 'post_tag', array( 'fields' => 'names' ) );
		if ( ! is_wp_error( $tags ) && is_array( $tags ) ) {
			$keywords = array_merge( $keywords, $tags );
		}
		$cat_ids = wp_get_post_terms( $pid, 'category', array( 'fields' => 'ids' ) );
		$meta_desc = (string) get_post_meta( $pid, 'rank_math_description', true );
		if ( '' === $meta_desc ) {
			$meta_desc = (string) get_post_meta( $pid, '_yoast_wpseo_metadesc', true );
		}
		$eng_name = (string) get_post_meta( $pid, 'post_en_name', true );
		if ( '' === $eng_name ) {
			$eng_name = (string) get_post_meta( $pid, 'english_name', true );
		}

		$plain = trim( preg_replace( '/\\s+/u', ' ', wp_strip_all_tags( strip_shortcodes( (string) $post->post_content ) ) ) );

		return array(
			'domain'          => 'blog_post',
			'id'              => $pid,
			'url'             => get_permalink( $pid ),
			'title'           => get_the_title( $pid ),
			'slug'            => (string) $post->post_name,
			'categoryIds'     => is_array( $cat_ids ) ? array_map( 'intval', $cat_ids ) : array(),
			'keywords'        => array_values( array_unique( array_filter( $keywords ) ) ),
			'existingContent' => $plain,
			'wordCount'       => self::count_words_clean( $plain ),
			'metaDescription' => trim( $meta_desc ),
			'englishName'     => trim( $eng_name ),
			'hasBackup'       => '' !== (string) get_post_meta( $pid, '_scacb_backup_content', true ),
			'sourceMethod'    => 'WordPress Blog Post DB',
		);
	}

	public static function extract_auto_by_url( $url ) {
		if ( '' === $url ) {
			return new WP_Error( 'scacb_missing_url', 'لینک معتبر وارد نشده است.', array( 'status' => 400 ) );
		}
		$cat_try = self::extract_product_category( 0, $url );
		if ( ! is_wp_error( $cat_try ) ) {
			return $cat_try;
		}
		return self::extract_blog_post( 0, $url );
	}
}
`;

  const apiPhp = `<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Handles direct API requests to the SEO Studio backend and Reverse-Sync Queue fallback.
 */
class SCACB_API {

	public static function is_app_sync_live() {
		$last = (int) get_option( 'scacb_last_app_heartbeat', 0 );
		return ( $last > 0 && ( time() - $last ) < 120 );
	}

	public static function enqueue_sync_job( $payload, $meta = array() ) {
		$job_id = 'scacb_job_' . wp_generate_password( 12, false, false );
		$jobs   = get_option( 'scacb_sync_jobs', array() );
		if ( ! is_array( $jobs ) ) {
			$jobs = array();
		}
		$jobs[ $job_id ] = array_merge( array(
			'status'     => 'pending',
			'created_at' => time(),
			'payload'    => $payload,
		), $meta );
		if ( count( $jobs ) > 30 ) {
			$jobs = array_slice( $jobs, -30, 30, true );
		}
		update_option( 'scacb_sync_jobs', $jobs, false );

		return array(
			'queued' => true,
			'job_id' => $job_id,
		);
	}

	public static function generate_content( $payload, $job_meta = array() ) {
		$api_url     = trim( (string) get_option( 'scacb_api_url', SCACB_DEFAULT_API_URL ) );
		$unified_key = scacb_get_unified_key();
		$store_name  = trim( (string) get_option( 'scacb_store_name', get_bloginfo( 'name' ) ) );
		$brand_niche = trim( (string) get_option( 'scacb_brand_niche', 'فروشگاه تخصصی لوازم آرایشی، مراقبت پوست و مو' ) );

		$body = array_merge( $payload, array(
			'siteUrl'    => home_url( '/' ),
			'storeName'  => $store_name,
			'brandNiche' => $brand_niche,
		) );

		if ( self::is_app_sync_live() ) {
			return self::enqueue_sync_job( $body, $job_meta );
		}

		if ( '' === $api_url ) {
			return new WP_Error( 'scacb_no_api', 'آدرس سرور API تنظیم نشده است.' );
		}

		$response = wp_remote_post( $api_url, array(
			'timeout' => 90,
			'headers' => array(
				'Content-Type'     => 'application/json; charset=utf-8',
				'X-SCACB-Sync-Key' => $unified_key,
			),
			'body'    => wp_json_encode( $body ),
		) );

		if ( is_wp_error( $response ) ) {
			return self::enqueue_sync_job( $body, $job_meta );
		}

		$code    = (int) wp_remote_retrieve_response_code( $response );
		$decoded = json_decode( (string) wp_remote_retrieve_body( $response ), true );

		if ( $code >= 200 && $code < 300 && is_array( $decoded ) && ! empty( $decoded['html'] ) ) {
			return $decoded;
		}

		if ( 401 === $code || 403 === $code ) {
			return new WP_Error( 'scacb_auth_error', isset( $decoded['error'] ) ? sanitize_text_field( $decoded['error'] ) : 'کلید اتصال واحد مطابقت ندارد.' );
		}

		return new WP_Error( 'scacb_api_error', isset( $decoded['error'] ) ? sanitize_text_field( $decoded['error'] ) : 'خطا در ارتباط با سرور تولید محتوا.' );
	}
}
`;

  const adminPhp = `<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * WordPress Admin UI + WooCommerce Product Category & Blog Sync Engine (Update + Create + Backup Rollback).
 */
class SCACB_Admin {

	public function init() {
		add_action( 'admin_menu', array( $this, 'register_menu' ) );
		add_action( 'admin_init', array( $this, 'register_settings' ) );
		add_action( 'add_meta_boxes', array( $this, 'register_blog_meta_box' ) );
		add_action( 'product_cat_edit_form_fields', array( $this, 'render_product_cat_box' ), 25, 1 );
		add_action( 'wp_ajax_scacb_save_key', array( $this, 'ajax_save_key' ) );
		add_action( 'wp_ajax_scacb_run_job', array( $this, 'ajax_run_job' ) );
		add_action( 'wp_ajax_scacb_check_job', array( $this, 'ajax_check_job' ) );
		add_action( 'wp_ajax_scacb_restore_backup', array( $this, 'ajax_restore_backup' ) );
	}

	public function register_menu() {
		add_menu_page(
			'سئو دسته‌بندی و وبلاگ (تیروژ)',
			'سئو دسته و وبلاگ',
			'manage_options',
			'scacb-studio',
			array( $this, 'render_admin_page' ),
			'dashicons-welcome-write-blog',
			58
		);
	}

	public function register_settings() {
		register_setting( 'scacb_settings_group', 'scacb_sync_secret', array( 'sanitize_callback' => 'sanitize_text_field' ) );
		register_setting( 'scacb_settings_group', 'scacb_api_url', array( 'sanitize_callback' => 'esc_url_raw' ) );
		register_setting( 'scacb_settings_group', 'scacb_store_name', array( 'sanitize_callback' => 'sanitize_text_field' ) );
		register_setting( 'scacb_settings_group', 'scacb_brand_niche', array( 'sanitize_callback' => 'sanitize_text_field' ) );
		register_setting( 'scacb_settings_group', 'scacb_default_output_mode', array( 'sanitize_callback' => 'sanitize_key' ) );
		register_setting( 'scacb_settings_group', 'scacb_display_theme', array( 'sanitize_callback' => 'sanitize_key' ) );
		register_setting( 'scacb_settings_group', 'scacb_default_merge_mode', array( 'sanitize_callback' => 'sanitize_key' ) );
		register_setting( 'scacb_settings_group', 'scacb_default_paragraphs', array( 'sanitize_callback' => 'absint' ) );
	}

	public function register_blog_meta_box() {
		add_meta_box(
			'scacb_blog_seo_box',
			'تکمیل و آپدیت سئو تیروژ (بلاگ)',
			array( $this, 'render_blog_meta_box' ),
			'post',
			'side',
			'high'
		);
	}

	public function render_blog_meta_box( $post ) {
		$has_backup = '' !== (string) get_post_meta( $post->ID, '_scacb_backup_content', true );
		echo '<div dir="rtl" style="font-size:12px;line-height:1.8;">';
		echo '<p>وضعیت اتصال به استودیو: <strong>' . ( SCACB_API::is_app_sync_live() ? 'متصل' : 'آماده اتصال با کلید واحد' ) . '</strong></p>';
		echo '<p><a class="button button-primary" href="' . esc_url( admin_url( 'admin.php?page=scacb-studio' ) ) . '">مدیریت در پنل سئو دسته و وبلاگ</a></p>';
		if ( $has_backup ) {
			echo '<p style="color:#15803d;">نسخه پشتیبان متن قبلی ذخیره شده است.</p>';
		}
		echo '</div>';
	}

	public function render_product_cat_box( $term ) {
		$has_backup = '' !== (string) get_term_meta( $term->term_id, '_scacb_backup_description', true );
		$eng_name   = (string) get_term_meta( $term->term_id, 'cat_en_name', true );
		?>
		<tr class="form-field">
			<th scope="row"><label>سئو تیروژ دسته‌بندی</label></th>
			<td>
				<p class="description">
					شناسه دسته‌بندی: <strong><?php echo (int) $term->term_id; ?></strong>
					<?php if ( '' !== $eng_name ) : ?>
						| نام انگلیسی: <code><?php echo esc_html( $eng_name ); ?></code>
					<?php endif; ?>
					<?php if ( $has_backup ) : ?>
						| <span style="color:#15803d;">بکاپ نسخه قبلی موجود است</span>
					<?php endif; ?>
				</p>
			</td>
		</tr>
		<?php
	}

	/**
	 * Updates an existing WooCommerce product_cat OR creates a brand-new product_cat term.
	 * Temporarily bypasses WordPress default pre_term_description kses AFTER strict SCACB_Sanitizer cleaning
	 * so Tiroojh CSS Grid cards & inline SVGs are preserved intact in WooCommerce category pages.
	 */
	public static function sync_product_category( $html, $options = array(), $is_sync_api = false ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return new WP_Error( 'scacb_no_woo', 'افزونه ووکامرس روی سایت فعال نیست.' );
		}
		if ( ! $is_sync_api && ! current_user_can( 'manage_product_terms' ) && ! current_user_can( 'manage_categories' ) ) {
			return new WP_Error( 'scacb_forbidden', 'شما دسترسی مدیریت دسته‌بندی محصولات را ندارید.' );
		}

		$action      = ( isset( $options['action'] ) && 'create' === $options['action'] ) ? 'create' : 'update';
		$output_mode = ( isset( $options['output_mode'] ) && 'pure_paragraphs' === $options['output_mode'] ) ? 'pure_paragraphs' : 'tiroojh_merged';
		$raw_merge   = isset( $options['merge_mode'] ) ? sanitize_key( (string) $options['merge_mode'] ) : 'append_only';
		$merge_mode  = in_array( $raw_merge, array( 'append_only', 'merge_styled', 'smart_merge' ), true ) ? $raw_merge : 'append_only';

		$clean_new = SCACB_Sanitizer::clean_html_source( $html, $output_mode );
		if ( '' === $clean_new ) {
			return new WP_Error( 'scacb_empty_html', 'محتوای معتبری برای ثبت دسته‌بندی ارسال نشده است.' );
		}

		$term_id = isset( $options['term_id'] ) ? absint( $options['term_id'] ) : 0;
		$name    = isset( $options['name'] ) ? SCACB_Sanitizer::remove_zwnj( sanitize_text_field( (string) $options['name'] ) ) : '';
		$slug    = isset( $options['slug'] ) ? sanitize_title( (string) $options['slug'] ) : '';
		$parent  = isset( $options['parent_id'] ) ? absint( $options['parent_id'] ) : 0;

		// Bypass default WP term_description HTML stripping cleanly AFTER SCACB_Sanitizer has strictly vetted all tags/CSS/SVGs
		$had_pre_kses      = has_filter( 'pre_term_description', 'wp_filter_kses' );
		$had_pre_post_kses = has_filter( 'pre_term_description', 'wp_filter_post_kses' );
		if ( $had_pre_kses ) {
			remove_filter( 'pre_term_description', 'wp_filter_kses' );
		}
		if ( $had_pre_post_kses ) {
			remove_filter( 'pre_term_description', 'wp_filter_post_kses' );
		}
		$had_kses = ( 'tiroojh_merged' === $output_mode && function_exists( 'kses_remove_filters' ) );
		if ( $had_kses ) {
			kses_remove_filters();
		}

		$performed_action = 'updated';

		if ( 'create' === $action ) {
			if ( '' === $name ) {
				self::restore_term_kses_filters( $had_pre_kses, $had_pre_post_kses, $had_kses );
				return new WP_Error( 'scacb_missing_cat_name', 'نام دسته‌بندی جدید الزامی است.' );
			}
			$insert_args = array(
				'description' => $clean_new,
				'parent'      => $parent,
			);
			if ( '' !== $slug ) {
				$insert_args['slug'] = $slug;
			}
			$inserted = wp_insert_term( $name, 'product_cat', $insert_args );
			if ( is_wp_error( $inserted ) ) {
				// If term exists, return explicit helpful error with existing ID
				self::restore_term_kses_filters( $had_pre_kses, $had_pre_post_kses, $had_kses );
				return $inserted;
			}
			$term_id          = (int) $inserted['term_id'];
			$performed_action = 'created';
		} else {
			$term = $term_id > 0 ? get_term( $term_id, 'product_cat' ) : null;
			if ( ! ( $term instanceof WP_Term ) && ! empty( $options['url'] ) ) {
				$term = SCACB_Extractor::resolve_product_cat_by_url( (string) $options['url'] );
			}
			if ( ! ( $term instanceof WP_Term ) ) {
				self::restore_term_kses_filters( $had_pre_kses, $had_pre_post_kses, $had_kses );
				return new WP_Error( 'scacb_cat_missing', 'دسته‌بندی محصول برای بروزرسانی پیدا نشد.', array( 'status' => 404 ) );
			}
			$term_id      = (int) $term->term_id;
			$existing_raw = (string) $term->description;

			if ( '' !== trim( $existing_raw ) && '' === (string) get_term_meta( $term_id, '_scacb_backup_description', true ) ) {
				update_term_meta( $term_id, '_scacb_backup_description', $existing_raw );
				update_term_meta( $term_id, '_scacb_backup_time', current_time( 'mysql' ) );
			}

			if ( 'tiroojh_merged' === $output_mode && 'smart_merge' === $merge_mode ) {
				$preserved_media = SCACB_Sanitizer::extract_preserved_media_html( $existing_raw );
				$final_desc      = ( '' !== $preserved_media ) ? ( $clean_new . "\\n\\n" . $preserved_media ) : $clean_new;
			} elseif ( 'tiroojh_merged' === $output_mode && 'merge_styled' === $merge_mode && '' !== trim( $existing_raw ) ) {
				if ( false === strpos( $existing_raw, 'scacb-tiroojh-existing' ) ) {
					$framed     = '<div class="scacb-tiroojh-wrap scacb-tiroojh-existing" dir="rtl" style="border: 1.5px solid #dc143c; border-radius: 14px; padding: 16px 14px; margin: 14px 0; background-color: #ffffff; box-sizing: border-box;">' . $existing_raw . '</div>';
					$final_desc = $framed . "\\n\\n" . $clean_new;
				} else {
					$final_desc = $existing_raw . "\\n\\n" . $clean_new;
				}
			} else {
				$sep        = ( '' !== trim( $existing_raw ) ) ? "\\n\\n" : '';
				$final_desc = $existing_raw . $sep . $clean_new;
			}

			$update_args = array( 'description' => $final_desc );
			if ( '' !== $name && $name !== $term->name ) {
				$update_args['name'] = $name;
			}
			$updated = wp_update_term( $term_id, 'product_cat', $update_args );
			if ( is_wp_error( $updated ) ) {
				self::restore_term_kses_filters( $had_pre_kses, $had_pre_post_kses, $had_kses );
				return $updated;
			}
		}

		self::restore_term_kses_filters( $had_pre_kses, $had_pre_post_kses, $had_kses );

		// Sync Yoast SEO & RankMath Taxonomy Meta
		$meta_updated = false;
		if ( ! empty( $options['update_seo_meta'] ) ) {
			$clean_meta = ! empty( $options['meta_description'] ) ? SCACB_Sanitizer::remove_zwnj( sanitize_text_field( (string) $options['meta_description'] ) ) : '';
			$clean_fk   = ! empty( $options['focus_keyword'] ) ? SCACB_Sanitizer::remove_zwnj( sanitize_text_field( (string) $options['focus_keyword'] ) ) : '';

			if ( '' !== $clean_meta ) {
				update_term_meta( $term_id, 'rank_math_description', $clean_meta );
				$meta_updated = true;
			}
			if ( '' !== $clean_fk ) {
				update_term_meta( $term_id, 'rank_math_focus_keyword', $clean_fk );
				$meta_updated = true;
			}

			// Yoast SEO stores taxonomy SEO fields in wpseo_taxonomy_meta option
			$yoast_tax = get_option( 'wpseo_taxonomy_meta', array() );
			if ( ! is_array( $yoast_tax ) ) {
				$yoast_tax = array();
			}
			if ( ! isset( $yoast_tax['product_cat'] ) || ! is_array( $yoast_tax['product_cat'] ) ) {
				$yoast_tax['product_cat'] = array();
			}
			if ( ! isset( $yoast_tax['product_cat'][ $term_id ] ) || ! is_array( $yoast_tax['product_cat'][ $term_id ] ) ) {
				$yoast_tax['product_cat'][ $term_id ] = array();
			}
			if ( '' !== $clean_meta ) {
				$yoast_tax['product_cat'][ $term_id ]['wpseo_desc'] = $clean_meta;
			}
			if ( '' !== $clean_fk ) {
				$yoast_tax['product_cat'][ $term_id ]['wpseo_focuskw'] = $clean_fk;
			}
			update_option( 'wpseo_taxonomy_meta', $yoast_tax );
		}

		// Sync English Name term meta
		if ( ! empty( $options['english_name'] ) ) {
			$eng = sanitize_text_field( (string) $options['english_name'] );
			update_term_meta( $term_id, 'cat_en_name', $eng );
			update_term_meta( $term_id, '_cat_en_name', $eng );
			update_term_meta( $term_id, 'english_name', $eng );
		}

		// Optional short top summary meta
		if ( ! empty( $options['update_short_desc'] ) && ! empty( $options['short_description'] ) ) {
			$clean_short = SCACB_Sanitizer::clean_html_source( (string) $options['short_description'], 'tiroojh_merged' );
			if ( '' !== $clean_short ) {
				update_term_meta( $term_id, '_scacb_top_description', $clean_short );
			}
		}

		$term_obj = get_term( $term_id, 'product_cat' );
		$link     = ( $term_obj instanceof WP_Term ) ? get_term_link( $term_obj ) : '';
		$title    = ( $term_obj instanceof WP_Term ) ? (string) $term_obj->name : $name;

		self::append_history( array(
			'domain'     => 'product_cat',
			'action'     => $performed_action,
			'item_id'    => $term_id,
			'title'      => $title,
			'url'        => is_wp_error( $link ) ? '' : (string) $link,
			'status'     => 'published',
			'word_count' => SCACB_Extractor::count_words_clean( $clean_new ),
			'date'       => current_time( 'mysql' ),
		) );

		return array(
			'ok'           => true,
			'domain'       => 'product_cat',
			'action'       => $performed_action,
			'term_id'      => $term_id,
			'title'        => $title,
			'meta_updated' => $meta_updated,
			'permalink'    => is_wp_error( $link ) ? '' : (string) $link,
			'edit_link'    => admin_url( 'term.php?taxonomy=product_cat&tag_ID=' . $term_id . '&post_type=product' ),
		);
	}

	private static function restore_term_kses_filters( $had_pre_kses, $had_pre_post_kses, $had_kses ) {
		if ( $had_kses && function_exists( 'kses_init_filters' ) ) {
			kses_init_filters();
		}
		if ( $had_pre_kses ) {
			add_filter( 'pre_term_description', 'wp_filter_kses' );
		}
		if ( $had_pre_post_kses ) {
			add_filter( 'pre_term_description', 'wp_filter_post_kses' );
		}
	}

	/**
	 * Updates an existing WordPress Blog Post OR creates a brand-new Blog Post.
	 */
	public static function sync_blog_post( $html, $options = array(), $is_sync_api = false ) {
		$action      = ( isset( $options['action'] ) && 'create' === $options['action'] ) ? 'create' : 'update';
		$output_mode = ( isset( $options['output_mode'] ) && 'pure_paragraphs' === $options['output_mode'] ) ? 'pure_paragraphs' : 'tiroojh_merged';
		$raw_merge   = isset( $options['merge_mode'] ) ? sanitize_key( (string) $options['merge_mode'] ) : 'append_only';
		$merge_mode  = in_array( $raw_merge, array( 'append_only', 'merge_styled', 'smart_merge' ), true ) ? $raw_merge : 'append_only';
		$post_status = isset( $options['post_status'] ) ? sanitize_key( (string) $options['post_status'] ) : 'draft';

		if ( ! $is_sync_api && ! current_user_can( 'edit_posts' ) ) {
			return new WP_Error( 'scacb_forbidden', 'شما دسترسی ویرایش یا ایجاد مقاله را ندارید.' );
		}

		$clean_new = SCACB_Sanitizer::clean_html_source( $html, $output_mode );
		if ( '' === $clean_new ) {
			return new WP_Error( 'scacb_empty_html', 'محتوای معتبری برای ثبت مقاله ارسال نشده است.' );
		}

		$had_kses = ( 'tiroojh_merged' === $output_mode && function_exists( 'kses_remove_filters' ) );
		if ( $had_kses ) {
			kses_remove_filters();
		}

		$post_id          = isset( $options['post_id'] ) ? absint( $options['post_id'] ) : 0;
		$title            = isset( $options['title'] ) ? SCACB_Sanitizer::remove_zwnj( sanitize_text_field( (string) $options['title'] ) ) : '';
		$slug             = isset( $options['slug'] ) ? sanitize_title( (string) $options['slug'] ) : '';
		$performed_action = 'updated';

		if ( 'create' === $action ) {
			if ( '' === $title ) {
				if ( $had_kses && function_exists( 'kses_init_filters' ) ) {
					kses_init_filters();
				}
				return new WP_Error( 'scacb_missing_title', 'عنوان مقاله جدید الزامی است.' );
			}
			$insert_args = array(
				'post_type'    => 'post',
				'post_title'   => $title,
				'post_content' => wp_slash( $clean_new ),
				'post_status'  => ( 'publish' === $post_status ) ? 'publish' : 'draft',
			);
			if ( '' !== $slug ) {
				$insert_args['post_name'] = $slug;
			}
			if ( ! empty( $options['category_ids'] ) && is_array( $options['category_ids'] ) ) {
				$insert_args['post_category'] = array_values( array_filter( array_map( 'absint', $options['category_ids'] ) ) );
			}
			if ( ! empty( $options['tags'] ) && is_array( $options['tags'] ) ) {
				$insert_args['tags_input'] = array_values( array_filter( array_map( 'sanitize_text_field', $options['tags'] ) ) );
			}
			if ( ! empty( $options['update_short_desc'] ) && ! empty( $options['short_description'] ) ) {
				$insert_args['post_excerpt'] = wp_strip_all_tags( SCACB_Sanitizer::remove_zwnj( (string) $options['short_description'] ) );
			}

			$inserted_id = wp_insert_post( $insert_args, true );
			if ( $had_kses && function_exists( 'kses_init_filters' ) ) {
				kses_init_filters();
			}
			if ( is_wp_error( $inserted_id ) ) {
				return $inserted_id;
			}
			$post_id          = (int) $inserted_id;
			$performed_action = 'created';
		} else {
			if ( $post_id <= 0 && ! empty( $options['url'] ) ) {
				$post_id = url_to_postid( (string) $options['url'] );
			}
			$post = $post_id > 0 ? get_post( $post_id ) : null;
			if ( ! ( $post instanceof WP_Post ) ) {
				if ( $had_kses && function_exists( 'kses_init_filters' ) ) {
					kses_init_filters();
				}
				return new WP_Error( 'scacb_post_missing', 'مقاله وبلاگ برای بروزرسانی یافت نشد.', array( 'status' => 404 ) );
			}

			$existing_raw = (string) $post->post_content;
			if ( '' !== trim( $existing_raw ) && '' === (string) get_post_meta( $post_id, '_scacb_backup_content', true ) ) {
				update_post_meta( $post_id, '_scacb_backup_content', $existing_raw );
				update_post_meta( $post_id, '_scacb_backup_time', current_time( 'mysql' ) );
			}

			if ( 'tiroojh_merged' === $output_mode && 'smart_merge' === $merge_mode ) {
				$preserved_media = SCACB_Sanitizer::extract_preserved_media_html( $existing_raw );
				$updated_body    = ( '' !== $preserved_media ) ? ( $clean_new . "\\n\\n" . $preserved_media ) : $clean_new;
			} elseif ( 'tiroojh_merged' === $output_mode && 'merge_styled' === $merge_mode && '' !== trim( $existing_raw ) ) {
				if ( false === strpos( $existing_raw, 'scacb-tiroojh-existing' ) ) {
					$framed       = '<div class="scacb-tiroojh-wrap scacb-tiroojh-existing" dir="rtl" style="border: 1.5px solid #dc143c; border-radius: 14px; padding: 16px 14px; margin: 14px 0; background-color: #ffffff; box-sizing: border-box;">' . $existing_raw . '</div>';
					$updated_body = $framed . "\\n\\n" . $clean_new;
				} else {
					$updated_body = $existing_raw . "\\n\\n" . $clean_new;
				}
			} else {
				$sep          = ( '' !== trim( $existing_raw ) ) ? "\\n\\n" : '';
				$updated_body = $existing_raw . $sep . $clean_new;
			}

			$update_args = array(
				'ID'           => $post_id,
				'post_content' => wp_slash( $updated_body ),
			);
			if ( 'publish' === $post_status || 'draft' === $post_status ) {
				$update_args['post_status'] = $post_status;
			}
			if ( ! empty( $options['update_short_desc'] ) && ! empty( $options['short_description'] ) ) {
				$update_args['post_excerpt'] = wp_strip_all_tags( SCACB_Sanitizer::remove_zwnj( (string) $options['short_description'] ) );
			}

			$updated = wp_update_post( $update_args, true );
			if ( $had_kses && function_exists( 'kses_init_filters' ) ) {
				kses_init_filters();
			}
			if ( is_wp_error( $updated ) ) {
				return $updated;
			}
		}

		// Sync Yoast & RankMath SEO Meta
		$meta_updated = false;
		if ( ! empty( $options['update_seo_meta'] ) ) {
			if ( ! empty( $options['meta_description'] ) ) {
				$clean_meta = SCACB_Sanitizer::remove_zwnj( sanitize_text_field( (string) $options['meta_description'] ) );
				update_post_meta( $post_id, '_yoast_wpseo_metadesc', $clean_meta );
				update_post_meta( $post_id, 'rank_math_description', $clean_meta );
				update_post_meta( $post_id, '_rank_math_description', $clean_meta );
				$meta_updated = true;
			}
			if ( ! empty( $options['focus_keyword'] ) ) {
				$fk = SCACB_Sanitizer::remove_zwnj( sanitize_text_field( (string) $options['focus_keyword'] ) );
				update_post_meta( $post_id, '_yoast_wpseo_focuskw', $fk );
				update_post_meta( $post_id, 'rank_math_focus_keyword', $fk );
				$meta_updated = true;
			}
		}

		if ( ! empty( $options['english_name'] ) ) {
			$eng = sanitize_text_field( (string) $options['english_name'] );
			update_post_meta( $post_id, 'post_en_name', $eng );
			update_post_meta( $post_id, 'english_name', $eng );
		}

		$final_post   = get_post( $post_id );
		$final_status = ( $final_post instanceof WP_Post ) ? (string) $final_post->post_status : $post_status;

		self::append_history( array(
			'domain'     => 'blog_post',
			'action'     => $performed_action,
			'item_id'    => $post_id,
			'title'      => get_the_title( $post_id ),
			'url'        => get_permalink( $post_id ),
			'status'     => $final_status,
			'word_count' => SCACB_Extractor::count_words_clean( $clean_new ),
			'date'       => current_time( 'mysql' ),
		) );

		return array(
			'ok'           => true,
			'domain'       => 'blog_post',
			'action'       => $performed_action,
			'post_id'      => $post_id,
			'post_status'  => $final_status,
			'title'        => get_the_title( $post_id ),
			'meta_updated' => $meta_updated,
			'permalink'    => get_permalink( $post_id ),
			'edit_link'    => admin_url( 'post.php?post=' . $post_id . '&action=edit' ),
		);
	}

	public static function restore_backup_item( $domain, $item_id, $is_sync_api = false ) {
		$item_id = absint( $item_id );
		if ( 'product_cat' === $domain ) {
			if ( ! $is_sync_api && ! current_user_can( 'manage_categories' ) ) {
				return new WP_Error( 'scacb_forbidden', 'دسترسی غیرمجاز.' );
			}
			$backup = get_term_meta( $item_id, '_scacb_backup_description', true );
			if ( ! is_string( $backup ) || '' === $backup ) {
				return new WP_Error( 'scacb_no_backup', 'بکاپ قبلی برای این دسته‌بندی موجود نیست.' );
			}
			$had_pre = has_filter( 'pre_term_description', 'wp_filter_kses' );
			if ( $had_pre ) {
				remove_filter( 'pre_term_description', 'wp_filter_kses' );
			}
			$res = wp_update_term( $item_id, 'product_cat', array( 'description' => $backup ) );
			if ( $had_pre ) {
				add_filter( 'pre_term_description', 'wp_filter_kses' );
			}
			if ( is_wp_error( $res ) ) {
				return $res;
			}
			return array( 'ok' => true, 'domain' => 'product_cat', 'id' => $item_id );
		}

		if ( ! $is_sync_api && ! current_user_can( 'edit_post', $item_id ) ) {
			return new WP_Error( 'scacb_forbidden', 'دسترسی غیرمجاز.' );
		}
		$backup = get_post_meta( $item_id, '_scacb_backup_content', true );
		if ( ! is_string( $backup ) || '' === $backup ) {
			return new WP_Error( 'scacb_no_backup', 'بکاپ قبلی برای این مقاله موجود نیست.' );
		}
		$res = wp_update_post( array(
			'ID'           => $item_id,
			'post_content' => wp_slash( $backup ),
		), true );
		if ( is_wp_error( $res ) ) {
			return $res;
		}
		return array( 'ok' => true, 'domain' => 'blog_post', 'id' => $item_id );
	}

	private static function append_history( $entry ) {
		$history = get_option( 'scacb_history', array() );
		if ( ! is_array( $history ) ) {
			$history = array();
		}
		array_unshift( $history, $entry );
		update_option( 'scacb_history', array_slice( $history, 0, 50 ) );
	}

	public function ajax_save_key() {
		check_ajax_referer( 'scacb_nonce', 'nonce' );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( array( 'message' => 'دسترسی غیرمجاز.' ) );
		}
		$key = isset( $_POST['sync_key'] ) ? sanitize_text_field( wp_unslash( $_POST['sync_key'] ) ) : '';
		if ( '' !== $key ) {
			update_option( 'scacb_sync_secret', $key );
		}
		wp_send_json_success( array( 'key' => scacb_get_unified_key() ) );
	}

	public function ajax_run_job() {
		check_ajax_referer( 'scacb_nonce', 'nonce' );
		if ( ! current_user_can( 'edit_posts' ) ) {
			wp_send_json_error( array( 'message' => 'دسترسی غیرمجاز.' ) );
		}
		$domain    = isset( $_POST['domain'] ) ? sanitize_key( wp_unslash( $_POST['domain'] ) ) : 'product_cat';
		$action    = isset( $_POST['op_action'] ) ? sanitize_key( wp_unslash( $_POST['op_action'] ) ) : 'update';
		$item_id   = isset( $_POST['item_id'] ) ? absint( $_POST['item_id'] ) : 0;
		$title     = isset( $_POST['title'] ) ? sanitize_text_field( wp_unslash( $_POST['title'] ) ) : '';
		$keywords  = isset( $_POST['keywords'] ) ? sanitize_text_field( wp_unslash( $_POST['keywords'] ) ) : '';
		$instr     = isset( $_POST['instruction'] ) ? sanitize_textarea_field( wp_unslash( $_POST['instruction'] ) ) : '';
		$status    = isset( $_POST['post_status'] ) ? sanitize_key( wp_unslash( $_POST['post_status'] ) ) : 'draft';
		$existing  = '';

		if ( 'update' === $action && $item_id > 0 ) {
			$ext = ( 'product_cat' === $domain )
				? SCACB_Extractor::extract_product_category( $item_id )
				: SCACB_Extractor::extract_blog_post( $item_id );
			if ( ! is_wp_error( $ext ) ) {
				$title    = '' !== $title ? $title : $ext['title'];
				$existing = $ext['existingContent'];
			}
		}

		$payload = array(
			'domain'          => $domain,
			'operationMode'   => $action,
			'title'           => $title,
			'keywords'        => array_values( array_filter( array_map( 'trim', explode( ',', str_replace( '،', ',', $keywords ) ) ) ) ),
			'existingContent' => $existing,
			'instruction'     => $instr,
			'paragraphCount'  => (int) get_option( 'scacb_default_paragraphs', 3 ),
			'outputMode'      => (string) get_option( 'scacb_default_output_mode', 'tiroojh_merged' ),
			'displayTheme'    => (string) get_option( 'scacb_display_theme', 'editorial_magazine' ),
			'mergeMode'       => (string) get_option( 'scacb_default_merge_mode', 'append_only' ),
		);

		$res = SCACB_API::generate_content( $payload, array(
			'domain'            => $domain,
			'action'            => $action,
			'item_id'           => $item_id,
			'title'             => $title,
			'post_status'       => $status,
			'auto_apply'        => true,
			'merge_mode'        => $payload['mergeMode'],
			'update_seo_meta'   => true,
			'update_short_desc' => true,
		) );

		if ( is_wp_error( $res ) ) {
			wp_send_json_error( array( 'message' => $res->get_error_message() ) );
		}

		wp_send_json_success( $res );
	}

	public function ajax_check_job() {
		check_ajax_referer( 'scacb_nonce', 'nonce' );
		if ( ! current_user_can( 'edit_posts' ) ) {
			wp_send_json_error( array( 'message' => 'دسترسی غیرمجاز.' ) );
		}
		$job_id = isset( $_POST['job_id'] ) ? sanitize_text_field( wp_unslash( $_POST['job_id'] ) ) : '';
		$jobs   = get_option( 'scacb_sync_jobs', array() );
		if ( ! isset( $jobs[ $job_id ] ) ) {
			wp_send_json_error( array( 'message' => 'درخواست یافت نشد.' ) );
		}
		wp_send_json_success( $jobs[ $job_id ] );
	}

	public function ajax_restore_backup() {
		check_ajax_referer( 'scacb_nonce', 'nonce' );
		$domain  = isset( $_POST['domain'] ) ? sanitize_key( wp_unslash( $_POST['domain'] ) ) : 'product_cat';
		$item_id = isset( $_POST['item_id'] ) ? absint( $_POST['item_id'] ) : 0;
		$res     = self::restore_backup_item( $domain, $item_id, false );
		if ( is_wp_error( $res ) ) {
			wp_send_json_error( array( 'message' => $res->get_error_message() ) );
		}
		wp_send_json_success( $res );
	}

	public function render_admin_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$unified_key = scacb_get_unified_key();
		$is_live     = SCACB_API::is_app_sync_live();
		$history     = get_option( 'scacb_history', array() );
		$cats_res    = SCACB_Extractor::list_product_categories();
		$posts_res   = SCACB_Extractor::list_blog_posts( array( 'per_page' => 50 ) );
		$nonce       = wp_create_nonce( 'scacb_nonce' );
		?>
		<div class="wrap" dir="rtl" style="max-width:1100px;">
			<h1>استودیو سئو دسته‌بندی ووکامرس و وبلاگ (نسخه <?php echo esc_html( SCACB_VERSION ); ?>)</h1>
			<p>اتصال یکپارچه با کلید واحد API برای بروزرسانی و نگارش جدید محتوای دسته‌بندی محصولات ووکامرس و مقالات وبلاگ مطابق قوانین سئو تیروژ.</p>

			<div style="background:#fff;border:1px solid #dcdcde;border-radius:10px;padding:18px;margin:16px 0;">
				<h2 style="margin-top:0;">تنظیمات کلید اتصال واحد (Unified API Key)</h2>
				<p>وضعیت همگام‌سازی زنده با پنل استودیو:
					<strong style="color:<?php echo $is_live ? '#15803d' : '#b45309'; ?>;">
						<?php echo $is_live ? 'متصل و همگام‌سازی فعال' : 'در انتظار اتصال از پنل استودیو'; ?>
					</strong>
				</p>
				<form method="post" action="options.php">
					<?php settings_fields( 'scacb_settings_group' ); ?>
					<table class="form-table">
						<tr>
							<th>کلید اتصال واحد (Unified Key)</th>
							<td>
								<input type="text" name="scacb_sync_secret" value="<?php echo esc_attr( $unified_key ); ?>" class="regular-text code" style="direction:ltr;text-align:left;" />
								<p class="description">این کلید را در نوار بالای استودیو وب همراه با آدرس سایت (<code><?php echo esc_html( home_url( '/' ) ); ?></code>) وارد کنید.</p>
							</td>
						</tr>
						<tr>
							<th>نام فروشگاه / برند (باکس جمع‌بندی)</th>
							<td>
								<input type="text" name="scacb_store_name" value="<?php echo esc_attr( (string) get_option( 'scacb_store_name', 'فروشگاه لوازم آرایشی تیروژ' ) ); ?>" class="regular-text" />
							</td>
						</tr>
						<tr>
							<th>حوزه کاری برند (خلاصه باکس پایانی)</th>
							<td>
								<input type="text" name="scacb_brand_niche" value="<?php echo esc_attr( (string) get_option( 'scacb_brand_niche', 'فروشگاه تخصصی لوازم آرایشی، مراقبت پوست و مو' ) ); ?>" class="regular-text" />
							</td>
						</tr>
						<tr>
							<th>قالب نمایشی پیش‌فرض به کاربر</th>
							<td>
								<?php $cur_theme = (string) get_option( 'scacb_display_theme', 'editorial_magazine' ); ?>
								<select name="scacb_display_theme" class="regular-text">
									<option value="editorial_magazine" <?php selected( $cur_theme, 'editorial_magazine' ); ?>>مجله‌ای لوکس (Editorial)</option>
									<option value="minimal_swiss" <?php selected( $cur_theme, 'minimal_swiss' ); ?>>مینیمال کلینیکال (Swiss Grid)</option>
									<option value="soft_bento" <?php selected( $cur_theme, 'soft_bento' ); ?>>بنتو مدرن و نرم (Soft Bento)</option>
									<option value="classic_tiroojh" <?php selected( $cur_theme, 'classic_tiroojh' ); ?>>کلاسیک تیروژ (نسخه مرجع)</option>
								</select>
							</td>
						</tr>
						<tr>
							<th>آدرس سرور API</th>
							<td>
								<input type="url" name="scacb_api_url" value="<?php echo esc_attr( (string) get_option( 'scacb_api_url', SCACB_DEFAULT_API_URL ) ); ?>" class="regular-text code" style="direction:ltr;text-align:left;" />
							</td>
						</tr>
					</table>
					<?php submit_button( 'ذخیره تنظیمات' ); ?>
				</form>
			</div>

			<div style="background:#fff;border:1px solid #dcdcde;border-radius:10px;padding:18px;margin:16px 0;">
				<h2 style="margin-top:0;">آمار سریع سایت</h2>
				<p>
					تعداد دسته‌بندی محصولات ووکامرس: <strong><?php echo count( $cats_res['categories'] ); ?></strong> |
					تعداد مقالات وبلاگ: <strong><?php echo count( $posts_res['posts'] ); ?></strong>
				</p>
				<p class="description">برای آپدیت گروهی، پیش‌نمایش زنده قالب تیروژ، بررسی ۸ قانون سئو و ایجاد دسته‌بندی یا مقاله جدید، از استودیو وب متصل‌شده با کلید واحد استفاده کنید.</p>
			</div>

			<div style="background:#fff;border:1px solid #dcdcde;border-radius:10px;padding:18px;margin:16px 0;">
				<h2 style="margin-top:0;">تاریخچه عملیات و بازگردانی بکاپ</h2>
				<?php if ( empty( $history ) ) : ?>
					<p>هنوز عملیاتی ثبت نشده است.</p>
				<?php else : ?>
					<table class="widefat striped">
						<thead>
							<tr>
								<th>بخش</th>
								<th>عملیات</th>
								<th>عنوان</th>
								<th>کلمات</th>
								<th>تاریخ</th>
								<th>بازگردانی</th>
							</tr>
						</thead>
						<tbody>
							<?php foreach ( array_slice( $history, 0, 20 ) as $row ) : ?>
								<tr>
									<td><?php echo ( 'product_cat' === ( $row['domain'] ?? '' ) ) ? 'دسته‌بندی ووکامرس' : 'مقاله وبلاگ'; ?></td>
									<td><?php echo ( 'created' === ( $row['action'] ?? '' ) ) ? 'ساخت جدید' : 'بروزرسانی'; ?></td>
									<td><a href="<?php echo esc_url( (string) ( $row['url'] ?? '' ) ); ?>" target="_blank"><?php echo esc_html( (string) ( $row['title'] ?? '' ) ); ?></a></td>
									<td><?php echo (int) ( $row['word_count'] ?? 0 ); ?></td>
									<td><?php echo esc_html( (string) ( $row['date'] ?? '' ) ); ?></td>
									<td>
										<button type="button" class="button scacb-restore-btn" data-domain="<?php echo esc_attr( (string) ( $row['domain'] ?? 'product_cat' ) ); ?>" data-id="<?php echo (int) ( $row['item_id'] ?? 0 ); ?>">بازگردانی بکاپ</button>
									</td>
								</tr>
							<?php endforeach; ?>
						</tbody>
					</table>
				<?php endif; ?>
			</div>
		</div>
		<script>
			document.querySelectorAll('.scacb-restore-btn').forEach(function(btn){
				btn.addEventListener('click', function(){
					btn.disabled = true;
					var fd = new FormData();
					fd.append('action', 'scacb_restore_backup');
					fd.append('nonce', '<?php echo esc_js( $nonce ); ?>');
					fd.append('domain', btn.getAttribute('data-domain'));
					fd.append('item_id', btn.getAttribute('data-id'));
					fetch(ajaxurl, { method: 'POST', body: fd })
						.then(function(r){ return r.json(); })
						.then(function(res){
							btn.textContent = res.success ? 'بازگردانی شد' : (res.data && res.data.message ? res.data.message : 'خطا');
						})
						.catch(function(){ btn.disabled = false; });
				});
			});
		</script>
		<?php
	}
}
`;

  const readmeTxt = `=== SEO Category & Blog Studio (Tiroojh Edition) ===
Requires at least: 5.8
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: ${CURRENT_PLUGIN_VERSION}
License: GPLv2 or later

افزونه وردپرس اختصاصی برای بروزرسانی و نگارش جدید محتوای سئو شده دسته‌بندی محصولات ووکامرس (product_cat) و مقالات وبلاگ (post) با رعایت کامل قوانین سئو تیروژ.

== امکانات کلیدی ==
* اتصال مستقیم و امن با کلید واحد API (X-SCACB-Sync-Key)
* پشتیبانی همزمان از دسته‌بندی محصولات ووکامرس و مقالات وبلاگ
* قابلیت بروزرسانی (ادغام هوشمند بدون تکرار / قاب‌بندی / الحاق) با بکاپ یک‌کلیکی
* قابلیت ساخت و نگارش جدید دسته‌بندی محصول و مقاله وبلاگ به‌صورت مستقیم روی سایت مقصد
* حفظ کامل CSS Grid، کارت‌های ریسپانسیو و آیکون‌های SVG در توضیحات دسته‌بندی ووکامرس و مقالات
* حذف مطلق نیم‌فاصله (U+200C) و همگام‌سازی خودکار متای Yoast SEO و RankMath
`;

  return [
    {
      path: 'seo-cat-blog-studio/seo-cat-blog-studio.php',
      title: 'seo-cat-blog-studio.php',
      description: 'فایل اصلی افزونه، تعریف REST API برای دسته‌بندی ووکامرس و وبلاگ، استایل فرانت‌اند و کلید اتصال واحد',
      language: 'php',
      content: mainPluginPhp,
    },
    {
      path: 'seo-cat-blog-studio/includes/class-scacb-sanitizer.php',
      title: 'includes/class-scacb-sanitizer.php',
      description: 'پالایشگر سخت‌گیرانه حذف نیم‌فاصله، مجازسازی ایمن CSS Grid/SVG و حفظ تصاویر قبلی هنگام ادغام هوشمند',
      language: 'php',
      content: sanitizerPhp,
    },
    {
      path: 'seo-cat-blog-studio/includes/class-scacb-extractor.php',
      title: 'includes/class-scacb-extractor.php',
      description: 'استخراجگر مستقیم دسته‌بندی محصولات ووکامرس (همراه نمونه محصولات) و مقالات وبلاگ از دیتابیس وردپرس',
      language: 'php',
      content: extractorPhp,
    },
    {
      path: 'seo-cat-blog-studio/includes/class-scacb-api.php',
      title: 'includes/class-scacb-api.php',
      description: 'کلاینت اتصال به سرور API و صف همگام‌سازی معکوس (Reverse-Sync Queue)',
      language: 'php',
      content: apiPhp,
    },
    {
      path: 'seo-cat-blog-studio/includes/class-scacb-admin.php',
      title: 'includes/class-scacb-admin.php',
      description: 'پنل مدیریت پیشخوان وردپرس، متاباکس وبلاگ/دسته‌بندی، موتور آپدیت و ساخت جدید و بازگردانی بکاپ',
      language: 'php',
      content: adminPhp,
    },
    {
      path: 'seo-cat-blog-studio/readme.txt',
      title: 'readme.txt',
      description: 'راهنمای استاندارد نصب و امکانات افزونه وردپرس',
      language: 'txt',
      content: readmeTxt,
    },
  ];
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // tabele CMS są w osobnym schemacie "payload" (stare tabele bloga w schemacie public zostają nietknięte)
  await db.execute(sql`CREATE SCHEMA IF NOT EXISTS "payload";`)
  await db.execute(sql`
   CREATE TYPE "payload"."_locales" AS ENUM('pl', 'en', 'de', 'ar', 'hu', 'es');
  CREATE TYPE "payload"."enum_trips_blocks_text_image_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee');
  CREATE TYPE "payload"."enum_trips_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "payload"."enum_trips_blocks_days_days" AS ENUM('Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd');
  CREATE TYPE "payload"."enum_trips_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  CREATE TYPE "payload"."enum_trips_page_type" AS ENUM('cms', 'custom');
  CREATE TYPE "payload"."enum_trips_kind" AS ENUM('trip', 'sleigh');
  CREATE TYPE "payload"."enum_trips_category" AS ENUM('poland', 'foreign', 'active');
  CREATE TYPE "payload"."enum_trips_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee');
  CREATE TYPE "payload"."enum__trips_v_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "payload"."enum__trips_v_blocks_days_days" AS ENUM('Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd');
  CREATE TYPE "payload"."enum__trips_v_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  CREATE TYPE "payload"."enum__trips_v_version_page_type" AS ENUM('cms', 'custom');
  CREATE TYPE "payload"."enum__trips_v_version_kind" AS ENUM('trip', 'sleigh');
  CREATE TYPE "payload"."enum__trips_v_version_category" AS ENUM('poland', 'foreign', 'active');
  CREATE TYPE "payload"."enum__trips_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__trips_v_published_locale" AS ENUM('pl', 'en', 'de', 'ar', 'hu', 'es');
  CREATE TYPE "payload"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__posts_v_published_locale" AS ENUM('pl', 'en', 'de', 'ar', 'hu', 'es');
  CREATE TYPE "payload"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "payload"."enum_homepage_slides_link_type" AS ENUM('trip', 'custom');
  CREATE TYPE "payload"."enum_homepage_slides_season" AS ENUM('all', 'winter', 'summer');
  CREATE TYPE "payload"."enum_homepage_services_cards_icon" AS ENUM('bus', 'search', 'people');
  CREATE TYPE "payload"."enum__homepage_v_version_slides_link_type" AS ENUM('trip', 'custom');
  CREATE TYPE "payload"."enum__homepage_v_version_slides_season" AS ENUM('all', 'winter', 'summer');
  CREATE TYPE "payload"."enum__homepage_v_version_services_cards_icon" AS ENUM('bus', 'search', 'people');
  CREATE TABLE "payload"."trips_blocks_text_image_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum_trips_blocks_text_image_items_icon" DEFAULT 'check'
  );
  
  CREATE TABLE "payload"."trips_blocks_text_image_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_text_image_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_text_image_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" "payload"."enum_trips_blocks_text_image_image_position" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_text_image_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"list_heading" varchar,
  	"image_caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_heading_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_list_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_list_locales" (
  	"title" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_checklist_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_checklist_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_checklist_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_prices_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_prices_rows_locales" (
  	"label" varchar,
  	"price" varchar,
  	"price2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_prices_locales" (
  	"col1" varchar DEFAULT 'Bilet',
  	"col2" varchar DEFAULT 'Cena',
  	"col3" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_program_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_program_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_program_locales" (
  	"title" varchar DEFAULT 'Program wycieczki',
  	"info" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_days_days" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "payload"."enum_trips_blocks_days_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_call_info" boolean,
  	"details" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_toggle_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_toggle_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_toggle" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_toggle_locales" (
  	"label" varchar DEFAULT 'Warunki uczestnictwa',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Najczęściej zadawane pytania (FAQ)',
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_why_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_why_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_why_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_text_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_buttons_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_buttons_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."trips_blocks_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips_blocks_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "payload"."enum_trips_blocks_widget_type",
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."trips" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_summer_id" integer,
  	"image_winter_id" integer,
  	"page_type" "payload"."enum_trips_page_type" DEFAULT 'cms',
  	"link" varchar,
  	"hero_video" varchar,
  	"hero_image_id" integer,
  	"hide_hero" boolean,
  	"show_cta" boolean DEFAULT true,
  	"kind" "payload"."enum_trips_kind" DEFAULT 'trip',
  	"popular" boolean,
  	"category" "payload"."enum_trips_category",
  	"key" varchar,
  	"auto_translate" boolean DEFAULT true,
  	"retranslate_all" boolean,
  	"translation_status" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_trips_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."trips_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"popular_title" varchar,
  	"popular_description" varchar,
  	"slug" varchar,
  	"heading" varchar,
  	"intro_heading" varchar,
  	"intro_text" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."trips_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text_image_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum__trips_v_blocks_text_image_items_icon" DEFAULT 'check',
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text_image_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text_image_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text_image_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" "payload"."enum__trips_v_blocks_text_image_image_position" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text_image_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"list_heading" varchar,
  	"image_caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_heading_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_list_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_list_locales" (
  	"title" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_checklist_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_checklist_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_checklist_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_prices_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_prices_rows_locales" (
  	"label" varchar,
  	"price" varchar,
  	"price2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_prices_locales" (
  	"col1" varchar DEFAULT 'Bilet',
  	"col2" varchar DEFAULT 'Cena',
  	"col3" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_program_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_program_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_program_locales" (
  	"title" varchar DEFAULT 'Program wycieczki',
  	"info" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_days_days" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "payload"."enum__trips_v_blocks_days_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_call_info" boolean,
  	"details" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_toggle_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_toggle_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_toggle" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_toggle_locales" (
  	"label" varchar DEFAULT 'Warunki uczestnictwa',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Najczęściej zadawane pytania (FAQ)',
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_why_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_why_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_why_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_text_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_buttons_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_buttons_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "payload"."enum__trips_v_blocks_widget_type",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_trips_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_image_summer_id" integer,
  	"version_image_winter_id" integer,
  	"version_page_type" "payload"."enum__trips_v_version_page_type" DEFAULT 'cms',
  	"version_link" varchar,
  	"version_hero_video" varchar,
  	"version_hero_image_id" integer,
  	"version_hide_hero" boolean,
  	"version_show_cta" boolean DEFAULT true,
  	"version_kind" "payload"."enum__trips_v_version_kind" DEFAULT 'trip',
  	"version_popular" boolean,
  	"version_category" "payload"."enum__trips_v_version_category",
  	"version_key" varchar,
  	"version_auto_translate" boolean DEFAULT true,
  	"version_retranslate_all" boolean,
  	"version_translation_status" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__trips_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__trips_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_trips_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_popular_title" varchar,
  	"version_popular_description" varchar,
  	"version_slug" varchar,
  	"version_heading" varchar,
  	"version_intro_heading" varchar,
  	"version_intro_text" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "payload"."posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cover_image_id" integer,
  	"cta_primary_url" varchar,
  	"cta_secondary_url" varchar,
  	"published_at" timestamp(3) with time zone,
  	"legacy_id" numeric,
  	"auto_translate" boolean DEFAULT true,
  	"retranslate_all" boolean,
  	"translation_status" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"cta_title" varchar,
  	"cta_description" varchar,
  	"cta_primary_label" varchar,
  	"cta_secondary_label" varchar,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_cover_image_id" integer,
  	"version_cta_primary_url" varchar,
  	"version_cta_secondary_url" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_legacy_id" numeric,
  	"version_auto_translate" boolean DEFAULT true,
  	"version_retranslate_all" boolean,
  	"version_translation_status" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__posts_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_cta_title" varchar,
  	"version_cta_description" varchar,
  	"version_cta_primary_label" varchar,
  	"version_cta_secondary_label" varchar,
  	"version_slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"source_path" varchar,
  	"auto_translate" boolean DEFAULT true,
  	"retranslate_all" boolean,
  	"translation_status" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "payload"."media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "payload"."users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "payload"."enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"trips_id" integer,
  	"posts_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload"."payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload"."payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."homepage_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "payload"."enum_homepage_slides_link_type" DEFAULT 'trip',
  	"season" "payload"."enum_homepage_slides_season" DEFAULT 'all',
  	"trip_id" integer,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."homepage_slides_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."homepage_why_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."homepage_why_cards_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."homepage_services_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum_homepage_services_cards_icon" DEFAULT 'bus'
  );
  
  CREATE TABLE "payload"."homepage_services_cards_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."homepage_reviews_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."homepage_reviews_items_locales" (
  	"name" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."homepage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"about_image1_id" integer,
  	"about_image2_id" integer,
  	"reviews_count" varchar,
  	"reviews_rating" varchar,
  	"cta_link" varchar DEFAULT '/bilety-na-kasprowy-wierch',
  	"auto_translate" boolean DEFAULT true,
  	"retranslate_all" boolean,
  	"translation_status" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."homepage_locales" (
  	"about_heading" varchar,
  	"about_text" varchar,
  	"about_text2" varchar,
  	"why_heading" varchar,
  	"reviews_before" varchar,
  	"reviews_after" varchar,
  	"reviews_text" varchar,
  	"cta_heading" varchar,
  	"cta_button" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_homepage_v_version_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "payload"."enum__homepage_v_version_slides_link_type" DEFAULT 'trip',
  	"season" "payload"."enum__homepage_v_version_slides_season" DEFAULT 'all',
  	"trip_id" integer,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_homepage_v_version_slides_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_homepage_v_version_why_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_homepage_v_version_why_cards_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_homepage_v_version_services_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum__homepage_v_version_services_cards_icon" DEFAULT 'bus',
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_homepage_v_version_services_cards_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_homepage_v_version_reviews_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_homepage_v_version_reviews_items_locales" (
  	"name" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_homepage_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_about_image1_id" integer,
  	"version_about_image2_id" integer,
  	"version_reviews_count" varchar,
  	"version_reviews_rating" varchar,
  	"version_cta_link" varchar DEFAULT '/bilety-na-kasprowy-wierch',
  	"version_auto_translate" boolean DEFAULT true,
  	"version_retranslate_all" boolean,
  	"version_translation_status" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."_homepage_v_locales" (
  	"version_about_heading" varchar,
  	"version_about_text" varchar,
  	"version_about_text2" varchar,
  	"version_why_heading" varchar,
  	"version_reviews_before" varchar,
  	"version_reviews_after" varchar,
  	"version_reviews_text" varchar,
  	"version_cta_heading" varchar,
  	"version_cta_button" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."season" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"is_winter" boolean,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."season_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"trips_id" integer
  );
  
  CREATE TABLE "payload"."company_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar
  );
  
  CREATE TABLE "payload"."company_hours_locales" (
  	"days" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."company" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"phone" varchar,
  	"email" varchar,
  	"address" varchar,
  	"whatsapp" varchar,
  	"facebook" varchar,
  	"instagram" varchar,
  	"auto_translate" boolean DEFAULT true,
  	"retranslate_all" boolean,
  	"translation_status" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload"."trips_blocks_text_image_items" ADD CONSTRAINT "trips_blocks_text_image_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text_image_items_locales" ADD CONSTRAINT "trips_blocks_text_image_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_text_image_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text_image_buttons" ADD CONSTRAINT "trips_blocks_text_image_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text_image_buttons_locales" ADD CONSTRAINT "trips_blocks_text_image_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_text_image_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text_image" ADD CONSTRAINT "trips_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text_image" ADD CONSTRAINT "trips_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text_image_locales" ADD CONSTRAINT "trips_blocks_text_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_heading" ADD CONSTRAINT "trips_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_heading_locales" ADD CONSTRAINT "trips_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_list_items" ADD CONSTRAINT "trips_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_list_items_locales" ADD CONSTRAINT "trips_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_list" ADD CONSTRAINT "trips_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_list_locales" ADD CONSTRAINT "trips_blocks_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_checklist_items" ADD CONSTRAINT "trips_blocks_checklist_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_checklist_items_locales" ADD CONSTRAINT "trips_blocks_checklist_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_checklist_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_checklist" ADD CONSTRAINT "trips_blocks_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_checklist_locales" ADD CONSTRAINT "trips_blocks_checklist_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_prices_rows" ADD CONSTRAINT "trips_blocks_prices_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_prices_rows_locales" ADD CONSTRAINT "trips_blocks_prices_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_prices_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_prices" ADD CONSTRAINT "trips_blocks_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_prices_locales" ADD CONSTRAINT "trips_blocks_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_program_items" ADD CONSTRAINT "trips_blocks_program_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_program_items_locales" ADD CONSTRAINT "trips_blocks_program_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_program_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_program" ADD CONSTRAINT "trips_blocks_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_program_locales" ADD CONSTRAINT "trips_blocks_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_days_days" ADD CONSTRAINT "trips_blocks_days_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."trips_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_days" ADD CONSTRAINT "trips_blocks_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_toggle_items" ADD CONSTRAINT "trips_blocks_toggle_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_toggle_items_locales" ADD CONSTRAINT "trips_blocks_toggle_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_toggle_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_toggle" ADD CONSTRAINT "trips_blocks_toggle_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_toggle_locales" ADD CONSTRAINT "trips_blocks_toggle_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_faq_items" ADD CONSTRAINT "trips_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_faq_items_locales" ADD CONSTRAINT "trips_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_faq" ADD CONSTRAINT "trips_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_faq_locales" ADD CONSTRAINT "trips_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_why_items" ADD CONSTRAINT "trips_blocks_why_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_why_items_locales" ADD CONSTRAINT "trips_blocks_why_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_why_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_why" ADD CONSTRAINT "trips_blocks_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_why_locales" ADD CONSTRAINT "trips_blocks_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text" ADD CONSTRAINT "trips_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_text_locales" ADD CONSTRAINT "trips_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_buttons_items" ADD CONSTRAINT "trips_blocks_buttons_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_buttons_items_locales" ADD CONSTRAINT "trips_blocks_buttons_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_buttons_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_buttons" ADD CONSTRAINT "trips_blocks_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_blocks_widget" ADD CONSTRAINT "trips_blocks_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips" ADD CONSTRAINT "trips_image_summer_id_media_id_fk" FOREIGN KEY ("image_summer_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."trips" ADD CONSTRAINT "trips_image_winter_id_media_id_fk" FOREIGN KEY ("image_winter_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."trips" ADD CONSTRAINT "trips_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."trips_locales" ADD CONSTRAINT "trips_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_rels" ADD CONSTRAINT "trips_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."trips_rels" ADD CONSTRAINT "trips_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_image_items" ADD CONSTRAINT "_trips_v_blocks_text_image_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_image_items_locales" ADD CONSTRAINT "_trips_v_blocks_text_image_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_text_image_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_image_buttons" ADD CONSTRAINT "_trips_v_blocks_text_image_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_image_buttons_locales" ADD CONSTRAINT "_trips_v_blocks_text_image_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_text_image_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_image" ADD CONSTRAINT "_trips_v_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_image" ADD CONSTRAINT "_trips_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_image_locales" ADD CONSTRAINT "_trips_v_blocks_text_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_heading" ADD CONSTRAINT "_trips_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_heading_locales" ADD CONSTRAINT "_trips_v_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_list_items" ADD CONSTRAINT "_trips_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_list_items_locales" ADD CONSTRAINT "_trips_v_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_list" ADD CONSTRAINT "_trips_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_list_locales" ADD CONSTRAINT "_trips_v_blocks_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_checklist_items" ADD CONSTRAINT "_trips_v_blocks_checklist_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_checklist_items_locales" ADD CONSTRAINT "_trips_v_blocks_checklist_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_checklist_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_checklist" ADD CONSTRAINT "_trips_v_blocks_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_checklist_locales" ADD CONSTRAINT "_trips_v_blocks_checklist_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_prices_rows" ADD CONSTRAINT "_trips_v_blocks_prices_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_prices_rows_locales" ADD CONSTRAINT "_trips_v_blocks_prices_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_prices_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_prices" ADD CONSTRAINT "_trips_v_blocks_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_prices_locales" ADD CONSTRAINT "_trips_v_blocks_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_program_items" ADD CONSTRAINT "_trips_v_blocks_program_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_program_items_locales" ADD CONSTRAINT "_trips_v_blocks_program_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_program_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_program" ADD CONSTRAINT "_trips_v_blocks_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_program_locales" ADD CONSTRAINT "_trips_v_blocks_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_days_days" ADD CONSTRAINT "_trips_v_blocks_days_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_trips_v_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_days" ADD CONSTRAINT "_trips_v_blocks_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_toggle_items" ADD CONSTRAINT "_trips_v_blocks_toggle_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_toggle_items_locales" ADD CONSTRAINT "_trips_v_blocks_toggle_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_toggle_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_toggle" ADD CONSTRAINT "_trips_v_blocks_toggle_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_toggle_locales" ADD CONSTRAINT "_trips_v_blocks_toggle_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_faq_items" ADD CONSTRAINT "_trips_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_faq_items_locales" ADD CONSTRAINT "_trips_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_faq" ADD CONSTRAINT "_trips_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_faq_locales" ADD CONSTRAINT "_trips_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_why_items" ADD CONSTRAINT "_trips_v_blocks_why_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_why_items_locales" ADD CONSTRAINT "_trips_v_blocks_why_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_why_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_why" ADD CONSTRAINT "_trips_v_blocks_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_why_locales" ADD CONSTRAINT "_trips_v_blocks_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text" ADD CONSTRAINT "_trips_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_text_locales" ADD CONSTRAINT "_trips_v_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_buttons_items" ADD CONSTRAINT "_trips_v_blocks_buttons_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_buttons_items_locales" ADD CONSTRAINT "_trips_v_blocks_buttons_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_buttons_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_buttons" ADD CONSTRAINT "_trips_v_blocks_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_widget" ADD CONSTRAINT "_trips_v_blocks_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v" ADD CONSTRAINT "_trips_v_parent_id_trips_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."trips"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v" ADD CONSTRAINT "_trips_v_version_image_summer_id_media_id_fk" FOREIGN KEY ("version_image_summer_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v" ADD CONSTRAINT "_trips_v_version_image_winter_id_media_id_fk" FOREIGN KEY ("version_image_winter_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v" ADD CONSTRAINT "_trips_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_locales" ADD CONSTRAINT "_trips_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_rels" ADD CONSTRAINT "_trips_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_rels" ADD CONSTRAINT "_trips_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."posts" ADD CONSTRAINT "posts_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_trips_fk" FOREIGN KEY ("trips_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "payload"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_slides" ADD CONSTRAINT "homepage_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_slides" ADD CONSTRAINT "homepage_slides_trip_id_trips_id_fk" FOREIGN KEY ("trip_id") REFERENCES "payload"."trips"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_slides" ADD CONSTRAINT "homepage_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_slides_locales" ADD CONSTRAINT "homepage_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_why_cards" ADD CONSTRAINT "homepage_why_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_why_cards_locales" ADD CONSTRAINT "homepage_why_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage_why_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_services_cards" ADD CONSTRAINT "homepage_services_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_services_cards_locales" ADD CONSTRAINT "homepage_services_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage_services_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_reviews_items" ADD CONSTRAINT "homepage_reviews_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage_reviews_items_locales" ADD CONSTRAINT "homepage_reviews_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage_reviews_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."homepage" ADD CONSTRAINT "homepage_about_image1_id_media_id_fk" FOREIGN KEY ("about_image1_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage" ADD CONSTRAINT "homepage_about_image2_id_media_id_fk" FOREIGN KEY ("about_image2_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."homepage_locales" ADD CONSTRAINT "homepage_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_slides" ADD CONSTRAINT "_homepage_v_version_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_slides" ADD CONSTRAINT "_homepage_v_version_slides_trip_id_trips_id_fk" FOREIGN KEY ("trip_id") REFERENCES "payload"."trips"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_slides" ADD CONSTRAINT "_homepage_v_version_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_slides_locales" ADD CONSTRAINT "_homepage_v_version_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v_version_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_why_cards" ADD CONSTRAINT "_homepage_v_version_why_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_why_cards_locales" ADD CONSTRAINT "_homepage_v_version_why_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v_version_why_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_services_cards" ADD CONSTRAINT "_homepage_v_version_services_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_services_cards_locales" ADD CONSTRAINT "_homepage_v_version_services_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v_version_services_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_reviews_items" ADD CONSTRAINT "_homepage_v_version_reviews_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_version_reviews_items_locales" ADD CONSTRAINT "_homepage_v_version_reviews_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v_version_reviews_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v" ADD CONSTRAINT "_homepage_v_version_about_image1_id_media_id_fk" FOREIGN KEY ("version_about_image1_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v" ADD CONSTRAINT "_homepage_v_version_about_image2_id_media_id_fk" FOREIGN KEY ("version_about_image2_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_homepage_v_locales" ADD CONSTRAINT "_homepage_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."season_rels" ADD CONSTRAINT "season_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."season"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."season_rels" ADD CONSTRAINT "season_rels_trips_fk" FOREIGN KEY ("trips_id") REFERENCES "payload"."trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."company_hours" ADD CONSTRAINT "company_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."company_hours_locales" ADD CONSTRAINT "company_hours_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."company_hours"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "trips_blocks_text_image_items_order_idx" ON "payload"."trips_blocks_text_image_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_text_image_items_parent_id_idx" ON "payload"."trips_blocks_text_image_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_text_image_items_locales_locale_parent_id_uniqu" ON "payload"."trips_blocks_text_image_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_text_image_items_locales_parent_id_idx" ON "payload"."trips_blocks_text_image_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_text_image_buttons_order_idx" ON "payload"."trips_blocks_text_image_buttons" USING btree ("_order");
  CREATE INDEX "trips_blocks_text_image_buttons_parent_id_idx" ON "payload"."trips_blocks_text_image_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_text_image_buttons_locales_locale_parent_id_uni" ON "payload"."trips_blocks_text_image_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_text_image_buttons_locales_parent_id_idx" ON "payload"."trips_blocks_text_image_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_text_image_order_idx" ON "payload"."trips_blocks_text_image" USING btree ("_order");
  CREATE INDEX "trips_blocks_text_image_parent_id_idx" ON "payload"."trips_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_text_image_path_idx" ON "payload"."trips_blocks_text_image" USING btree ("_path");
  CREATE INDEX "trips_blocks_text_image_image_idx" ON "payload"."trips_blocks_text_image" USING btree ("image_id");
  CREATE UNIQUE INDEX "trips_blocks_text_image_locales_locale_parent_id_unique" ON "payload"."trips_blocks_text_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_text_image_locales_parent_id_idx" ON "payload"."trips_blocks_text_image_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_heading_order_idx" ON "payload"."trips_blocks_heading" USING btree ("_order");
  CREATE INDEX "trips_blocks_heading_parent_id_idx" ON "payload"."trips_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_heading_path_idx" ON "payload"."trips_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_heading_locales_locale_parent_id_unique" ON "payload"."trips_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_heading_locales_parent_id_idx" ON "payload"."trips_blocks_heading_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_list_items_order_idx" ON "payload"."trips_blocks_list_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_list_items_parent_id_idx" ON "payload"."trips_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_list_items_locales_locale_parent_id_unique" ON "payload"."trips_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_list_items_locales_parent_id_idx" ON "payload"."trips_blocks_list_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_list_order_idx" ON "payload"."trips_blocks_list" USING btree ("_order");
  CREATE INDEX "trips_blocks_list_parent_id_idx" ON "payload"."trips_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_list_path_idx" ON "payload"."trips_blocks_list" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_list_locales_locale_parent_id_unique" ON "payload"."trips_blocks_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_list_locales_parent_id_idx" ON "payload"."trips_blocks_list_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_checklist_items_order_idx" ON "payload"."trips_blocks_checklist_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_checklist_items_parent_id_idx" ON "payload"."trips_blocks_checklist_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_checklist_items_locales_locale_parent_id_unique" ON "payload"."trips_blocks_checklist_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_checklist_items_locales_parent_id_idx" ON "payload"."trips_blocks_checklist_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_checklist_order_idx" ON "payload"."trips_blocks_checklist" USING btree ("_order");
  CREATE INDEX "trips_blocks_checklist_parent_id_idx" ON "payload"."trips_blocks_checklist" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_checklist_path_idx" ON "payload"."trips_blocks_checklist" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_checklist_locales_locale_parent_id_unique" ON "payload"."trips_blocks_checklist_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_checklist_locales_parent_id_idx" ON "payload"."trips_blocks_checklist_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_prices_rows_order_idx" ON "payload"."trips_blocks_prices_rows" USING btree ("_order");
  CREATE INDEX "trips_blocks_prices_rows_parent_id_idx" ON "payload"."trips_blocks_prices_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_prices_rows_locales_locale_parent_id_unique" ON "payload"."trips_blocks_prices_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_prices_rows_locales_parent_id_idx" ON "payload"."trips_blocks_prices_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_prices_order_idx" ON "payload"."trips_blocks_prices" USING btree ("_order");
  CREATE INDEX "trips_blocks_prices_parent_id_idx" ON "payload"."trips_blocks_prices" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_prices_path_idx" ON "payload"."trips_blocks_prices" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_prices_locales_locale_parent_id_unique" ON "payload"."trips_blocks_prices_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_prices_locales_parent_id_idx" ON "payload"."trips_blocks_prices_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_program_items_order_idx" ON "payload"."trips_blocks_program_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_program_items_parent_id_idx" ON "payload"."trips_blocks_program_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_program_items_locales_locale_parent_id_unique" ON "payload"."trips_blocks_program_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_program_items_locales_parent_id_idx" ON "payload"."trips_blocks_program_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_program_order_idx" ON "payload"."trips_blocks_program" USING btree ("_order");
  CREATE INDEX "trips_blocks_program_parent_id_idx" ON "payload"."trips_blocks_program" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_program_path_idx" ON "payload"."trips_blocks_program" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_program_locales_locale_parent_id_unique" ON "payload"."trips_blocks_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_program_locales_parent_id_idx" ON "payload"."trips_blocks_program_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_days_days_order_idx" ON "payload"."trips_blocks_days_days" USING btree ("order");
  CREATE INDEX "trips_blocks_days_days_parent_idx" ON "payload"."trips_blocks_days_days" USING btree ("parent_id");
  CREATE INDEX "trips_blocks_days_order_idx" ON "payload"."trips_blocks_days" USING btree ("_order");
  CREATE INDEX "trips_blocks_days_parent_id_idx" ON "payload"."trips_blocks_days" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_days_path_idx" ON "payload"."trips_blocks_days" USING btree ("_path");
  CREATE INDEX "trips_blocks_toggle_items_order_idx" ON "payload"."trips_blocks_toggle_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_toggle_items_parent_id_idx" ON "payload"."trips_blocks_toggle_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_toggle_items_locales_locale_parent_id_unique" ON "payload"."trips_blocks_toggle_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_toggle_items_locales_parent_id_idx" ON "payload"."trips_blocks_toggle_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_toggle_order_idx" ON "payload"."trips_blocks_toggle" USING btree ("_order");
  CREATE INDEX "trips_blocks_toggle_parent_id_idx" ON "payload"."trips_blocks_toggle" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_toggle_path_idx" ON "payload"."trips_blocks_toggle" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_toggle_locales_locale_parent_id_unique" ON "payload"."trips_blocks_toggle_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_toggle_locales_parent_id_idx" ON "payload"."trips_blocks_toggle_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_faq_items_order_idx" ON "payload"."trips_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_faq_items_parent_id_idx" ON "payload"."trips_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_faq_items_locales_locale_parent_id_unique" ON "payload"."trips_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_faq_items_locales_parent_id_idx" ON "payload"."trips_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_faq_order_idx" ON "payload"."trips_blocks_faq" USING btree ("_order");
  CREATE INDEX "trips_blocks_faq_parent_id_idx" ON "payload"."trips_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_faq_path_idx" ON "payload"."trips_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_faq_locales_locale_parent_id_unique" ON "payload"."trips_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_faq_locales_parent_id_idx" ON "payload"."trips_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_why_items_order_idx" ON "payload"."trips_blocks_why_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_why_items_parent_id_idx" ON "payload"."trips_blocks_why_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_why_items_locales_locale_parent_id_unique" ON "payload"."trips_blocks_why_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_why_items_locales_parent_id_idx" ON "payload"."trips_blocks_why_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_why_order_idx" ON "payload"."trips_blocks_why" USING btree ("_order");
  CREATE INDEX "trips_blocks_why_parent_id_idx" ON "payload"."trips_blocks_why" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_why_path_idx" ON "payload"."trips_blocks_why" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_why_locales_locale_parent_id_unique" ON "payload"."trips_blocks_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_why_locales_parent_id_idx" ON "payload"."trips_blocks_why_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_text_order_idx" ON "payload"."trips_blocks_text" USING btree ("_order");
  CREATE INDEX "trips_blocks_text_parent_id_idx" ON "payload"."trips_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_text_path_idx" ON "payload"."trips_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "trips_blocks_text_locales_locale_parent_id_unique" ON "payload"."trips_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_text_locales_parent_id_idx" ON "payload"."trips_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_buttons_items_order_idx" ON "payload"."trips_blocks_buttons_items" USING btree ("_order");
  CREATE INDEX "trips_blocks_buttons_items_parent_id_idx" ON "payload"."trips_blocks_buttons_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trips_blocks_buttons_items_locales_locale_parent_id_unique" ON "payload"."trips_blocks_buttons_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_buttons_items_locales_parent_id_idx" ON "payload"."trips_blocks_buttons_items_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_buttons_order_idx" ON "payload"."trips_blocks_buttons" USING btree ("_order");
  CREATE INDEX "trips_blocks_buttons_parent_id_idx" ON "payload"."trips_blocks_buttons" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_buttons_path_idx" ON "payload"."trips_blocks_buttons" USING btree ("_path");
  CREATE INDEX "trips_blocks_widget_order_idx" ON "payload"."trips_blocks_widget" USING btree ("_order");
  CREATE INDEX "trips_blocks_widget_parent_id_idx" ON "payload"."trips_blocks_widget" USING btree ("_parent_id");
  CREATE INDEX "trips_blocks_widget_path_idx" ON "payload"."trips_blocks_widget" USING btree ("_path");
  CREATE INDEX "trips_image_summer_idx" ON "payload"."trips" USING btree ("image_summer_id");
  CREATE INDEX "trips_image_winter_idx" ON "payload"."trips" USING btree ("image_winter_id");
  CREATE INDEX "trips_hero_image_idx" ON "payload"."trips" USING btree ("hero_image_id");
  CREATE UNIQUE INDEX "trips_key_idx" ON "payload"."trips" USING btree ("key");
  CREATE INDEX "trips_updated_at_idx" ON "payload"."trips" USING btree ("updated_at");
  CREATE INDEX "trips_created_at_idx" ON "payload"."trips" USING btree ("created_at");
  CREATE INDEX "trips__status_idx" ON "payload"."trips" USING btree ("_status");
  CREATE INDEX "trips_slug_idx" ON "payload"."trips_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "trips_locales_locale_parent_id_unique" ON "payload"."trips_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_locales_parent_id_idx" ON "payload"."trips_locales" USING btree ("_parent_id");
  CREATE INDEX "trips_rels_order_idx" ON "payload"."trips_rels" USING btree ("order");
  CREATE INDEX "trips_rels_parent_idx" ON "payload"."trips_rels" USING btree ("parent_id");
  CREATE INDEX "trips_rels_path_idx" ON "payload"."trips_rels" USING btree ("path");
  CREATE INDEX "trips_rels_media_id_idx" ON "payload"."trips_rels" USING btree ("media_id");
  CREATE INDEX "_trips_v_blocks_text_image_items_order_idx" ON "payload"."_trips_v_blocks_text_image_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_text_image_items_parent_id_idx" ON "payload"."_trips_v_blocks_text_image_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_text_image_items_locales_locale_parent_id_un" ON "payload"."_trips_v_blocks_text_image_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_text_image_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_text_image_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_text_image_buttons_order_idx" ON "payload"."_trips_v_blocks_text_image_buttons" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_text_image_buttons_parent_id_idx" ON "payload"."_trips_v_blocks_text_image_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_text_image_buttons_locales_locale_parent_id_" ON "payload"."_trips_v_blocks_text_image_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_text_image_buttons_locales_parent_id_idx" ON "payload"."_trips_v_blocks_text_image_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_text_image_order_idx" ON "payload"."_trips_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_text_image_parent_id_idx" ON "payload"."_trips_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_text_image_path_idx" ON "payload"."_trips_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_trips_v_blocks_text_image_image_idx" ON "payload"."_trips_v_blocks_text_image" USING btree ("image_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_text_image_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_text_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_text_image_locales_parent_id_idx" ON "payload"."_trips_v_blocks_text_image_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_heading_order_idx" ON "payload"."_trips_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_heading_parent_id_idx" ON "payload"."_trips_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_heading_path_idx" ON "payload"."_trips_v_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_heading_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_heading_locales_parent_id_idx" ON "payload"."_trips_v_blocks_heading_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_list_items_order_idx" ON "payload"."_trips_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_list_items_parent_id_idx" ON "payload"."_trips_v_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_list_items_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_list_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_list_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_list_order_idx" ON "payload"."_trips_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_list_parent_id_idx" ON "payload"."_trips_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_list_path_idx" ON "payload"."_trips_v_blocks_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_list_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_list_locales_parent_id_idx" ON "payload"."_trips_v_blocks_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_checklist_items_order_idx" ON "payload"."_trips_v_blocks_checklist_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_checklist_items_parent_id_idx" ON "payload"."_trips_v_blocks_checklist_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_checklist_items_locales_locale_parent_id_uni" ON "payload"."_trips_v_blocks_checklist_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_checklist_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_checklist_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_checklist_order_idx" ON "payload"."_trips_v_blocks_checklist" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_checklist_parent_id_idx" ON "payload"."_trips_v_blocks_checklist" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_checklist_path_idx" ON "payload"."_trips_v_blocks_checklist" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_checklist_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_checklist_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_checklist_locales_parent_id_idx" ON "payload"."_trips_v_blocks_checklist_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_prices_rows_order_idx" ON "payload"."_trips_v_blocks_prices_rows" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_prices_rows_parent_id_idx" ON "payload"."_trips_v_blocks_prices_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_prices_rows_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_prices_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_prices_rows_locales_parent_id_idx" ON "payload"."_trips_v_blocks_prices_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_prices_order_idx" ON "payload"."_trips_v_blocks_prices" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_prices_parent_id_idx" ON "payload"."_trips_v_blocks_prices" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_prices_path_idx" ON "payload"."_trips_v_blocks_prices" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_prices_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_prices_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_prices_locales_parent_id_idx" ON "payload"."_trips_v_blocks_prices_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_program_items_order_idx" ON "payload"."_trips_v_blocks_program_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_program_items_parent_id_idx" ON "payload"."_trips_v_blocks_program_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_program_items_locales_locale_parent_id_uniqu" ON "payload"."_trips_v_blocks_program_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_program_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_program_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_program_order_idx" ON "payload"."_trips_v_blocks_program" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_program_parent_id_idx" ON "payload"."_trips_v_blocks_program" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_program_path_idx" ON "payload"."_trips_v_blocks_program" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_program_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_program_locales_parent_id_idx" ON "payload"."_trips_v_blocks_program_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_days_days_order_idx" ON "payload"."_trips_v_blocks_days_days" USING btree ("order");
  CREATE INDEX "_trips_v_blocks_days_days_parent_idx" ON "payload"."_trips_v_blocks_days_days" USING btree ("parent_id");
  CREATE INDEX "_trips_v_blocks_days_order_idx" ON "payload"."_trips_v_blocks_days" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_days_parent_id_idx" ON "payload"."_trips_v_blocks_days" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_days_path_idx" ON "payload"."_trips_v_blocks_days" USING btree ("_path");
  CREATE INDEX "_trips_v_blocks_toggle_items_order_idx" ON "payload"."_trips_v_blocks_toggle_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_toggle_items_parent_id_idx" ON "payload"."_trips_v_blocks_toggle_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_toggle_items_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_toggle_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_toggle_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_toggle_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_toggle_order_idx" ON "payload"."_trips_v_blocks_toggle" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_toggle_parent_id_idx" ON "payload"."_trips_v_blocks_toggle" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_toggle_path_idx" ON "payload"."_trips_v_blocks_toggle" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_toggle_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_toggle_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_toggle_locales_parent_id_idx" ON "payload"."_trips_v_blocks_toggle_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_faq_items_order_idx" ON "payload"."_trips_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_faq_items_parent_id_idx" ON "payload"."_trips_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_faq_items_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_faq_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_faq_order_idx" ON "payload"."_trips_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_faq_parent_id_idx" ON "payload"."_trips_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_faq_path_idx" ON "payload"."_trips_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_faq_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_faq_locales_parent_id_idx" ON "payload"."_trips_v_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_why_items_order_idx" ON "payload"."_trips_v_blocks_why_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_why_items_parent_id_idx" ON "payload"."_trips_v_blocks_why_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_why_items_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_why_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_why_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_why_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_why_order_idx" ON "payload"."_trips_v_blocks_why" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_why_parent_id_idx" ON "payload"."_trips_v_blocks_why" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_why_path_idx" ON "payload"."_trips_v_blocks_why" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_why_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_why_locales_parent_id_idx" ON "payload"."_trips_v_blocks_why_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_text_order_idx" ON "payload"."_trips_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_text_parent_id_idx" ON "payload"."_trips_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_text_path_idx" ON "payload"."_trips_v_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_trips_v_blocks_text_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_text_locales_parent_id_idx" ON "payload"."_trips_v_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_buttons_items_order_idx" ON "payload"."_trips_v_blocks_buttons_items" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_buttons_items_parent_id_idx" ON "payload"."_trips_v_blocks_buttons_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_buttons_items_locales_locale_parent_id_uniqu" ON "payload"."_trips_v_blocks_buttons_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_buttons_items_locales_parent_id_idx" ON "payload"."_trips_v_blocks_buttons_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_buttons_order_idx" ON "payload"."_trips_v_blocks_buttons" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_buttons_parent_id_idx" ON "payload"."_trips_v_blocks_buttons" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_buttons_path_idx" ON "payload"."_trips_v_blocks_buttons" USING btree ("_path");
  CREATE INDEX "_trips_v_blocks_widget_order_idx" ON "payload"."_trips_v_blocks_widget" USING btree ("_order");
  CREATE INDEX "_trips_v_blocks_widget_parent_id_idx" ON "payload"."_trips_v_blocks_widget" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_blocks_widget_path_idx" ON "payload"."_trips_v_blocks_widget" USING btree ("_path");
  CREATE INDEX "_trips_v_parent_idx" ON "payload"."_trips_v" USING btree ("parent_id");
  CREATE INDEX "_trips_v_version_version_image_summer_idx" ON "payload"."_trips_v" USING btree ("version_image_summer_id");
  CREATE INDEX "_trips_v_version_version_image_winter_idx" ON "payload"."_trips_v" USING btree ("version_image_winter_id");
  CREATE INDEX "_trips_v_version_version_hero_image_idx" ON "payload"."_trips_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_trips_v_version_version_key_idx" ON "payload"."_trips_v" USING btree ("version_key");
  CREATE INDEX "_trips_v_version_version_updated_at_idx" ON "payload"."_trips_v" USING btree ("version_updated_at");
  CREATE INDEX "_trips_v_version_version_created_at_idx" ON "payload"."_trips_v" USING btree ("version_created_at");
  CREATE INDEX "_trips_v_version_version__status_idx" ON "payload"."_trips_v" USING btree ("version__status");
  CREATE INDEX "_trips_v_created_at_idx" ON "payload"."_trips_v" USING btree ("created_at");
  CREATE INDEX "_trips_v_updated_at_idx" ON "payload"."_trips_v" USING btree ("updated_at");
  CREATE INDEX "_trips_v_snapshot_idx" ON "payload"."_trips_v" USING btree ("snapshot");
  CREATE INDEX "_trips_v_published_locale_idx" ON "payload"."_trips_v" USING btree ("published_locale");
  CREATE INDEX "_trips_v_latest_idx" ON "payload"."_trips_v" USING btree ("latest");
  CREATE INDEX "_trips_v_version_version_slug_idx" ON "payload"."_trips_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_trips_v_locales_locale_parent_id_unique" ON "payload"."_trips_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_locales_parent_id_idx" ON "payload"."_trips_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_trips_v_rels_order_idx" ON "payload"."_trips_v_rels" USING btree ("order");
  CREATE INDEX "_trips_v_rels_parent_idx" ON "payload"."_trips_v_rels" USING btree ("parent_id");
  CREATE INDEX "_trips_v_rels_path_idx" ON "payload"."_trips_v_rels" USING btree ("path");
  CREATE INDEX "_trips_v_rels_media_id_idx" ON "payload"."_trips_v_rels" USING btree ("media_id");
  CREATE INDEX "posts_cover_image_idx" ON "payload"."posts" USING btree ("cover_image_id");
  CREATE INDEX "posts_legacy_id_idx" ON "payload"."posts" USING btree ("legacy_id");
  CREATE INDEX "posts_updated_at_idx" ON "payload"."posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "payload"."posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "payload"."posts" USING btree ("_status");
  CREATE INDEX "posts_slug_idx" ON "payload"."posts_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "payload"."posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "payload"."posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "payload"."_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_cover_image_idx" ON "payload"."_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_posts_v_version_version_legacy_id_idx" ON "payload"."_posts_v" USING btree ("version_legacy_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "payload"."_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "payload"."_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "payload"."_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "payload"."_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "payload"."_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "payload"."_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "payload"."_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "payload"."_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "payload"."_posts_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "payload"."_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "payload"."_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "media_source_path_idx" ON "payload"."media" USING btree ("source_path");
  CREATE INDEX "media_updated_at_idx" ON "payload"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "payload"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "payload"."media" USING btree ("filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "payload"."media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "payload"."media_locales" USING btree ("_parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "payload"."users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "payload"."users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "payload"."users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "payload"."users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "payload"."users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload"."payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload"."payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload"."payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload"."payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload"."payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload"."payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload"."payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_trips_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("trips_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload"."payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload"."payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload"."payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload"."payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload"."payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload"."payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload"."payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload"."payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload"."payload_migrations" USING btree ("created_at");
  CREATE INDEX "homepage_slides_order_idx" ON "payload"."homepage_slides" USING btree ("_order");
  CREATE INDEX "homepage_slides_parent_id_idx" ON "payload"."homepage_slides" USING btree ("_parent_id");
  CREATE INDEX "homepage_slides_image_idx" ON "payload"."homepage_slides" USING btree ("image_id");
  CREATE INDEX "homepage_slides_trip_idx" ON "payload"."homepage_slides" USING btree ("trip_id");
  CREATE UNIQUE INDEX "homepage_slides_locales_locale_parent_id_unique" ON "payload"."homepage_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_slides_locales_parent_id_idx" ON "payload"."homepage_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_why_cards_order_idx" ON "payload"."homepage_why_cards" USING btree ("_order");
  CREATE INDEX "homepage_why_cards_parent_id_idx" ON "payload"."homepage_why_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_why_cards_locales_locale_parent_id_unique" ON "payload"."homepage_why_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_why_cards_locales_parent_id_idx" ON "payload"."homepage_why_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_services_cards_order_idx" ON "payload"."homepage_services_cards" USING btree ("_order");
  CREATE INDEX "homepage_services_cards_parent_id_idx" ON "payload"."homepage_services_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_services_cards_locales_locale_parent_id_unique" ON "payload"."homepage_services_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_services_cards_locales_parent_id_idx" ON "payload"."homepage_services_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_reviews_items_order_idx" ON "payload"."homepage_reviews_items" USING btree ("_order");
  CREATE INDEX "homepage_reviews_items_parent_id_idx" ON "payload"."homepage_reviews_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_reviews_items_locales_locale_parent_id_unique" ON "payload"."homepage_reviews_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_reviews_items_locales_parent_id_idx" ON "payload"."homepage_reviews_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_about_about_image1_idx" ON "payload"."homepage" USING btree ("about_image1_id");
  CREATE INDEX "homepage_about_about_image2_idx" ON "payload"."homepage" USING btree ("about_image2_id");
  CREATE UNIQUE INDEX "homepage_locales_locale_parent_id_unique" ON "payload"."homepage_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_locales_parent_id_idx" ON "payload"."homepage_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_slides_order_idx" ON "payload"."_homepage_v_version_slides" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_slides_parent_id_idx" ON "payload"."_homepage_v_version_slides" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_slides_image_idx" ON "payload"."_homepage_v_version_slides" USING btree ("image_id");
  CREATE INDEX "_homepage_v_version_slides_trip_idx" ON "payload"."_homepage_v_version_slides" USING btree ("trip_id");
  CREATE UNIQUE INDEX "_homepage_v_version_slides_locales_locale_parent_id_unique" ON "payload"."_homepage_v_version_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_slides_locales_parent_id_idx" ON "payload"."_homepage_v_version_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_why_cards_order_idx" ON "payload"."_homepage_v_version_why_cards" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_why_cards_parent_id_idx" ON "payload"."_homepage_v_version_why_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_version_why_cards_locales_locale_parent_id_uniqu" ON "payload"."_homepage_v_version_why_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_why_cards_locales_parent_id_idx" ON "payload"."_homepage_v_version_why_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_services_cards_order_idx" ON "payload"."_homepage_v_version_services_cards" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_services_cards_parent_id_idx" ON "payload"."_homepage_v_version_services_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_version_services_cards_locales_locale_parent_id_" ON "payload"."_homepage_v_version_services_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_services_cards_locales_parent_id_idx" ON "payload"."_homepage_v_version_services_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_reviews_items_order_idx" ON "payload"."_homepage_v_version_reviews_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_reviews_items_parent_id_idx" ON "payload"."_homepage_v_version_reviews_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_version_reviews_items_locales_locale_parent_id_u" ON "payload"."_homepage_v_version_reviews_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_reviews_items_locales_parent_id_idx" ON "payload"."_homepage_v_version_reviews_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_about_version_about_image1_idx" ON "payload"."_homepage_v" USING btree ("version_about_image1_id");
  CREATE INDEX "_homepage_v_version_about_version_about_image2_idx" ON "payload"."_homepage_v" USING btree ("version_about_image2_id");
  CREATE INDEX "_homepage_v_created_at_idx" ON "payload"."_homepage_v" USING btree ("created_at");
  CREATE INDEX "_homepage_v_updated_at_idx" ON "payload"."_homepage_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_homepage_v_locales_locale_parent_id_unique" ON "payload"."_homepage_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_locales_parent_id_idx" ON "payload"."_homepage_v_locales" USING btree ("_parent_id");
  CREATE INDEX "season_rels_order_idx" ON "payload"."season_rels" USING btree ("order");
  CREATE INDEX "season_rels_parent_idx" ON "payload"."season_rels" USING btree ("parent_id");
  CREATE INDEX "season_rels_path_idx" ON "payload"."season_rels" USING btree ("path");
  CREATE INDEX "season_rels_trips_id_idx" ON "payload"."season_rels" USING btree ("trips_id");
  CREATE INDEX "company_hours_order_idx" ON "payload"."company_hours" USING btree ("_order");
  CREATE INDEX "company_hours_parent_id_idx" ON "payload"."company_hours" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "company_hours_locales_locale_parent_id_unique" ON "payload"."company_hours_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "company_hours_locales_parent_id_idx" ON "payload"."company_hours_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."trips_blocks_text_image_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_text_image_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_text_image_buttons" CASCADE;
  DROP TABLE "payload"."trips_blocks_text_image_buttons_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_text_image" CASCADE;
  DROP TABLE "payload"."trips_blocks_text_image_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_heading" CASCADE;
  DROP TABLE "payload"."trips_blocks_heading_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_list_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_list_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_list" CASCADE;
  DROP TABLE "payload"."trips_blocks_list_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_checklist_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_checklist_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_checklist" CASCADE;
  DROP TABLE "payload"."trips_blocks_checklist_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_prices_rows" CASCADE;
  DROP TABLE "payload"."trips_blocks_prices_rows_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_prices" CASCADE;
  DROP TABLE "payload"."trips_blocks_prices_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_program_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_program_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_program" CASCADE;
  DROP TABLE "payload"."trips_blocks_program_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_days_days" CASCADE;
  DROP TABLE "payload"."trips_blocks_days" CASCADE;
  DROP TABLE "payload"."trips_blocks_toggle_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_toggle_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_toggle" CASCADE;
  DROP TABLE "payload"."trips_blocks_toggle_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_faq_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_faq_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_faq" CASCADE;
  DROP TABLE "payload"."trips_blocks_faq_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_why_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_why_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_why" CASCADE;
  DROP TABLE "payload"."trips_blocks_why_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_text" CASCADE;
  DROP TABLE "payload"."trips_blocks_text_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_buttons_items" CASCADE;
  DROP TABLE "payload"."trips_blocks_buttons_items_locales" CASCADE;
  DROP TABLE "payload"."trips_blocks_buttons" CASCADE;
  DROP TABLE "payload"."trips_blocks_widget" CASCADE;
  DROP TABLE "payload"."trips" CASCADE;
  DROP TABLE "payload"."trips_locales" CASCADE;
  DROP TABLE "payload"."trips_rels" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text_image_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text_image_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text_image_buttons" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text_image_buttons_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text_image" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text_image_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_heading" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_heading_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_list_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_list_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_list" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_list_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_checklist_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_checklist_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_checklist" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_checklist_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_prices_rows" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_prices_rows_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_prices" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_prices_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_program_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_program_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_program" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_program_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_days_days" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_days" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_toggle_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_toggle_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_toggle" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_toggle_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_faq_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_faq" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_faq_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_why_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_why_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_why" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_why_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_text_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_buttons_items" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_buttons_items_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_buttons" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_widget" CASCADE;
  DROP TABLE "payload"."_trips_v" CASCADE;
  DROP TABLE "payload"."_trips_v_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_rels" CASCADE;
  DROP TABLE "payload"."posts" CASCADE;
  DROP TABLE "payload"."posts_locales" CASCADE;
  DROP TABLE "payload"."_posts_v" CASCADE;
  DROP TABLE "payload"."_posts_v_locales" CASCADE;
  DROP TABLE "payload"."media" CASCADE;
  DROP TABLE "payload"."media_locales" CASCADE;
  DROP TABLE "payload"."users_sessions" CASCADE;
  DROP TABLE "payload"."users" CASCADE;
  DROP TABLE "payload"."payload_kv" CASCADE;
  DROP TABLE "payload"."payload_locked_documents" CASCADE;
  DROP TABLE "payload"."payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload"."payload_preferences" CASCADE;
  DROP TABLE "payload"."payload_preferences_rels" CASCADE;
  DROP TABLE "payload"."payload_migrations" CASCADE;
  DROP TABLE "payload"."homepage_slides" CASCADE;
  DROP TABLE "payload"."homepage_slides_locales" CASCADE;
  DROP TABLE "payload"."homepage_why_cards" CASCADE;
  DROP TABLE "payload"."homepage_why_cards_locales" CASCADE;
  DROP TABLE "payload"."homepage_services_cards" CASCADE;
  DROP TABLE "payload"."homepage_services_cards_locales" CASCADE;
  DROP TABLE "payload"."homepage_reviews_items" CASCADE;
  DROP TABLE "payload"."homepage_reviews_items_locales" CASCADE;
  DROP TABLE "payload"."homepage" CASCADE;
  DROP TABLE "payload"."homepage_locales" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_slides" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_slides_locales" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_why_cards" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_why_cards_locales" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_services_cards" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_services_cards_locales" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_reviews_items" CASCADE;
  DROP TABLE "payload"."_homepage_v_version_reviews_items_locales" CASCADE;
  DROP TABLE "payload"."_homepage_v" CASCADE;
  DROP TABLE "payload"."_homepage_v_locales" CASCADE;
  DROP TABLE "payload"."season" CASCADE;
  DROP TABLE "payload"."season_rels" CASCADE;
  DROP TABLE "payload"."company_hours" CASCADE;
  DROP TABLE "payload"."company_hours_locales" CASCADE;
  DROP TABLE "payload"."company" CASCADE;
  DROP TYPE "payload"."_locales";
  DROP TYPE "payload"."enum_trips_blocks_text_image_items_icon";
  DROP TYPE "payload"."enum_trips_blocks_text_image_image_position";
  DROP TYPE "payload"."enum_trips_blocks_days_days";
  DROP TYPE "payload"."enum_trips_blocks_widget_type";
  DROP TYPE "payload"."enum_trips_page_type";
  DROP TYPE "payload"."enum_trips_kind";
  DROP TYPE "payload"."enum_trips_category";
  DROP TYPE "payload"."enum_trips_status";
  DROP TYPE "payload"."enum__trips_v_blocks_text_image_items_icon";
  DROP TYPE "payload"."enum__trips_v_blocks_text_image_image_position";
  DROP TYPE "payload"."enum__trips_v_blocks_days_days";
  DROP TYPE "payload"."enum__trips_v_blocks_widget_type";
  DROP TYPE "payload"."enum__trips_v_version_page_type";
  DROP TYPE "payload"."enum__trips_v_version_kind";
  DROP TYPE "payload"."enum__trips_v_version_category";
  DROP TYPE "payload"."enum__trips_v_version_status";
  DROP TYPE "payload"."enum__trips_v_published_locale";
  DROP TYPE "payload"."enum_posts_status";
  DROP TYPE "payload"."enum__posts_v_version_status";
  DROP TYPE "payload"."enum__posts_v_published_locale";
  DROP TYPE "payload"."enum_users_role";
  DROP TYPE "payload"."enum_homepage_slides_link_type";
  DROP TYPE "payload"."enum_homepage_slides_season";
  DROP TYPE "payload"."enum_homepage_services_cards_icon";
  DROP TYPE "payload"."enum__homepage_v_version_slides_link_type";
  DROP TYPE "payload"."enum__homepage_v_version_slides_season";
  DROP TYPE "payload"."enum__homepage_v_version_services_cards_icon";`)
}

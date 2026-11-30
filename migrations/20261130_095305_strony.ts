import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_pages_blocks_text_image_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum_pages_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "payload"."enum_pages_blocks_days_days" AS ENUM('Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd');
  CREATE TYPE "payload"."enum_pages_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  CREATE TYPE "payload"."enum_pages_blocks_cards_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum_pages_blocks_cards_items_color" AS ENUM('blue', 'green', 'purple', 'yellow', 'red');
  CREATE TYPE "payload"."enum_pages_blocks_features_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum_pages_blocks_features_items_color" AS ENUM('blue', 'green', 'purple', 'yellow', 'red');
  CREATE TYPE "payload"."enum_pages_blocks_icon_points_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum_pages_blocks_icon_points_items_color" AS ENUM('blue', 'green', 'purple', 'yellow', 'red');
  CREATE TYPE "payload"."enum_pages_blocks_icon_points_style" AS ENUM('cards', 'plain');
  CREATE TYPE "payload"."enum_pages_hero_style" AS ENUM('narrow', 'wide', 'none');
  CREATE TYPE "payload"."enum_pages_key" AS ENUM('transport', 'morskieOkoTransport', 'stops', 'kasprowy');
  CREATE TYPE "payload"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__pages_v_blocks_text_image_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum__pages_v_blocks_text_image_image_position" AS ENUM('right', 'left');
  CREATE TYPE "payload"."enum__pages_v_blocks_days_days" AS ENUM('Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd');
  CREATE TYPE "payload"."enum__pages_v_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  CREATE TYPE "payload"."enum__pages_v_blocks_cards_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum__pages_v_blocks_cards_items_color" AS ENUM('blue', 'green', 'purple', 'yellow', 'red');
  CREATE TYPE "payload"."enum__pages_v_blocks_features_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum__pages_v_blocks_features_items_color" AS ENUM('blue', 'green', 'purple', 'yellow', 'red');
  CREATE TYPE "payload"."enum__pages_v_blocks_icon_points_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee', 'bus', 'shield', 'clock', 'tag', 'plane', 'globe', 'clipboard', 'bedDouble', 'file', 'users', 'wrench', 'phone');
  CREATE TYPE "payload"."enum__pages_v_blocks_icon_points_items_color" AS ENUM('blue', 'green', 'purple', 'yellow', 'red');
  CREATE TYPE "payload"."enum__pages_v_blocks_icon_points_style" AS ENUM('cards', 'plain');
  CREATE TYPE "payload"."enum__pages_v_version_hero_style" AS ENUM('narrow', 'wide', 'none');
  CREATE TYPE "payload"."enum__pages_v_version_key" AS ENUM('transport', 'morskieOkoTransport', 'stops', 'kasprowy');
  CREATE TYPE "payload"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__pages_v_published_locale" AS ENUM('pl', 'en', 'de', 'ar', 'hu', 'es');
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'bus';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'shield';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'clock';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'tag';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'plane';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'globe';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'clipboard';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'bedDouble';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'file';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'users';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'wrench';
  ALTER TYPE "payload"."enum_trips_blocks_text_image_items_icon" ADD VALUE 'phone';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'bus';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'shield';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'clock';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'tag';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'plane';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'globe';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'clipboard';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'bedDouble';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'file';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'users';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'wrench';
  ALTER TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" ADD VALUE 'phone';
  CREATE TABLE "payload"."trips_blocks_days_locales" (
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."_trips_v_blocks_days_locales" (
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_text_image_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum_pages_blocks_text_image_items_icon" DEFAULT 'check'
  );
  
  CREATE TABLE "payload"."pages_blocks_text_image_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_text_image_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_text_image_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" "payload"."enum_pages_blocks_text_image_image_position" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_text_image_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"list_heading" varchar,
  	"image_caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_heading_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_list_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_list_locales" (
  	"title" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_checklist_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_checklist_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_checklist_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_prices_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_prices_rows_locales" (
  	"label" varchar,
  	"price" varchar,
  	"price2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_prices_locales" (
  	"col1" varchar DEFAULT 'Bilet',
  	"col2" varchar DEFAULT 'Cena',
  	"col3" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_program_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_program_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_program_locales" (
  	"title" varchar DEFAULT 'Program wycieczki',
  	"info" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_days_days" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "payload"."enum_pages_blocks_days_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_call_info" boolean,
  	"details" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_days_locales" (
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_toggle_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_toggle_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_toggle" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_toggle_locales" (
  	"label" varchar DEFAULT 'Warunki uczestnictwa',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Najczęściej zadawane pytania (FAQ)',
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_why_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_why_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_why_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_text_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_buttons_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_buttons_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "payload"."enum_pages_blocks_widget_type",
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum_pages_blocks_cards_items_icon" DEFAULT 'check',
  	"color" "payload"."enum_pages_blocks_cards_items_color" DEFAULT 'blue'
  );
  
  CREATE TABLE "payload"."pages_blocks_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_cards_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum_pages_blocks_features_items_icon" DEFAULT 'check',
  	"color" "payload"."enum_pages_blocks_features_items_color" DEFAULT 'blue'
  );
  
  CREATE TABLE "payload"."pages_blocks_features_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_features_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_icon_points_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum_pages_blocks_icon_points_items_icon" DEFAULT 'check',
  	"color" "payload"."enum_pages_blocks_icon_points_items_color" DEFAULT 'blue'
  );
  
  CREATE TABLE "payload"."pages_blocks_icon_points_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_icon_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "payload"."enum_pages_blocks_icon_points_style" DEFAULT 'cards',
  	"button_link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_icon_points_locales" (
  	"heading" jsonb,
  	"text" jsonb,
  	"note" jsonb,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_tabs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_tabs_items_locales" (
  	"label" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"open" numeric DEFAULT 1,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_photo_banner_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_photo_banner_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_photo_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_id" integer,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_photo_banner_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"list_heading" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_style" "payload"."enum_pages_hero_style" DEFAULT 'narrow',
  	"hero_image_id" integer,
  	"hero_trip_id" integer,
  	"show_cta" boolean DEFAULT true,
  	"title" varchar,
  	"key" "payload"."enum_pages_key",
  	"auto_translate" boolean DEFAULT true,
  	"retranslate_all" boolean,
  	"translation_status" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."pages_locales" (
  	"heading" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text_image_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum__pages_v_blocks_text_image_items_icon" DEFAULT 'check',
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text_image_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text_image_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text_image_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" "payload"."enum__pages_v_blocks_text_image_image_position" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text_image_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"list_heading" varchar,
  	"image_caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_heading_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_list_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_list_locales" (
  	"title" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_checklist_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_checklist_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_checklist_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_prices_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_prices_rows_locales" (
  	"label" varchar,
  	"price" varchar,
  	"price2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_prices_locales" (
  	"col1" varchar DEFAULT 'Bilet',
  	"col2" varchar DEFAULT 'Cena',
  	"col3" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_program_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_program_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_program_locales" (
  	"title" varchar DEFAULT 'Program wycieczki',
  	"info" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_days_days" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "payload"."enum__pages_v_blocks_days_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_call_info" boolean,
  	"details" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_days_locales" (
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_toggle_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_toggle_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_toggle" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_toggle_locales" (
  	"label" varchar DEFAULT 'Warunki uczestnictwa',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_faq_locales" (
  	"heading" varchar DEFAULT 'Najczęściej zadawane pytania (FAQ)',
  	"intro" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_text_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_buttons_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_buttons_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "payload"."enum__pages_v_blocks_widget_type",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum__pages_v_blocks_cards_items_icon" DEFAULT 'check',
  	"color" "payload"."enum__pages_v_blocks_cards_items_color" DEFAULT 'blue',
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_cards_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum__pages_v_blocks_features_items_icon" DEFAULT 'check',
  	"color" "payload"."enum__pages_v_blocks_features_items_color" DEFAULT 'blue',
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_features_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_features_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_icon_points_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "payload"."enum__pages_v_blocks_icon_points_items_icon" DEFAULT 'check',
  	"color" "payload"."enum__pages_v_blocks_icon_points_items_color" DEFAULT 'blue',
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_icon_points_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_icon_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "payload"."enum__pages_v_blocks_icon_points_style" DEFAULT 'cards',
  	"button_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_icon_points_locales" (
  	"heading" jsonb,
  	"text" jsonb,
  	"note" jsonb,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_tabs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_tabs_items_locales" (
  	"label" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"open" numeric DEFAULT 1,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_photo_banner_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_photo_banner_items_locales" (
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_photo_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_id" integer,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_photo_banner_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"list_heading" varchar,
  	"note" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_hero_style" "payload"."enum__pages_v_version_hero_style" DEFAULT 'narrow',
  	"version_hero_image_id" integer,
  	"version_hero_trip_id" integer,
  	"version_show_cta" boolean DEFAULT true,
  	"version_title" varchar,
  	"version_key" "payload"."enum__pages_v_version_key",
  	"version_auto_translate" boolean DEFAULT true,
  	"version_retranslate_all" boolean,
  	"version_translation_status" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "payload"."enum__pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."_pages_v_locales" (
  	"version_heading" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "payload"."trips_blocks_days_locales" ADD CONSTRAINT "trips_blocks_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."trips_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_trips_v_blocks_days_locales" ADD CONSTRAINT "_trips_v_blocks_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_trips_v_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image_items" ADD CONSTRAINT "pages_blocks_text_image_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image_items_locales" ADD CONSTRAINT "pages_blocks_text_image_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_text_image_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image_buttons" ADD CONSTRAINT "pages_blocks_text_image_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image_buttons_locales" ADD CONSTRAINT "pages_blocks_text_image_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_text_image_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_image_locales" ADD CONSTRAINT "pages_blocks_text_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_heading" ADD CONSTRAINT "pages_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_heading_locales" ADD CONSTRAINT "pages_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_list_items" ADD CONSTRAINT "pages_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_list_items_locales" ADD CONSTRAINT "pages_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_list" ADD CONSTRAINT "pages_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_list_locales" ADD CONSTRAINT "pages_blocks_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_checklist_items" ADD CONSTRAINT "pages_blocks_checklist_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_checklist_items_locales" ADD CONSTRAINT "pages_blocks_checklist_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_checklist_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_checklist" ADD CONSTRAINT "pages_blocks_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_checklist_locales" ADD CONSTRAINT "pages_blocks_checklist_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_prices_rows" ADD CONSTRAINT "pages_blocks_prices_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_prices_rows_locales" ADD CONSTRAINT "pages_blocks_prices_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_prices_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_prices" ADD CONSTRAINT "pages_blocks_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_prices_locales" ADD CONSTRAINT "pages_blocks_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_program_items" ADD CONSTRAINT "pages_blocks_program_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_program_items_locales" ADD CONSTRAINT "pages_blocks_program_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_program_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_program" ADD CONSTRAINT "pages_blocks_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_program_locales" ADD CONSTRAINT "pages_blocks_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_days_days" ADD CONSTRAINT "pages_blocks_days_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."pages_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_days" ADD CONSTRAINT "pages_blocks_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_days_locales" ADD CONSTRAINT "pages_blocks_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_toggle_items" ADD CONSTRAINT "pages_blocks_toggle_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_toggle_items_locales" ADD CONSTRAINT "pages_blocks_toggle_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_toggle_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_toggle" ADD CONSTRAINT "pages_blocks_toggle_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_toggle_locales" ADD CONSTRAINT "pages_blocks_toggle_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_faq_items_locales" ADD CONSTRAINT "pages_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_faq_locales" ADD CONSTRAINT "pages_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why_items" ADD CONSTRAINT "pages_blocks_why_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why_items_locales" ADD CONSTRAINT "pages_blocks_why_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_why_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why" ADD CONSTRAINT "pages_blocks_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why_locales" ADD CONSTRAINT "pages_blocks_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text" ADD CONSTRAINT "pages_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_text_locales" ADD CONSTRAINT "pages_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_buttons_items" ADD CONSTRAINT "pages_blocks_buttons_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_buttons_items_locales" ADD CONSTRAINT "pages_blocks_buttons_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_buttons_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_buttons" ADD CONSTRAINT "pages_blocks_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_widget" ADD CONSTRAINT "pages_blocks_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_cards_items" ADD CONSTRAINT "pages_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_cards_items_locales" ADD CONSTRAINT "pages_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_cards" ADD CONSTRAINT "pages_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_cards_locales" ADD CONSTRAINT "pages_blocks_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_features_items" ADD CONSTRAINT "pages_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_features_items_locales" ADD CONSTRAINT "pages_blocks_features_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_features_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_features" ADD CONSTRAINT "pages_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_features_locales" ADD CONSTRAINT "pages_blocks_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_icon_points_items" ADD CONSTRAINT "pages_blocks_icon_points_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_icon_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_icon_points_items_locales" ADD CONSTRAINT "pages_blocks_icon_points_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_icon_points_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_icon_points" ADD CONSTRAINT "pages_blocks_icon_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_icon_points_locales" ADD CONSTRAINT "pages_blocks_icon_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_icon_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_tabs_items" ADD CONSTRAINT "pages_blocks_tabs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_tabs_items_locales" ADD CONSTRAINT "pages_blocks_tabs_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_tabs_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_tabs" ADD CONSTRAINT "pages_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_photo_banner_items" ADD CONSTRAINT "pages_blocks_photo_banner_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_photo_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_photo_banner_items_locales" ADD CONSTRAINT "pages_blocks_photo_banner_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_photo_banner_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_photo_banner" ADD CONSTRAINT "pages_blocks_photo_banner_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_photo_banner" ADD CONSTRAINT "pages_blocks_photo_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_photo_banner" ADD CONSTRAINT "pages_blocks_photo_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_photo_banner_locales" ADD CONSTRAINT "pages_blocks_photo_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_photo_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages" ADD CONSTRAINT "pages_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages" ADD CONSTRAINT "pages_hero_trip_id_trips_id_fk" FOREIGN KEY ("hero_trip_id") REFERENCES "payload"."trips"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_items" ADD CONSTRAINT "_pages_v_blocks_text_image_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_items_locales" ADD CONSTRAINT "_pages_v_blocks_text_image_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_text_image_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_buttons" ADD CONSTRAINT "_pages_v_blocks_text_image_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_text_image_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_text_image_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_locales" ADD CONSTRAINT "_pages_v_blocks_text_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_heading" ADD CONSTRAINT "_pages_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_heading_locales" ADD CONSTRAINT "_pages_v_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_list_items" ADD CONSTRAINT "_pages_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_list_items_locales" ADD CONSTRAINT "_pages_v_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_list" ADD CONSTRAINT "_pages_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_list_locales" ADD CONSTRAINT "_pages_v_blocks_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_checklist_items" ADD CONSTRAINT "_pages_v_blocks_checklist_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_checklist_items_locales" ADD CONSTRAINT "_pages_v_blocks_checklist_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_checklist_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_checklist" ADD CONSTRAINT "_pages_v_blocks_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_checklist_locales" ADD CONSTRAINT "_pages_v_blocks_checklist_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_prices_rows" ADD CONSTRAINT "_pages_v_blocks_prices_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_prices_rows_locales" ADD CONSTRAINT "_pages_v_blocks_prices_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_prices_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_prices" ADD CONSTRAINT "_pages_v_blocks_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_prices_locales" ADD CONSTRAINT "_pages_v_blocks_prices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_prices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_program_items" ADD CONSTRAINT "_pages_v_blocks_program_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_program_items_locales" ADD CONSTRAINT "_pages_v_blocks_program_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_program_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_program" ADD CONSTRAINT "_pages_v_blocks_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_program_locales" ADD CONSTRAINT "_pages_v_blocks_program_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_program"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_days_days" ADD CONSTRAINT "_pages_v_blocks_days_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_pages_v_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_days" ADD CONSTRAINT "_pages_v_blocks_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_days_locales" ADD CONSTRAINT "_pages_v_blocks_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_toggle_items" ADD CONSTRAINT "_pages_v_blocks_toggle_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_toggle_items_locales" ADD CONSTRAINT "_pages_v_blocks_toggle_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_toggle_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_toggle" ADD CONSTRAINT "_pages_v_blocks_toggle_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_toggle_locales" ADD CONSTRAINT "_pages_v_blocks_toggle_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_toggle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_faq_items_locales" ADD CONSTRAINT "_pages_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_faq_locales" ADD CONSTRAINT "_pages_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why_items" ADD CONSTRAINT "_pages_v_blocks_why_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why_items_locales" ADD CONSTRAINT "_pages_v_blocks_why_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_why_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why" ADD CONSTRAINT "_pages_v_blocks_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why_locales" ADD CONSTRAINT "_pages_v_blocks_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text" ADD CONSTRAINT "_pages_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_text_locales" ADD CONSTRAINT "_pages_v_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_buttons_items" ADD CONSTRAINT "_pages_v_blocks_buttons_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_buttons_items_locales" ADD CONSTRAINT "_pages_v_blocks_buttons_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_buttons_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_buttons" ADD CONSTRAINT "_pages_v_blocks_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_widget" ADD CONSTRAINT "_pages_v_blocks_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_cards_items" ADD CONSTRAINT "_pages_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_cards_items_locales" ADD CONSTRAINT "_pages_v_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_cards" ADD CONSTRAINT "_pages_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_cards_locales" ADD CONSTRAINT "_pages_v_blocks_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_features_items" ADD CONSTRAINT "_pages_v_blocks_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_features_items_locales" ADD CONSTRAINT "_pages_v_blocks_features_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_features_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_features" ADD CONSTRAINT "_pages_v_blocks_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_features_locales" ADD CONSTRAINT "_pages_v_blocks_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points_items" ADD CONSTRAINT "_pages_v_blocks_icon_points_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_icon_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points_items_locales" ADD CONSTRAINT "_pages_v_blocks_icon_points_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_icon_points_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points" ADD CONSTRAINT "_pages_v_blocks_icon_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points_locales" ADD CONSTRAINT "_pages_v_blocks_icon_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_icon_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_tabs_items" ADD CONSTRAINT "_pages_v_blocks_tabs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_tabs_items_locales" ADD CONSTRAINT "_pages_v_blocks_tabs_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_tabs_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_tabs" ADD CONSTRAINT "_pages_v_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner_items" ADD CONSTRAINT "_pages_v_blocks_photo_banner_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_photo_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner_items_locales" ADD CONSTRAINT "_pages_v_blocks_photo_banner_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_photo_banner_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner" ADD CONSTRAINT "_pages_v_blocks_photo_banner_background_id_media_id_fk" FOREIGN KEY ("background_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner" ADD CONSTRAINT "_pages_v_blocks_photo_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner" ADD CONSTRAINT "_pages_v_blocks_photo_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner_locales" ADD CONSTRAINT "_pages_v_blocks_photo_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_photo_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_version_hero_trip_id_trips_id_fk" FOREIGN KEY ("version_hero_trip_id") REFERENCES "payload"."trips"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "trips_blocks_days_locales_locale_parent_id_unique" ON "payload"."trips_blocks_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "trips_blocks_days_locales_parent_id_idx" ON "payload"."trips_blocks_days_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_trips_v_blocks_days_locales_locale_parent_id_unique" ON "payload"."_trips_v_blocks_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_trips_v_blocks_days_locales_parent_id_idx" ON "payload"."_trips_v_blocks_days_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_items_order_idx" ON "payload"."pages_blocks_text_image_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_items_parent_id_idx" ON "payload"."pages_blocks_text_image_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_text_image_items_locales_locale_parent_id_uniqu" ON "payload"."pages_blocks_text_image_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_image_items_locales_parent_id_idx" ON "payload"."pages_blocks_text_image_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_buttons_order_idx" ON "payload"."pages_blocks_text_image_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_buttons_parent_id_idx" ON "payload"."pages_blocks_text_image_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_text_image_buttons_locales_locale_parent_id_uni" ON "payload"."pages_blocks_text_image_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_image_buttons_locales_parent_id_idx" ON "payload"."pages_blocks_text_image_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_order_idx" ON "payload"."pages_blocks_text_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_parent_id_idx" ON "payload"."pages_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_path_idx" ON "payload"."pages_blocks_text_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_image_image_idx" ON "payload"."pages_blocks_text_image" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_text_image_locales_locale_parent_id_unique" ON "payload"."pages_blocks_text_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_image_locales_parent_id_idx" ON "payload"."pages_blocks_text_image_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_heading_order_idx" ON "payload"."pages_blocks_heading" USING btree ("_order");
  CREATE INDEX "pages_blocks_heading_parent_id_idx" ON "payload"."pages_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_heading_path_idx" ON "payload"."pages_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_heading_locales_locale_parent_id_unique" ON "payload"."pages_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_heading_locales_parent_id_idx" ON "payload"."pages_blocks_heading_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_list_items_order_idx" ON "payload"."pages_blocks_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_list_items_parent_id_idx" ON "payload"."pages_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_list_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_list_items_locales_parent_id_idx" ON "payload"."pages_blocks_list_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_list_order_idx" ON "payload"."pages_blocks_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_list_parent_id_idx" ON "payload"."pages_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_list_path_idx" ON "payload"."pages_blocks_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_list_locales_locale_parent_id_unique" ON "payload"."pages_blocks_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_list_locales_parent_id_idx" ON "payload"."pages_blocks_list_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_checklist_items_order_idx" ON "payload"."pages_blocks_checklist_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_checklist_items_parent_id_idx" ON "payload"."pages_blocks_checklist_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_checklist_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_checklist_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_checklist_items_locales_parent_id_idx" ON "payload"."pages_blocks_checklist_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_checklist_order_idx" ON "payload"."pages_blocks_checklist" USING btree ("_order");
  CREATE INDEX "pages_blocks_checklist_parent_id_idx" ON "payload"."pages_blocks_checklist" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_checklist_path_idx" ON "payload"."pages_blocks_checklist" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_checklist_locales_locale_parent_id_unique" ON "payload"."pages_blocks_checklist_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_checklist_locales_parent_id_idx" ON "payload"."pages_blocks_checklist_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_prices_rows_order_idx" ON "payload"."pages_blocks_prices_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_prices_rows_parent_id_idx" ON "payload"."pages_blocks_prices_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_prices_rows_locales_locale_parent_id_unique" ON "payload"."pages_blocks_prices_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_prices_rows_locales_parent_id_idx" ON "payload"."pages_blocks_prices_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_prices_order_idx" ON "payload"."pages_blocks_prices" USING btree ("_order");
  CREATE INDEX "pages_blocks_prices_parent_id_idx" ON "payload"."pages_blocks_prices" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_prices_path_idx" ON "payload"."pages_blocks_prices" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_prices_locales_locale_parent_id_unique" ON "payload"."pages_blocks_prices_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_prices_locales_parent_id_idx" ON "payload"."pages_blocks_prices_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_items_order_idx" ON "payload"."pages_blocks_program_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_program_items_parent_id_idx" ON "payload"."pages_blocks_program_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_program_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_program_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_program_items_locales_parent_id_idx" ON "payload"."pages_blocks_program_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_order_idx" ON "payload"."pages_blocks_program" USING btree ("_order");
  CREATE INDEX "pages_blocks_program_parent_id_idx" ON "payload"."pages_blocks_program" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_path_idx" ON "payload"."pages_blocks_program" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_program_locales_locale_parent_id_unique" ON "payload"."pages_blocks_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_program_locales_parent_id_idx" ON "payload"."pages_blocks_program_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_days_days_order_idx" ON "payload"."pages_blocks_days_days" USING btree ("order");
  CREATE INDEX "pages_blocks_days_days_parent_idx" ON "payload"."pages_blocks_days_days" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_days_order_idx" ON "payload"."pages_blocks_days" USING btree ("_order");
  CREATE INDEX "pages_blocks_days_parent_id_idx" ON "payload"."pages_blocks_days" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_days_path_idx" ON "payload"."pages_blocks_days" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_days_locales_locale_parent_id_unique" ON "payload"."pages_blocks_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_days_locales_parent_id_idx" ON "payload"."pages_blocks_days_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_toggle_items_order_idx" ON "payload"."pages_blocks_toggle_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_toggle_items_parent_id_idx" ON "payload"."pages_blocks_toggle_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_toggle_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_toggle_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_toggle_items_locales_parent_id_idx" ON "payload"."pages_blocks_toggle_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_toggle_order_idx" ON "payload"."pages_blocks_toggle" USING btree ("_order");
  CREATE INDEX "pages_blocks_toggle_parent_id_idx" ON "payload"."pages_blocks_toggle" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_toggle_path_idx" ON "payload"."pages_blocks_toggle" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_toggle_locales_locale_parent_id_unique" ON "payload"."pages_blocks_toggle_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_toggle_locales_parent_id_idx" ON "payload"."pages_blocks_toggle_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "payload"."pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "payload"."pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_faq_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_faq_items_locales_parent_id_idx" ON "payload"."pages_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "payload"."pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "payload"."pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "payload"."pages_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_faq_locales_locale_parent_id_unique" ON "payload"."pages_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_faq_locales_parent_id_idx" ON "payload"."pages_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_items_order_idx" ON "payload"."pages_blocks_why_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_why_items_parent_id_idx" ON "payload"."pages_blocks_why_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_why_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_why_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_why_items_locales_parent_id_idx" ON "payload"."pages_blocks_why_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_order_idx" ON "payload"."pages_blocks_why" USING btree ("_order");
  CREATE INDEX "pages_blocks_why_parent_id_idx" ON "payload"."pages_blocks_why" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_path_idx" ON "payload"."pages_blocks_why" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_why_locales_locale_parent_id_unique" ON "payload"."pages_blocks_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_why_locales_parent_id_idx" ON "payload"."pages_blocks_why_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_order_idx" ON "payload"."pages_blocks_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_parent_id_idx" ON "payload"."pages_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_path_idx" ON "payload"."pages_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_text_locales_locale_parent_id_unique" ON "payload"."pages_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_locales_parent_id_idx" ON "payload"."pages_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_buttons_items_order_idx" ON "payload"."pages_blocks_buttons_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_buttons_items_parent_id_idx" ON "payload"."pages_blocks_buttons_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_buttons_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_buttons_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_buttons_items_locales_parent_id_idx" ON "payload"."pages_blocks_buttons_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_buttons_order_idx" ON "payload"."pages_blocks_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_buttons_parent_id_idx" ON "payload"."pages_blocks_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_buttons_path_idx" ON "payload"."pages_blocks_buttons" USING btree ("_path");
  CREATE INDEX "pages_blocks_widget_order_idx" ON "payload"."pages_blocks_widget" USING btree ("_order");
  CREATE INDEX "pages_blocks_widget_parent_id_idx" ON "payload"."pages_blocks_widget" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_widget_path_idx" ON "payload"."pages_blocks_widget" USING btree ("_path");
  CREATE INDEX "pages_blocks_cards_items_order_idx" ON "payload"."pages_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_items_parent_id_idx" ON "payload"."pages_blocks_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_cards_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cards_items_locales_parent_id_idx" ON "payload"."pages_blocks_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_order_idx" ON "payload"."pages_blocks_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_cards_parent_id_idx" ON "payload"."pages_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cards_path_idx" ON "payload"."pages_blocks_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_cards_locales_locale_parent_id_unique" ON "payload"."pages_blocks_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cards_locales_parent_id_idx" ON "payload"."pages_blocks_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_items_order_idx" ON "payload"."pages_blocks_features_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_items_parent_id_idx" ON "payload"."pages_blocks_features_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_features_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_features_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_features_items_locales_parent_id_idx" ON "payload"."pages_blocks_features_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_order_idx" ON "payload"."pages_blocks_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_features_parent_id_idx" ON "payload"."pages_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_features_path_idx" ON "payload"."pages_blocks_features" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_features_locales_locale_parent_id_unique" ON "payload"."pages_blocks_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_features_locales_parent_id_idx" ON "payload"."pages_blocks_features_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_points_items_order_idx" ON "payload"."pages_blocks_icon_points_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_points_items_parent_id_idx" ON "payload"."pages_blocks_icon_points_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_icon_points_items_locales_locale_parent_id_uniq" ON "payload"."pages_blocks_icon_points_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_icon_points_items_locales_parent_id_idx" ON "payload"."pages_blocks_icon_points_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_points_order_idx" ON "payload"."pages_blocks_icon_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_points_parent_id_idx" ON "payload"."pages_blocks_icon_points" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_points_path_idx" ON "payload"."pages_blocks_icon_points" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_icon_points_locales_locale_parent_id_unique" ON "payload"."pages_blocks_icon_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_icon_points_locales_parent_id_idx" ON "payload"."pages_blocks_icon_points_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tabs_items_order_idx" ON "payload"."pages_blocks_tabs_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_tabs_items_parent_id_idx" ON "payload"."pages_blocks_tabs_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_tabs_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_tabs_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_tabs_items_locales_parent_id_idx" ON "payload"."pages_blocks_tabs_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tabs_order_idx" ON "payload"."pages_blocks_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_tabs_parent_id_idx" ON "payload"."pages_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tabs_path_idx" ON "payload"."pages_blocks_tabs" USING btree ("_path");
  CREATE INDEX "pages_blocks_photo_banner_items_order_idx" ON "payload"."pages_blocks_photo_banner_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_photo_banner_items_parent_id_idx" ON "payload"."pages_blocks_photo_banner_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_photo_banner_items_locales_locale_parent_id_uni" ON "payload"."pages_blocks_photo_banner_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_photo_banner_items_locales_parent_id_idx" ON "payload"."pages_blocks_photo_banner_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_photo_banner_order_idx" ON "payload"."pages_blocks_photo_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_photo_banner_parent_id_idx" ON "payload"."pages_blocks_photo_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_photo_banner_path_idx" ON "payload"."pages_blocks_photo_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_photo_banner_background_idx" ON "payload"."pages_blocks_photo_banner" USING btree ("background_id");
  CREATE INDEX "pages_blocks_photo_banner_image_idx" ON "payload"."pages_blocks_photo_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_photo_banner_locales_locale_parent_id_unique" ON "payload"."pages_blocks_photo_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_photo_banner_locales_parent_id_idx" ON "payload"."pages_blocks_photo_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "payload"."pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "payload"."pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "payload"."pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_hero_image_idx" ON "payload"."pages" USING btree ("hero_image_id");
  CREATE INDEX "pages_hero_trip_idx" ON "payload"."pages" USING btree ("hero_trip_id");
  CREATE UNIQUE INDEX "pages_key_idx" ON "payload"."pages" USING btree ("key");
  CREATE INDEX "pages_updated_at_idx" ON "payload"."pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "payload"."pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "payload"."pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "payload"."pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "payload"."pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "payload"."pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "payload"."pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "payload"."pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_media_id_idx" ON "payload"."pages_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_text_image_items_order_idx" ON "payload"."_pages_v_blocks_text_image_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_items_parent_id_idx" ON "payload"."_pages_v_blocks_text_image_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_image_items_locales_locale_parent_id_un" ON "payload"."_pages_v_blocks_text_image_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_text_image_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_buttons_order_idx" ON "payload"."_pages_v_blocks_text_image_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_buttons_parent_id_idx" ON "payload"."_pages_v_blocks_text_image_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_image_buttons_locales_locale_parent_id_" ON "payload"."_pages_v_blocks_text_image_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_buttons_locales_parent_id_idx" ON "payload"."_pages_v_blocks_text_image_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_order_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_parent_id_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_path_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_image_image_idx" ON "payload"."_pages_v_blocks_text_image" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_image_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_text_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_locales_parent_id_idx" ON "payload"."_pages_v_blocks_text_image_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_heading_order_idx" ON "payload"."_pages_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_heading_parent_id_idx" ON "payload"."_pages_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_heading_path_idx" ON "payload"."_pages_v_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_heading_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_heading_locales_parent_id_idx" ON "payload"."_pages_v_blocks_heading_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_list_items_order_idx" ON "payload"."_pages_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_list_items_parent_id_idx" ON "payload"."_pages_v_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_list_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_list_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_list_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_list_order_idx" ON "payload"."_pages_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_list_parent_id_idx" ON "payload"."_pages_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_list_path_idx" ON "payload"."_pages_v_blocks_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_list_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_list_locales_parent_id_idx" ON "payload"."_pages_v_blocks_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_checklist_items_order_idx" ON "payload"."_pages_v_blocks_checklist_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_checklist_items_parent_id_idx" ON "payload"."_pages_v_blocks_checklist_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_checklist_items_locales_locale_parent_id_uni" ON "payload"."_pages_v_blocks_checklist_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_checklist_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_checklist_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_checklist_order_idx" ON "payload"."_pages_v_blocks_checklist" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_checklist_parent_id_idx" ON "payload"."_pages_v_blocks_checklist" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_checklist_path_idx" ON "payload"."_pages_v_blocks_checklist" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_checklist_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_checklist_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_checklist_locales_parent_id_idx" ON "payload"."_pages_v_blocks_checklist_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_prices_rows_order_idx" ON "payload"."_pages_v_blocks_prices_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_prices_rows_parent_id_idx" ON "payload"."_pages_v_blocks_prices_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_prices_rows_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_prices_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_prices_rows_locales_parent_id_idx" ON "payload"."_pages_v_blocks_prices_rows_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_prices_order_idx" ON "payload"."_pages_v_blocks_prices" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_prices_parent_id_idx" ON "payload"."_pages_v_blocks_prices" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_prices_path_idx" ON "payload"."_pages_v_blocks_prices" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_prices_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_prices_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_prices_locales_parent_id_idx" ON "payload"."_pages_v_blocks_prices_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_items_order_idx" ON "payload"."_pages_v_blocks_program_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_program_items_parent_id_idx" ON "payload"."_pages_v_blocks_program_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_program_items_locales_locale_parent_id_uniqu" ON "payload"."_pages_v_blocks_program_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_program_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_program_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_order_idx" ON "payload"."_pages_v_blocks_program" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_program_parent_id_idx" ON "payload"."_pages_v_blocks_program" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_path_idx" ON "payload"."_pages_v_blocks_program" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_program_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_program_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_program_locales_parent_id_idx" ON "payload"."_pages_v_blocks_program_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_days_days_order_idx" ON "payload"."_pages_v_blocks_days_days" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_days_days_parent_idx" ON "payload"."_pages_v_blocks_days_days" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_days_order_idx" ON "payload"."_pages_v_blocks_days" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_days_parent_id_idx" ON "payload"."_pages_v_blocks_days" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_days_path_idx" ON "payload"."_pages_v_blocks_days" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_days_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_days_locales_parent_id_idx" ON "payload"."_pages_v_blocks_days_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_toggle_items_order_idx" ON "payload"."_pages_v_blocks_toggle_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_toggle_items_parent_id_idx" ON "payload"."_pages_v_blocks_toggle_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_toggle_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_toggle_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_toggle_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_toggle_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_toggle_order_idx" ON "payload"."_pages_v_blocks_toggle" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_toggle_parent_id_idx" ON "payload"."_pages_v_blocks_toggle" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_toggle_path_idx" ON "payload"."_pages_v_blocks_toggle" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_toggle_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_toggle_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_toggle_locales_parent_id_idx" ON "payload"."_pages_v_blocks_toggle_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "payload"."_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "payload"."_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "payload"."_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "payload"."_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "payload"."_pages_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_locales_parent_id_idx" ON "payload"."_pages_v_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_why_items_order_idx" ON "payload"."_pages_v_blocks_why_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_why_items_parent_id_idx" ON "payload"."_pages_v_blocks_why_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_why_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_why_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_why_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_why_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_why_order_idx" ON "payload"."_pages_v_blocks_why" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_why_parent_id_idx" ON "payload"."_pages_v_blocks_why" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_why_path_idx" ON "payload"."_pages_v_blocks_why" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_why_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_why_locales_parent_id_idx" ON "payload"."_pages_v_blocks_why_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_order_idx" ON "payload"."_pages_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_parent_id_idx" ON "payload"."_pages_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_path_idx" ON "payload"."_pages_v_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_locales_parent_id_idx" ON "payload"."_pages_v_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_buttons_items_order_idx" ON "payload"."_pages_v_blocks_buttons_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_buttons_items_parent_id_idx" ON "payload"."_pages_v_blocks_buttons_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_buttons_items_locales_locale_parent_id_uniqu" ON "payload"."_pages_v_blocks_buttons_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_buttons_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_buttons_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_buttons_order_idx" ON "payload"."_pages_v_blocks_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_buttons_parent_id_idx" ON "payload"."_pages_v_blocks_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_buttons_path_idx" ON "payload"."_pages_v_blocks_buttons" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_widget_order_idx" ON "payload"."_pages_v_blocks_widget" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_widget_parent_id_idx" ON "payload"."_pages_v_blocks_widget" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_widget_path_idx" ON "payload"."_pages_v_blocks_widget" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cards_items_order_idx" ON "payload"."_pages_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_items_parent_id_idx" ON "payload"."_pages_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cards_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_order_idx" ON "payload"."_pages_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cards_parent_id_idx" ON "payload"."_pages_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_path_idx" ON "payload"."_pages_v_blocks_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_cards_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cards_locales_parent_id_idx" ON "payload"."_pages_v_blocks_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_items_order_idx" ON "payload"."_pages_v_blocks_features_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_items_parent_id_idx" ON "payload"."_pages_v_blocks_features_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_features_items_locales_locale_parent_id_uniq" ON "payload"."_pages_v_blocks_features_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_features_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_features_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_order_idx" ON "payload"."_pages_v_blocks_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_features_parent_id_idx" ON "payload"."_pages_v_blocks_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_features_path_idx" ON "payload"."_pages_v_blocks_features" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_features_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_features_locales_parent_id_idx" ON "payload"."_pages_v_blocks_features_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_points_items_order_idx" ON "payload"."_pages_v_blocks_icon_points_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_points_items_parent_id_idx" ON "payload"."_pages_v_blocks_icon_points_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_icon_points_items_locales_locale_parent_id_u" ON "payload"."_pages_v_blocks_icon_points_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_points_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_icon_points_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_points_order_idx" ON "payload"."_pages_v_blocks_icon_points" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_points_parent_id_idx" ON "payload"."_pages_v_blocks_icon_points" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_points_path_idx" ON "payload"."_pages_v_blocks_icon_points" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_icon_points_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_icon_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_points_locales_parent_id_idx" ON "payload"."_pages_v_blocks_icon_points_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tabs_items_order_idx" ON "payload"."_pages_v_blocks_tabs_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tabs_items_parent_id_idx" ON "payload"."_pages_v_blocks_tabs_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_tabs_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_tabs_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_tabs_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_tabs_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tabs_order_idx" ON "payload"."_pages_v_blocks_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tabs_parent_id_idx" ON "payload"."_pages_v_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tabs_path_idx" ON "payload"."_pages_v_blocks_tabs" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_photo_banner_items_order_idx" ON "payload"."_pages_v_blocks_photo_banner_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_photo_banner_items_parent_id_idx" ON "payload"."_pages_v_blocks_photo_banner_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_photo_banner_items_locales_locale_parent_id_" ON "payload"."_pages_v_blocks_photo_banner_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_photo_banner_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_photo_banner_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_photo_banner_order_idx" ON "payload"."_pages_v_blocks_photo_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_photo_banner_parent_id_idx" ON "payload"."_pages_v_blocks_photo_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_photo_banner_path_idx" ON "payload"."_pages_v_blocks_photo_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_photo_banner_background_idx" ON "payload"."_pages_v_blocks_photo_banner" USING btree ("background_id");
  CREATE INDEX "_pages_v_blocks_photo_banner_image_idx" ON "payload"."_pages_v_blocks_photo_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_photo_banner_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_photo_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_photo_banner_locales_parent_id_idx" ON "payload"."_pages_v_blocks_photo_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "payload"."_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "payload"."_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "payload"."_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "payload"."_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_hero_image_idx" ON "payload"."_pages_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pages_v_version_version_hero_trip_idx" ON "payload"."_pages_v" USING btree ("version_hero_trip_id");
  CREATE INDEX "_pages_v_version_version_key_idx" ON "payload"."_pages_v" USING btree ("version_key");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "payload"."_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "payload"."_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "payload"."_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "payload"."_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "payload"."_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "payload"."_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "payload"."_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "payload"."_pages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "payload"."_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "payload"."_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "payload"."_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "payload"."_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "payload"."_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "payload"."_pages_v_rels" USING btree ("media_id");
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."trips_blocks_days_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_trips_v_blocks_days_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_image_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_image_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_image_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_image_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_heading_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_checklist_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_checklist_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_checklist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_checklist_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_prices_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_prices_rows_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_prices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_prices_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_program_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_program_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_program" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_program_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_days_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_days_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_toggle_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_toggle_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_toggle" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_toggle_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_faq_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_faq_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_why_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_why_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_why" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_why_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_buttons_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_buttons_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_features_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_icon_points_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_icon_points_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_icon_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_icon_points_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_tabs_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_tabs_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_photo_banner_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_photo_banner_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_photo_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_photo_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_heading_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_checklist_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_checklist_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_checklist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_checklist_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_prices_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_prices_rows_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_prices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_prices_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_program_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_program_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_program" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_program_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_days_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_days_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_toggle_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_toggle_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_toggle" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_toggle_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_faq_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_faq_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_why_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_why_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_why" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_why_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_buttons_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_buttons_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_features_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_features_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_icon_points_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_tabs_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_tabs_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_photo_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload"."_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."trips_blocks_days_locales" CASCADE;
  DROP TABLE "payload"."_trips_v_blocks_days_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_image_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_image_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_image_buttons" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_image_buttons_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_image" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_image_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_heading" CASCADE;
  DROP TABLE "payload"."pages_blocks_heading_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_list_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_list_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_list" CASCADE;
  DROP TABLE "payload"."pages_blocks_list_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_checklist_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_checklist_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_checklist" CASCADE;
  DROP TABLE "payload"."pages_blocks_checklist_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_prices_rows" CASCADE;
  DROP TABLE "payload"."pages_blocks_prices_rows_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_prices" CASCADE;
  DROP TABLE "payload"."pages_blocks_prices_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_program_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_program_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_program" CASCADE;
  DROP TABLE "payload"."pages_blocks_program_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_days_days" CASCADE;
  DROP TABLE "payload"."pages_blocks_days" CASCADE;
  DROP TABLE "payload"."pages_blocks_days_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_toggle_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_toggle_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_toggle" CASCADE;
  DROP TABLE "payload"."pages_blocks_toggle_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_faq_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_faq_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_faq" CASCADE;
  DROP TABLE "payload"."pages_blocks_faq_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_why_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_why_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_why" CASCADE;
  DROP TABLE "payload"."pages_blocks_why_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_text" CASCADE;
  DROP TABLE "payload"."pages_blocks_text_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_buttons_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_buttons_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_buttons" CASCADE;
  DROP TABLE "payload"."pages_blocks_widget" CASCADE;
  DROP TABLE "payload"."pages_blocks_cards_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_cards_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_cards" CASCADE;
  DROP TABLE "payload"."pages_blocks_cards_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_features_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_features_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_features" CASCADE;
  DROP TABLE "payload"."pages_blocks_features_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_icon_points_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_icon_points_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_icon_points" CASCADE;
  DROP TABLE "payload"."pages_blocks_icon_points_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_tabs_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_tabs_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_tabs" CASCADE;
  DROP TABLE "payload"."pages_blocks_photo_banner_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_photo_banner_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_photo_banner" CASCADE;
  DROP TABLE "payload"."pages_blocks_photo_banner_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_gallery" CASCADE;
  DROP TABLE "payload"."pages" CASCADE;
  DROP TABLE "payload"."pages_locales" CASCADE;
  DROP TABLE "payload"."pages_rels" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_image_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_image_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_image_buttons" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_image_buttons_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_image" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_image_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_heading" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_heading_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_list_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_list_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_list" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_list_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_checklist_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_checklist_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_checklist" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_checklist_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_prices_rows" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_prices_rows_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_prices" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_prices_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_program_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_program_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_program" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_program_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_days_days" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_days" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_days_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_toggle_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_toggle_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_toggle" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_toggle_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_faq" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_faq_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_text_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_buttons_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_buttons_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_buttons" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_widget" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_cards_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_cards_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_cards" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_cards_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_features_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_features_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_features" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_features_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_icon_points_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_icon_points_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_icon_points" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_icon_points_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_tabs_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_tabs_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_tabs" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_photo_banner_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_photo_banner_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_photo_banner" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_photo_banner_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "payload"."_pages_v" CASCADE;
  DROP TABLE "payload"."_pages_v_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_rels" CASCADE;
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pages_fk";
  
  ALTER TABLE "payload"."trips_blocks_text_image_items" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "payload"."trips_blocks_text_image_items" ALTER COLUMN "icon" SET DEFAULT 'check'::text;
  DROP TYPE "payload"."enum_trips_blocks_text_image_items_icon";
  CREATE TYPE "payload"."enum_trips_blocks_text_image_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee');
  ALTER TABLE "payload"."trips_blocks_text_image_items" ALTER COLUMN "icon" SET DEFAULT 'check'::"payload"."enum_trips_blocks_text_image_items_icon";
  ALTER TABLE "payload"."trips_blocks_text_image_items" ALTER COLUMN "icon" SET DATA TYPE "payload"."enum_trips_blocks_text_image_items_icon" USING "icon"::"payload"."enum_trips_blocks_text_image_items_icon";
  ALTER TABLE "payload"."_trips_v_blocks_text_image_items" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "payload"."_trips_v_blocks_text_image_items" ALTER COLUMN "icon" SET DEFAULT 'check'::text;
  DROP TYPE "payload"."enum__trips_v_blocks_text_image_items_icon";
  CREATE TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" AS ENUM('mountain', 'trees', 'eye', 'info', 'timer', 'bed', 'check', 'mappin', 'snowflake', 'camera', 'sparkles', 'church', 'coffee');
  ALTER TABLE "payload"."_trips_v_blocks_text_image_items" ALTER COLUMN "icon" SET DEFAULT 'check'::"payload"."enum__trips_v_blocks_text_image_items_icon";
  ALTER TABLE "payload"."_trips_v_blocks_text_image_items" ALTER COLUMN "icon" SET DATA TYPE "payload"."enum__trips_v_blocks_text_image_items_icon" USING "icon"::"payload"."enum__trips_v_blocks_text_image_items_icon";
  DROP INDEX "payload"."payload_locked_documents_rels_pages_id_idx";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "pages_id";
  DROP TYPE "payload"."enum_pages_blocks_text_image_items_icon";
  DROP TYPE "payload"."enum_pages_blocks_text_image_image_position";
  DROP TYPE "payload"."enum_pages_blocks_days_days";
  DROP TYPE "payload"."enum_pages_blocks_widget_type";
  DROP TYPE "payload"."enum_pages_blocks_cards_items_icon";
  DROP TYPE "payload"."enum_pages_blocks_cards_items_color";
  DROP TYPE "payload"."enum_pages_blocks_features_items_icon";
  DROP TYPE "payload"."enum_pages_blocks_features_items_color";
  DROP TYPE "payload"."enum_pages_blocks_icon_points_items_icon";
  DROP TYPE "payload"."enum_pages_blocks_icon_points_items_color";
  DROP TYPE "payload"."enum_pages_blocks_icon_points_style";
  DROP TYPE "payload"."enum_pages_hero_style";
  DROP TYPE "payload"."enum_pages_key";
  DROP TYPE "payload"."enum_pages_status";
  DROP TYPE "payload"."enum__pages_v_blocks_text_image_items_icon";
  DROP TYPE "payload"."enum__pages_v_blocks_text_image_image_position";
  DROP TYPE "payload"."enum__pages_v_blocks_days_days";
  DROP TYPE "payload"."enum__pages_v_blocks_widget_type";
  DROP TYPE "payload"."enum__pages_v_blocks_cards_items_icon";
  DROP TYPE "payload"."enum__pages_v_blocks_cards_items_color";
  DROP TYPE "payload"."enum__pages_v_blocks_features_items_icon";
  DROP TYPE "payload"."enum__pages_v_blocks_features_items_color";
  DROP TYPE "payload"."enum__pages_v_blocks_icon_points_items_icon";
  DROP TYPE "payload"."enum__pages_v_blocks_icon_points_items_color";
  DROP TYPE "payload"."enum__pages_v_blocks_icon_points_style";
  DROP TYPE "payload"."enum__pages_v_version_hero_style";
  DROP TYPE "payload"."enum__pages_v_version_key";
  DROP TYPE "payload"."enum__pages_v_version_status";
  DROP TYPE "payload"."enum__pages_v_published_locale";`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "payload"."enum_pages_hero_style" ADD VALUE 'tall' BEFORE 'wide';
  ALTER TYPE "payload"."enum_pages_key" ADD VALUE 'tripsList';
  ALTER TYPE "payload"."enum_pages_key" ADD VALUE 'sleighsList';
  ALTER TYPE "payload"."enum_pages_key" ADD VALUE 'attractions';
  ALTER TYPE "payload"."enum_pages_key" ADD VALUE 'dunajecFacts';
  ALTER TYPE "payload"."enum_pages_key" ADD VALUE 'partners';
  ALTER TYPE "payload"."enum__pages_v_version_hero_style" ADD VALUE 'tall' BEFORE 'wide';
  ALTER TYPE "payload"."enum__pages_v_version_key" ADD VALUE 'tripsList';
  ALTER TYPE "payload"."enum__pages_v_version_key" ADD VALUE 'sleighsList';
  ALTER TYPE "payload"."enum__pages_v_version_key" ADD VALUE 'attractions';
  ALTER TYPE "payload"."enum__pages_v_version_key" ADD VALUE 'dunajecFacts';
  ALTER TYPE "payload"."enum__pages_v_version_key" ADD VALUE 'partners';
  CREATE TABLE "payload"."pages_blocks_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_intro_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_steps_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_steps_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_why_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_why_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_why_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"button_link" varchar DEFAULT '/rezerwacje',
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_why_cards_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"cta_heading" varchar,
  	"cta_text" jsonb,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_trip_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_trip_list_locales" (
  	"popular_heading" varchar,
  	"poland_heading" varchar,
  	"foreign_heading" varchar,
  	"active_heading" varchar,
  	"winter_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_sleigh_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_sleigh_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_hero_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_hero_banner_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"text2" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_emoji_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"emoji" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_emoji_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_emoji_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_emoji_cards_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_link_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"emoji" varchar,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_link_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_link_cards_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"emoji" varchar,
  	"link" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_link_cards_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_link_cards_locales" (
  	"heading" varchar,
  	"cta_heading" varchar,
  	"cta_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_facts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_facts_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."pages_blocks_partners_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link" varchar,
  	"logo_id" integer
  );
  
  CREATE TABLE "payload"."pages_blocks_partners_items_locales" (
  	"name" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."pages_blocks_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_intro_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_steps_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_steps_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"button_link" varchar DEFAULT '/rezerwacje',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_why_cards_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"cta_heading" varchar,
  	"cta_text" jsonb,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_trip_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_trip_list_locales" (
  	"popular_heading" varchar,
  	"poland_heading" varchar,
  	"foreign_heading" varchar,
  	"active_heading" varchar,
  	"winter_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_sleigh_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_sleigh_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_hero_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_hero_banner_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"text2" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_emoji_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"emoji" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_emoji_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_emoji_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_emoji_cards_locales" (
  	"heading" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_link_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"emoji" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_link_cards_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_link_cards_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"emoji" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_link_cards_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_link_cards_locales" (
  	"heading" varchar,
  	"cta_heading" varchar,
  	"cta_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_facts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_facts_items_locales" (
  	"title" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_partners_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link" varchar,
  	"logo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_partners_items_locales" (
  	"name" varchar,
  	"text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "payload"."_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."_pages_v_blocks_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "payload"."pages_locales" ADD COLUMN "winter_heading" varchar;
  ALTER TABLE "payload"."pages_locales" ADD COLUMN "winter_text" varchar;
  ALTER TABLE "payload"."_pages_v_locales" ADD COLUMN "version_winter_heading" varchar;
  ALTER TABLE "payload"."_pages_v_locales" ADD COLUMN "version_winter_text" varchar;
  ALTER TABLE "payload"."pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_intro_locales" ADD CONSTRAINT "pages_blocks_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_steps_items" ADD CONSTRAINT "pages_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_steps_items_locales" ADD CONSTRAINT "pages_blocks_steps_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_steps_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_steps" ADD CONSTRAINT "pages_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_steps_locales" ADD CONSTRAINT "pages_blocks_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why_cards_items" ADD CONSTRAINT "pages_blocks_why_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_why_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why_cards_items_locales" ADD CONSTRAINT "pages_blocks_why_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_why_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why_cards" ADD CONSTRAINT "pages_blocks_why_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_why_cards_locales" ADD CONSTRAINT "pages_blocks_why_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_why_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_trip_list" ADD CONSTRAINT "pages_blocks_trip_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_trip_list_locales" ADD CONSTRAINT "pages_blocks_trip_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_trip_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_sleigh_list" ADD CONSTRAINT "pages_blocks_sleigh_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_sleigh_list_locales" ADD CONSTRAINT "pages_blocks_sleigh_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_sleigh_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_hero_banner" ADD CONSTRAINT "pages_blocks_hero_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_hero_banner" ADD CONSTRAINT "pages_blocks_hero_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_hero_banner_locales" ADD CONSTRAINT "pages_blocks_hero_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_hero_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_emoji_cards_items" ADD CONSTRAINT "pages_blocks_emoji_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_emoji_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_emoji_cards_items_locales" ADD CONSTRAINT "pages_blocks_emoji_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_emoji_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_emoji_cards" ADD CONSTRAINT "pages_blocks_emoji_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_emoji_cards_locales" ADD CONSTRAINT "pages_blocks_emoji_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_emoji_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_link_cards_items" ADD CONSTRAINT "pages_blocks_link_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_link_cards_items_locales" ADD CONSTRAINT "pages_blocks_link_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_link_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_link_cards_buttons" ADD CONSTRAINT "pages_blocks_link_cards_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_link_cards_buttons_locales" ADD CONSTRAINT "pages_blocks_link_cards_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_link_cards_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_link_cards" ADD CONSTRAINT "pages_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_link_cards_locales" ADD CONSTRAINT "pages_blocks_link_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_facts_items" ADD CONSTRAINT "pages_blocks_facts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_facts_items_locales" ADD CONSTRAINT "pages_blocks_facts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_facts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_facts" ADD CONSTRAINT "pages_blocks_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_partners_items" ADD CONSTRAINT "pages_blocks_partners_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_partners_items" ADD CONSTRAINT "pages_blocks_partners_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_partners_items_locales" ADD CONSTRAINT "pages_blocks_partners_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages_blocks_partners_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."pages_blocks_partners" ADD CONSTRAINT "pages_blocks_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_intro" ADD CONSTRAINT "_pages_v_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_intro_locales" ADD CONSTRAINT "_pages_v_blocks_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_steps_items" ADD CONSTRAINT "_pages_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_steps_items_locales" ADD CONSTRAINT "_pages_v_blocks_steps_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_steps_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_steps" ADD CONSTRAINT "_pages_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_steps_locales" ADD CONSTRAINT "_pages_v_blocks_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why_cards_items" ADD CONSTRAINT "_pages_v_blocks_why_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_why_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why_cards_items_locales" ADD CONSTRAINT "_pages_v_blocks_why_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_why_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why_cards" ADD CONSTRAINT "_pages_v_blocks_why_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_why_cards_locales" ADD CONSTRAINT "_pages_v_blocks_why_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_why_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_trip_list" ADD CONSTRAINT "_pages_v_blocks_trip_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_trip_list_locales" ADD CONSTRAINT "_pages_v_blocks_trip_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_trip_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_sleigh_list" ADD CONSTRAINT "_pages_v_blocks_sleigh_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_sleigh_list_locales" ADD CONSTRAINT "_pages_v_blocks_sleigh_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_sleigh_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_hero_banner" ADD CONSTRAINT "_pages_v_blocks_hero_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_hero_banner" ADD CONSTRAINT "_pages_v_blocks_hero_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_hero_banner_locales" ADD CONSTRAINT "_pages_v_blocks_hero_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_hero_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_emoji_cards_items" ADD CONSTRAINT "_pages_v_blocks_emoji_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_emoji_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_emoji_cards_items_locales" ADD CONSTRAINT "_pages_v_blocks_emoji_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_emoji_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_emoji_cards" ADD CONSTRAINT "_pages_v_blocks_emoji_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_emoji_cards_locales" ADD CONSTRAINT "_pages_v_blocks_emoji_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_emoji_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_link_cards_items" ADD CONSTRAINT "_pages_v_blocks_link_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_link_cards_items_locales" ADD CONSTRAINT "_pages_v_blocks_link_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_link_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_link_cards_buttons" ADD CONSTRAINT "_pages_v_blocks_link_cards_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_link_cards_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_link_cards_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_link_cards_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_link_cards" ADD CONSTRAINT "_pages_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_link_cards_locales" ADD CONSTRAINT "_pages_v_blocks_link_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_facts_items" ADD CONSTRAINT "_pages_v_blocks_facts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_facts_items_locales" ADD CONSTRAINT "_pages_v_blocks_facts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_facts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_facts" ADD CONSTRAINT "_pages_v_blocks_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_partners_items" ADD CONSTRAINT "_pages_v_blocks_partners_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_partners_items" ADD CONSTRAINT "_pages_v_blocks_partners_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_partners_items_locales" ADD CONSTRAINT "_pages_v_blocks_partners_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v_blocks_partners_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v_blocks_partners" ADD CONSTRAINT "_pages_v_blocks_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_intro_order_idx" ON "payload"."pages_blocks_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_parent_id_idx" ON "payload"."pages_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_path_idx" ON "payload"."pages_blocks_intro" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_intro_locales_locale_parent_id_unique" ON "payload"."pages_blocks_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_intro_locales_parent_id_idx" ON "payload"."pages_blocks_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_items_order_idx" ON "payload"."pages_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_items_parent_id_idx" ON "payload"."pages_blocks_steps_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_steps_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_steps_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_steps_items_locales_parent_id_idx" ON "payload"."pages_blocks_steps_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_order_idx" ON "payload"."pages_blocks_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_parent_id_idx" ON "payload"."pages_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_path_idx" ON "payload"."pages_blocks_steps" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_steps_locales_locale_parent_id_unique" ON "payload"."pages_blocks_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_steps_locales_parent_id_idx" ON "payload"."pages_blocks_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_cards_items_order_idx" ON "payload"."pages_blocks_why_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_why_cards_items_parent_id_idx" ON "payload"."pages_blocks_why_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_why_cards_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_why_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_why_cards_items_locales_parent_id_idx" ON "payload"."pages_blocks_why_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_cards_order_idx" ON "payload"."pages_blocks_why_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_why_cards_parent_id_idx" ON "payload"."pages_blocks_why_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_cards_path_idx" ON "payload"."pages_blocks_why_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_why_cards_locales_locale_parent_id_unique" ON "payload"."pages_blocks_why_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_why_cards_locales_parent_id_idx" ON "payload"."pages_blocks_why_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trip_list_order_idx" ON "payload"."pages_blocks_trip_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_trip_list_parent_id_idx" ON "payload"."pages_blocks_trip_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trip_list_path_idx" ON "payload"."pages_blocks_trip_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_trip_list_locales_locale_parent_id_unique" ON "payload"."pages_blocks_trip_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_trip_list_locales_parent_id_idx" ON "payload"."pages_blocks_trip_list_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sleigh_list_order_idx" ON "payload"."pages_blocks_sleigh_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_sleigh_list_parent_id_idx" ON "payload"."pages_blocks_sleigh_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sleigh_list_path_idx" ON "payload"."pages_blocks_sleigh_list" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sleigh_list_locales_locale_parent_id_unique" ON "payload"."pages_blocks_sleigh_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sleigh_list_locales_parent_id_idx" ON "payload"."pages_blocks_sleigh_list_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_banner_order_idx" ON "payload"."pages_blocks_hero_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_banner_parent_id_idx" ON "payload"."pages_blocks_hero_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_banner_path_idx" ON "payload"."pages_blocks_hero_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_banner_image_idx" ON "payload"."pages_blocks_hero_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_banner_locales_locale_parent_id_unique" ON "payload"."pages_blocks_hero_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_banner_locales_parent_id_idx" ON "payload"."pages_blocks_hero_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_emoji_cards_items_order_idx" ON "payload"."pages_blocks_emoji_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_emoji_cards_items_parent_id_idx" ON "payload"."pages_blocks_emoji_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_emoji_cards_items_locales_locale_parent_id_uniq" ON "payload"."pages_blocks_emoji_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_emoji_cards_items_locales_parent_id_idx" ON "payload"."pages_blocks_emoji_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_emoji_cards_order_idx" ON "payload"."pages_blocks_emoji_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_emoji_cards_parent_id_idx" ON "payload"."pages_blocks_emoji_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_emoji_cards_path_idx" ON "payload"."pages_blocks_emoji_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_emoji_cards_locales_locale_parent_id_unique" ON "payload"."pages_blocks_emoji_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_emoji_cards_locales_parent_id_idx" ON "payload"."pages_blocks_emoji_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_items_order_idx" ON "payload"."pages_blocks_link_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_cards_items_parent_id_idx" ON "payload"."pages_blocks_link_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_link_cards_items_locales_locale_parent_id_uniqu" ON "payload"."pages_blocks_link_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_link_cards_items_locales_parent_id_idx" ON "payload"."pages_blocks_link_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_buttons_order_idx" ON "payload"."pages_blocks_link_cards_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_cards_buttons_parent_id_idx" ON "payload"."pages_blocks_link_cards_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_link_cards_buttons_locales_locale_parent_id_uni" ON "payload"."pages_blocks_link_cards_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_link_cards_buttons_locales_parent_id_idx" ON "payload"."pages_blocks_link_cards_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_order_idx" ON "payload"."pages_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_cards_parent_id_idx" ON "payload"."pages_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_path_idx" ON "payload"."pages_blocks_link_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_link_cards_locales_locale_parent_id_unique" ON "payload"."pages_blocks_link_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_link_cards_locales_parent_id_idx" ON "payload"."pages_blocks_link_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facts_items_order_idx" ON "payload"."pages_blocks_facts_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_facts_items_parent_id_idx" ON "payload"."pages_blocks_facts_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_facts_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_facts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_facts_items_locales_parent_id_idx" ON "payload"."pages_blocks_facts_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facts_order_idx" ON "payload"."pages_blocks_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_facts_parent_id_idx" ON "payload"."pages_blocks_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_facts_path_idx" ON "payload"."pages_blocks_facts" USING btree ("_path");
  CREATE INDEX "pages_blocks_partners_items_order_idx" ON "payload"."pages_blocks_partners_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_partners_items_parent_id_idx" ON "payload"."pages_blocks_partners_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partners_items_logo_idx" ON "payload"."pages_blocks_partners_items" USING btree ("logo_id");
  CREATE UNIQUE INDEX "pages_blocks_partners_items_locales_locale_parent_id_unique" ON "payload"."pages_blocks_partners_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partners_items_locales_parent_id_idx" ON "payload"."pages_blocks_partners_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partners_order_idx" ON "payload"."pages_blocks_partners" USING btree ("_order");
  CREATE INDEX "pages_blocks_partners_parent_id_idx" ON "payload"."pages_blocks_partners" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partners_path_idx" ON "payload"."pages_blocks_partners" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_intro_order_idx" ON "payload"."_pages_v_blocks_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_intro_parent_id_idx" ON "payload"."_pages_v_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_intro_path_idx" ON "payload"."_pages_v_blocks_intro" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_intro_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_intro_locales_parent_id_idx" ON "payload"."_pages_v_blocks_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_items_order_idx" ON "payload"."_pages_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_items_parent_id_idx" ON "payload"."_pages_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_steps_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_steps_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_steps_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_order_idx" ON "payload"."_pages_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_parent_id_idx" ON "payload"."_pages_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_path_idx" ON "payload"."_pages_v_blocks_steps" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_steps_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_locales_parent_id_idx" ON "payload"."_pages_v_blocks_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_why_cards_items_order_idx" ON "payload"."_pages_v_blocks_why_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_why_cards_items_parent_id_idx" ON "payload"."_pages_v_blocks_why_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_why_cards_items_locales_locale_parent_id_uni" ON "payload"."_pages_v_blocks_why_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_why_cards_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_why_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_why_cards_order_idx" ON "payload"."_pages_v_blocks_why_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_why_cards_parent_id_idx" ON "payload"."_pages_v_blocks_why_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_why_cards_path_idx" ON "payload"."_pages_v_blocks_why_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_why_cards_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_why_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_why_cards_locales_parent_id_idx" ON "payload"."_pages_v_blocks_why_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_trip_list_order_idx" ON "payload"."_pages_v_blocks_trip_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_trip_list_parent_id_idx" ON "payload"."_pages_v_blocks_trip_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_trip_list_path_idx" ON "payload"."_pages_v_blocks_trip_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_trip_list_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_trip_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_trip_list_locales_parent_id_idx" ON "payload"."_pages_v_blocks_trip_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sleigh_list_order_idx" ON "payload"."_pages_v_blocks_sleigh_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sleigh_list_parent_id_idx" ON "payload"."_pages_v_blocks_sleigh_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sleigh_list_path_idx" ON "payload"."_pages_v_blocks_sleigh_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sleigh_list_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_sleigh_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sleigh_list_locales_parent_id_idx" ON "payload"."_pages_v_blocks_sleigh_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_banner_order_idx" ON "payload"."_pages_v_blocks_hero_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_banner_parent_id_idx" ON "payload"."_pages_v_blocks_hero_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_banner_path_idx" ON "payload"."_pages_v_blocks_hero_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_banner_image_idx" ON "payload"."_pages_v_blocks_hero_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_banner_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_hero_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_banner_locales_parent_id_idx" ON "payload"."_pages_v_blocks_hero_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_emoji_cards_items_order_idx" ON "payload"."_pages_v_blocks_emoji_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_emoji_cards_items_parent_id_idx" ON "payload"."_pages_v_blocks_emoji_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_emoji_cards_items_locales_locale_parent_id_u" ON "payload"."_pages_v_blocks_emoji_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_emoji_cards_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_emoji_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_emoji_cards_order_idx" ON "payload"."_pages_v_blocks_emoji_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_emoji_cards_parent_id_idx" ON "payload"."_pages_v_blocks_emoji_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_emoji_cards_path_idx" ON "payload"."_pages_v_blocks_emoji_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_emoji_cards_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_emoji_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_emoji_cards_locales_parent_id_idx" ON "payload"."_pages_v_blocks_emoji_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_items_order_idx" ON "payload"."_pages_v_blocks_link_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_cards_items_parent_id_idx" ON "payload"."_pages_v_blocks_link_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_cards_items_locales_locale_parent_id_un" ON "payload"."_pages_v_blocks_link_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_link_cards_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_buttons_order_idx" ON "payload"."_pages_v_blocks_link_cards_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_cards_buttons_parent_id_idx" ON "payload"."_pages_v_blocks_link_cards_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_cards_buttons_locales_locale_parent_id_" ON "payload"."_pages_v_blocks_link_cards_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_buttons_locales_parent_id_idx" ON "payload"."_pages_v_blocks_link_cards_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_order_idx" ON "payload"."_pages_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_cards_parent_id_idx" ON "payload"."_pages_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_path_idx" ON "payload"."_pages_v_blocks_link_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_cards_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_link_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_locales_parent_id_idx" ON "payload"."_pages_v_blocks_link_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_items_order_idx" ON "payload"."_pages_v_blocks_facts_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facts_items_parent_id_idx" ON "payload"."_pages_v_blocks_facts_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_facts_items_locales_locale_parent_id_unique" ON "payload"."_pages_v_blocks_facts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_facts_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_order_idx" ON "payload"."_pages_v_blocks_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_facts_parent_id_idx" ON "payload"."_pages_v_blocks_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_facts_path_idx" ON "payload"."_pages_v_blocks_facts" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_partners_items_order_idx" ON "payload"."_pages_v_blocks_partners_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partners_items_parent_id_idx" ON "payload"."_pages_v_blocks_partners_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_items_logo_idx" ON "payload"."_pages_v_blocks_partners_items" USING btree ("logo_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partners_items_locales_locale_parent_id_uniq" ON "payload"."_pages_v_blocks_partners_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_items_locales_parent_id_idx" ON "payload"."_pages_v_blocks_partners_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_order_idx" ON "payload"."_pages_v_blocks_partners" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partners_parent_id_idx" ON "payload"."_pages_v_blocks_partners" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_path_idx" ON "payload"."_pages_v_blocks_partners" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."pages_blocks_intro" CASCADE;
  DROP TABLE "payload"."pages_blocks_intro_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_steps_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_steps_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_steps" CASCADE;
  DROP TABLE "payload"."pages_blocks_steps_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_why_cards_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_why_cards_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_why_cards" CASCADE;
  DROP TABLE "payload"."pages_blocks_why_cards_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_trip_list" CASCADE;
  DROP TABLE "payload"."pages_blocks_trip_list_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_sleigh_list" CASCADE;
  DROP TABLE "payload"."pages_blocks_sleigh_list_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_hero_banner" CASCADE;
  DROP TABLE "payload"."pages_blocks_hero_banner_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_emoji_cards_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_emoji_cards_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_emoji_cards" CASCADE;
  DROP TABLE "payload"."pages_blocks_emoji_cards_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_link_cards_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_link_cards_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_link_cards_buttons" CASCADE;
  DROP TABLE "payload"."pages_blocks_link_cards_buttons_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_link_cards" CASCADE;
  DROP TABLE "payload"."pages_blocks_link_cards_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_facts_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_facts_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_facts" CASCADE;
  DROP TABLE "payload"."pages_blocks_partners_items" CASCADE;
  DROP TABLE "payload"."pages_blocks_partners_items_locales" CASCADE;
  DROP TABLE "payload"."pages_blocks_partners" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_intro" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_intro_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_steps_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_steps_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_steps" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_steps_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why_cards_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why_cards_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why_cards" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_why_cards_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_trip_list" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_trip_list_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_sleigh_list" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_sleigh_list_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_hero_banner" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_hero_banner_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_emoji_cards_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_emoji_cards_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_emoji_cards" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_emoji_cards_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_link_cards_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_link_cards_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_link_cards_buttons" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_link_cards_buttons_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_link_cards" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_link_cards_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_facts_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_facts_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_facts" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_partners_items" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_partners_items_locales" CASCADE;
  DROP TABLE "payload"."_pages_v_blocks_partners" CASCADE;
  ALTER TABLE "payload"."pages" ALTER COLUMN "hero_style" SET DATA TYPE text;
  ALTER TABLE "payload"."pages" ALTER COLUMN "hero_style" SET DEFAULT 'narrow'::text;
  DROP TYPE "payload"."enum_pages_hero_style";
  CREATE TYPE "payload"."enum_pages_hero_style" AS ENUM('narrow', 'wide', 'none');
  ALTER TABLE "payload"."pages" ALTER COLUMN "hero_style" SET DEFAULT 'narrow'::"payload"."enum_pages_hero_style";
  ALTER TABLE "payload"."pages" ALTER COLUMN "hero_style" SET DATA TYPE "payload"."enum_pages_hero_style" USING "hero_style"::"payload"."enum_pages_hero_style";
  ALTER TABLE "payload"."pages" ALTER COLUMN "key" SET DATA TYPE text;
  DROP TYPE "payload"."enum_pages_key";
  CREATE TYPE "payload"."enum_pages_key" AS ENUM('transport', 'morskieOkoTransport', 'stops', 'kasprowy');
  ALTER TABLE "payload"."pages" ALTER COLUMN "key" SET DATA TYPE "payload"."enum_pages_key" USING "key"::"payload"."enum_pages_key";
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_hero_style" SET DATA TYPE text;
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_hero_style" SET DEFAULT 'narrow'::text;
  DROP TYPE "payload"."enum__pages_v_version_hero_style";
  CREATE TYPE "payload"."enum__pages_v_version_hero_style" AS ENUM('narrow', 'wide', 'none');
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_hero_style" SET DEFAULT 'narrow'::"payload"."enum__pages_v_version_hero_style";
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_hero_style" SET DATA TYPE "payload"."enum__pages_v_version_hero_style" USING "version_hero_style"::"payload"."enum__pages_v_version_hero_style";
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_key" SET DATA TYPE text;
  DROP TYPE "payload"."enum__pages_v_version_key";
  CREATE TYPE "payload"."enum__pages_v_version_key" AS ENUM('transport', 'morskieOkoTransport', 'stops', 'kasprowy');
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_key" SET DATA TYPE "payload"."enum__pages_v_version_key" USING "version_key"::"payload"."enum__pages_v_version_key";
  ALTER TABLE "payload"."pages_locales" DROP COLUMN "winter_heading";
  ALTER TABLE "payload"."pages_locales" DROP COLUMN "winter_text";
  ALTER TABLE "payload"."_pages_v_locales" DROP COLUMN "version_winter_heading";
  ALTER TABLE "payload"."_pages_v_locales" DROP COLUMN "version_winter_text";`)
}

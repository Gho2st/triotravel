import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."posts_locales" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "payload"."posts_locales" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "payload"."_posts_v_locales" ADD COLUMN "version_meta_title" varchar;
  ALTER TABLE "payload"."_posts_v_locales" ADD COLUMN "version_meta_description" varchar;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w640_url" varchar;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w640_width" numeric;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w640_height" numeric;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w640_mime_type" varchar;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w640_filesize" numeric;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w640_filename" varchar;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w1200_url" varchar;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w1200_width" numeric;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w1200_height" numeric;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w1200_mime_type" varchar;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w1200_filesize" numeric;
  ALTER TABLE "payload"."media" ADD COLUMN "sizes_w1200_filename" varchar;
  CREATE INDEX "media_sizes_w640_sizes_w640_filename_idx" ON "payload"."media" USING btree ("sizes_w640_filename");
  CREATE INDEX "media_sizes_w1200_sizes_w1200_filename_idx" ON "payload"."media" USING btree ("sizes_w1200_filename");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "payload"."media_sizes_w640_sizes_w640_filename_idx";
  DROP INDEX "payload"."media_sizes_w1200_sizes_w1200_filename_idx";
  ALTER TABLE "payload"."posts_locales" DROP COLUMN "meta_title";
  ALTER TABLE "payload"."posts_locales" DROP COLUMN "meta_description";
  ALTER TABLE "payload"."_posts_v_locales" DROP COLUMN "version_meta_title";
  ALTER TABLE "payload"."_posts_v_locales" DROP COLUMN "version_meta_description";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w640_url";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w640_width";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w640_height";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w640_mime_type";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w640_filesize";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w640_filename";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w1200_url";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w1200_width";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w1200_height";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w1200_mime_type";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w1200_filesize";
  ALTER TABLE "payload"."media" DROP COLUMN "sizes_w1200_filename";`)
}

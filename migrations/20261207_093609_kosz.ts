import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."trips" ADD COLUMN "deleted_at" timestamp(3) with time zone;
  ALTER TABLE "payload"."_trips_v" ADD COLUMN "version_deleted_at" timestamp(3) with time zone;
  ALTER TABLE "payload"."posts" ADD COLUMN "deleted_at" timestamp(3) with time zone;
  ALTER TABLE "payload"."_posts_v" ADD COLUMN "version_deleted_at" timestamp(3) with time zone;
  ALTER TABLE "payload"."media" ADD COLUMN "deleted_at" timestamp(3) with time zone;
  ALTER TABLE "payload"."documents" ADD COLUMN "deleted_at" timestamp(3) with time zone;
  CREATE INDEX "trips_deleted_at_idx" ON "payload"."trips" USING btree ("deleted_at");
  CREATE INDEX "_trips_v_version_version_deleted_at_idx" ON "payload"."_trips_v" USING btree ("version_deleted_at");
  CREATE INDEX "posts_deleted_at_idx" ON "payload"."posts" USING btree ("deleted_at");
  CREATE INDEX "_posts_v_version_version_deleted_at_idx" ON "payload"."_posts_v" USING btree ("version_deleted_at");
  CREATE INDEX "media_deleted_at_idx" ON "payload"."media" USING btree ("deleted_at");
  CREATE INDEX "documents_deleted_at_idx" ON "payload"."documents" USING btree ("deleted_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "payload"."trips_deleted_at_idx";
  DROP INDEX "payload"."_trips_v_version_version_deleted_at_idx";
  DROP INDEX "payload"."posts_deleted_at_idx";
  DROP INDEX "payload"."_posts_v_version_version_deleted_at_idx";
  DROP INDEX "payload"."media_deleted_at_idx";
  DROP INDEX "payload"."documents_deleted_at_idx";
  ALTER TABLE "payload"."trips" DROP COLUMN "deleted_at";
  ALTER TABLE "payload"."_trips_v" DROP COLUMN "version_deleted_at";
  ALTER TABLE "payload"."posts" DROP COLUMN "deleted_at";
  ALTER TABLE "payload"."_posts_v" DROP COLUMN "version_deleted_at";
  ALTER TABLE "payload"."media" DROP COLUMN "deleted_at";
  ALTER TABLE "payload"."documents" DROP COLUMN "deleted_at";`)
}

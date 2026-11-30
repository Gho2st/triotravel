import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "payload"."enum_trips_blocks_widget_type" ADD VALUE 'phone';
  ALTER TYPE "payload"."enum_trips_blocks_widget_type" ADD VALUE 'droplabs';
  ALTER TYPE "payload"."enum__trips_v_blocks_widget_type" ADD VALUE 'phone';
  ALTER TYPE "payload"."enum__trips_v_blocks_widget_type" ADD VALUE 'droplabs';
  ALTER TYPE "payload"."enum_pages_blocks_widget_type" ADD VALUE 'phone';
  ALTER TYPE "payload"."enum_pages_blocks_widget_type" ADD VALUE 'droplabs';
  ALTER TYPE "payload"."enum_pages_key" ADD VALUE 'booking';
  ALTER TYPE "payload"."enum_pages_key" ADD VALUE 'offer';
  ALTER TYPE "payload"."enum__pages_v_blocks_widget_type" ADD VALUE 'phone';
  ALTER TYPE "payload"."enum__pages_v_blocks_widget_type" ADD VALUE 'droplabs';
  ALTER TYPE "payload"."enum__pages_v_version_key" ADD VALUE 'booking';
  ALTER TYPE "payload"."enum__pages_v_version_key" ADD VALUE 'offer';
  CREATE TABLE "payload"."documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"source_path" varchar,
  	"_objectkey" varchar,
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
  
  ALTER TABLE "payload"."pages" ADD COLUMN "pdf_pl_id" integer;
  ALTER TABLE "payload"."pages" ADD COLUMN "pdf_other_id" integer;
  ALTER TABLE "payload"."_pages_v" ADD COLUMN "version_pdf_pl_id" integer;
  ALTER TABLE "payload"."_pages_v" ADD COLUMN "version_pdf_other_id" integer;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD COLUMN "documents_id" integer;
  CREATE INDEX "documents_source_path_idx" ON "payload"."documents" USING btree ("source_path");
  CREATE INDEX "documents_updated_at_idx" ON "payload"."documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "payload"."documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "payload"."documents" USING btree ("filename");
  ALTER TABLE "payload"."pages" ADD CONSTRAINT "pages_pdf_pl_id_documents_id_fk" FOREIGN KEY ("pdf_pl_id") REFERENCES "payload"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."pages" ADD CONSTRAINT "pages_pdf_other_id_documents_id_fk" FOREIGN KEY ("pdf_other_id") REFERENCES "payload"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_version_pdf_pl_id_documents_id_fk" FOREIGN KEY ("version_pdf_pl_id") REFERENCES "payload"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_pages_v" ADD CONSTRAINT "_pages_v_version_pdf_other_id_documents_id_fk" FOREIGN KEY ("version_pdf_other_id") REFERENCES "payload"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "payload"."documents"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_pdf_pl_idx" ON "payload"."pages" USING btree ("pdf_pl_id");
  CREATE INDEX "pages_pdf_other_idx" ON "payload"."pages" USING btree ("pdf_other_id");
  CREATE INDEX "_pages_v_version_version_pdf_pl_idx" ON "payload"."_pages_v" USING btree ("version_pdf_pl_id");
  CREATE INDEX "_pages_v_version_version_pdf_other_idx" ON "payload"."_pages_v" USING btree ("version_pdf_other_id");
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("documents_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload"."documents" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload"."documents" CASCADE;
  ALTER TABLE "payload"."pages" DROP CONSTRAINT "pages_pdf_pl_id_documents_id_fk";
  
  ALTER TABLE "payload"."pages" DROP CONSTRAINT "pages_pdf_other_id_documents_id_fk";
  
  ALTER TABLE "payload"."_pages_v" DROP CONSTRAINT "_pages_v_version_pdf_pl_id_documents_id_fk";
  
  ALTER TABLE "payload"."_pages_v" DROP CONSTRAINT "_pages_v_version_pdf_other_id_documents_id_fk";
  
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_documents_fk";
  
  ALTER TABLE "payload"."trips_blocks_widget" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "payload"."enum_trips_blocks_widget_type";
  CREATE TYPE "payload"."enum_trips_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  ALTER TABLE "payload"."trips_blocks_widget" ALTER COLUMN "type" SET DATA TYPE "payload"."enum_trips_blocks_widget_type" USING "type"::"payload"."enum_trips_blocks_widget_type";
  ALTER TABLE "payload"."_trips_v_blocks_widget" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "payload"."enum__trips_v_blocks_widget_type";
  CREATE TYPE "payload"."enum__trips_v_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  ALTER TABLE "payload"."_trips_v_blocks_widget" ALTER COLUMN "type" SET DATA TYPE "payload"."enum__trips_v_blocks_widget_type" USING "type"::"payload"."enum__trips_v_blocks_widget_type";
  ALTER TABLE "payload"."pages_blocks_widget" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "payload"."enum_pages_blocks_widget_type";
  CREATE TYPE "payload"."enum_pages_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  ALTER TABLE "payload"."pages_blocks_widget" ALTER COLUMN "type" SET DATA TYPE "payload"."enum_pages_blocks_widget_type" USING "type"::"payload"."enum_pages_blocks_widget_type";
  ALTER TABLE "payload"."pages" ALTER COLUMN "key" SET DATA TYPE text;
  DROP TYPE "payload"."enum_pages_key";
  CREATE TYPE "payload"."enum_pages_key" AS ENUM('transport', 'morskieOkoTransport', 'stops', 'kasprowy', 'tripsList', 'sleighsList', 'attractions', 'dunajecFacts', 'partners');
  ALTER TABLE "payload"."pages" ALTER COLUMN "key" SET DATA TYPE "payload"."enum_pages_key" USING "key"::"payload"."enum_pages_key";
  ALTER TABLE "payload"."_pages_v_blocks_widget" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "payload"."enum__pages_v_blocks_widget_type";
  CREATE TYPE "payload"."enum__pages_v_blocks_widget_type" AS ENUM('slovakia', 'majer', 'funfact', 'tatryZakopane', 'instagram');
  ALTER TABLE "payload"."_pages_v_blocks_widget" ALTER COLUMN "type" SET DATA TYPE "payload"."enum__pages_v_blocks_widget_type" USING "type"::"payload"."enum__pages_v_blocks_widget_type";
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_key" SET DATA TYPE text;
  DROP TYPE "payload"."enum__pages_v_version_key";
  CREATE TYPE "payload"."enum__pages_v_version_key" AS ENUM('transport', 'morskieOkoTransport', 'stops', 'kasprowy', 'tripsList', 'sleighsList', 'attractions', 'dunajecFacts', 'partners');
  ALTER TABLE "payload"."_pages_v" ALTER COLUMN "version_key" SET DATA TYPE "payload"."enum__pages_v_version_key" USING "version_key"::"payload"."enum__pages_v_version_key";
  DROP INDEX "payload"."pages_pdf_pl_idx";
  DROP INDEX "payload"."pages_pdf_other_idx";
  DROP INDEX "payload"."_pages_v_version_version_pdf_pl_idx";
  DROP INDEX "payload"."_pages_v_version_version_pdf_other_idx";
  DROP INDEX "payload"."payload_locked_documents_rels_documents_id_idx";
  ALTER TABLE "payload"."pages" DROP COLUMN "pdf_pl_id";
  ALTER TABLE "payload"."pages" DROP COLUMN "pdf_other_id";
  ALTER TABLE "payload"."_pages_v" DROP COLUMN "version_pdf_pl_id";
  ALTER TABLE "payload"."_pages_v" DROP COLUMN "version_pdf_other_id";
  ALTER TABLE "payload"."payload_locked_documents_rels" DROP COLUMN "documents_id";`)
}

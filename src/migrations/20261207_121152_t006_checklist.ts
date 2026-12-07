import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_checklist_questions_good_answer" AS ENUM('yes', 'no');
  CREATE TABLE "checklist_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"why" varchar NOT NULL,
  	"good_answer" "enum_checklist_questions_good_answer" DEFAULT 'yes' NOT NULL,
  	"flag_text" varchar NOT NULL
  );
  
  CREATE TABLE "checklist" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro_badge" varchar NOT NULL,
  	"intro_heading" varchar NOT NULL,
  	"intro_heading_accent" varchar NOT NULL,
  	"intro_text" varchar NOT NULL,
  	"result_tone_none" varchar NOT NULL,
  	"result_tone_clear" varchar NOT NULL,
  	"result_tone_some" varchar NOT NULL,
  	"result_tone_many" varchar NOT NULL,
  	"result_headline_clear" varchar NOT NULL,
  	"result_headline_flags" varchar NOT NULL,
  	"result_quick_package_id" integer,
  	"result_quick_why" varchar NOT NULL,
  	"result_full_package_id" integer,
  	"result_full_why" varchar NOT NULL,
  	"result_contact_label" varchar NOT NULL,
  	"result_contact_hint" varchar NOT NULL,
  	"result_send_label" varchar NOT NULL,
  	"result_order_label" varchar NOT NULL,
  	"result_sent_title" varchar NOT NULL,
  	"result_sent_text" varchar NOT NULL,
  	"result_disclaimer" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "checklist_questions" ADD CONSTRAINT "checklist_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."checklist"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "checklist" ADD CONSTRAINT "checklist_result_quick_package_id_packages_id_fk" FOREIGN KEY ("result_quick_package_id") REFERENCES "public"."packages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "checklist" ADD CONSTRAINT "checklist_result_full_package_id_packages_id_fk" FOREIGN KEY ("result_full_package_id") REFERENCES "public"."packages"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "checklist_questions_order_idx" ON "checklist_questions" USING btree ("_order");
  CREATE INDEX "checklist_questions_parent_id_idx" ON "checklist_questions" USING btree ("_parent_id");
  CREATE INDEX "checklist_result_result_quick_package_idx" ON "checklist" USING btree ("result_quick_package_id");
  CREATE INDEX "checklist_result_result_full_package_idx" ON "checklist" USING btree ("result_full_package_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "checklist_questions" CASCADE;
  DROP TABLE "checklist" CASCADE;
  DROP TYPE "public"."enum_checklist_questions_good_answer";`)
}

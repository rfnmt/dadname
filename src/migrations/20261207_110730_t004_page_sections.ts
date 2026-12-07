import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" ADD COLUMN "card_label" varchar;
  ALTER TABLE "services" ADD COLUMN "hero_title_accent" varchar;
  ALTER TABLE "services" ADD COLUMN "hero_primary_label" varchar;
  ALTER TABLE "services" ADD COLUMN "hero_primary_href" varchar;
  ALTER TABLE "services" ADD COLUMN "hero_secondary_label" varchar;
  ALTER TABLE "services" ADD COLUMN "hero_secondary_href" varchar;
  ALTER TABLE "services" ADD COLUMN "checks_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "audiences_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "packages_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "packages_intro" varchar;
  ALTER TABLE "services" ADD COLUMN "packages_order_label" varchar;
  ALTER TABLE "services" ADD COLUMN "packages_notice_title" varchar;
  ALTER TABLE "services" ADD COLUMN "packages_notice_text" varchar;
  ALTER TABLE "services" ADD COLUMN "sample_show" boolean DEFAULT false;
  ALTER TABLE "services" ADD COLUMN "sample_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "sample_intro" varchar;
  ALTER TABLE "services" ADD COLUMN "sample_button_label" varchar;
  ALTER TABLE "services" ADD COLUMN "sample_button_href" varchar;
  ALTER TABLE "services" ADD COLUMN "steps_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "steps_notice_title" varchar;
  ALTER TABLE "services" ADD COLUMN "steps_notice_text" varchar;
  ALTER TABLE "services" ADD COLUMN "faq_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "cta_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "cta_intro" varchar;
  ALTER TABLE "services" ADD COLUMN "cta_primary_label" varchar;
  ALTER TABLE "services" ADD COLUMN "cta_primary_href" varchar;
  ALTER TABLE "services" ADD COLUMN "cta_secondary_label" varchar;
  ALTER TABLE "services" ADD COLUMN "cta_secondary_href" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_intro" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_topics_label" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_contact_label" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_submit_label" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_success_title" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_success_text" varchar;
  ALTER TABLE "services" ADD COLUMN "waitlist_reset_label" varchar;
  ALTER TABLE "services" ADD COLUMN "other_services_heading" varchar;
  ALTER TABLE "services" ADD COLUMN "other_services_notice_title" varchar;
  ALTER TABLE "services" ADD COLUMN "other_services_notice_text" varchar;
  ALTER TABLE "home_page" ADD COLUMN "hero_title_end" varchar;
  ALTER TABLE "home_page" ADD COLUMN "hero_primary_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "hero_primary_href" varchar;
  ALTER TABLE "home_page" ADD COLUMN "hero_secondary_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "hero_secondary_href" varchar;
  ALTER TABLE "home_page" ADD COLUMN "services_waitlist_link_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "services_waitlist_link_href" varchar;
  ALTER TABLE "home_page" ADD COLUMN "focus_service_id" integer;
  ALTER TABLE "home_page" ADD COLUMN "focus_heading_accent" varchar;
  ALTER TABLE "home_page" ADD COLUMN "focus_primary_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "focus_primary_href" varchar;
  ALTER TABLE "home_page" ADD COLUMN "focus_secondary_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "focus_secondary_href" varchar;
  ALTER TABLE "home_page" ADD COLUMN "guides_all_link_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "guides_all_link_href" varchar;
  ALTER TABLE "home_page" ADD COLUMN "cta_primary_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "cta_primary_href" varchar;
  ALTER TABLE "home_page" ADD COLUMN "cta_secondary_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "cta_secondary_href" varchar;
  ALTER TABLE "footer" ADD COLUMN "contact_title" varchar;
  ALTER TABLE "footer" ADD COLUMN "copyright" varchar;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_focus_service_id_services_id_fk" FOREIGN KEY ("focus_service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_page_focus_focus_service_idx" ON "home_page" USING btree ("focus_service_id");
  -- Keep an editor's waitlist link text: the old label moves into the new link group.
  UPDATE "home_page" SET "services_waitlist_link_label" = "services_waitlist_label";
  ALTER TABLE "home_page" DROP COLUMN "services_waitlist_label";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page" DROP CONSTRAINT "home_page_focus_service_id_services_id_fk";
  
  DROP INDEX "home_page_focus_focus_service_idx";
  ALTER TABLE "home_page" ADD COLUMN "services_waitlist_label" varchar;
  UPDATE "home_page" SET "services_waitlist_label" = "services_waitlist_link_label";
  ALTER TABLE "services" DROP COLUMN "card_label";
  ALTER TABLE "services" DROP COLUMN "hero_title_accent";
  ALTER TABLE "services" DROP COLUMN "hero_primary_label";
  ALTER TABLE "services" DROP COLUMN "hero_primary_href";
  ALTER TABLE "services" DROP COLUMN "hero_secondary_label";
  ALTER TABLE "services" DROP COLUMN "hero_secondary_href";
  ALTER TABLE "services" DROP COLUMN "checks_heading";
  ALTER TABLE "services" DROP COLUMN "audiences_heading";
  ALTER TABLE "services" DROP COLUMN "packages_heading";
  ALTER TABLE "services" DROP COLUMN "packages_intro";
  ALTER TABLE "services" DROP COLUMN "packages_order_label";
  ALTER TABLE "services" DROP COLUMN "packages_notice_title";
  ALTER TABLE "services" DROP COLUMN "packages_notice_text";
  ALTER TABLE "services" DROP COLUMN "sample_show";
  ALTER TABLE "services" DROP COLUMN "sample_heading";
  ALTER TABLE "services" DROP COLUMN "sample_intro";
  ALTER TABLE "services" DROP COLUMN "sample_button_label";
  ALTER TABLE "services" DROP COLUMN "sample_button_href";
  ALTER TABLE "services" DROP COLUMN "steps_heading";
  ALTER TABLE "services" DROP COLUMN "steps_notice_title";
  ALTER TABLE "services" DROP COLUMN "steps_notice_text";
  ALTER TABLE "services" DROP COLUMN "faq_heading";
  ALTER TABLE "services" DROP COLUMN "cta_heading";
  ALTER TABLE "services" DROP COLUMN "cta_intro";
  ALTER TABLE "services" DROP COLUMN "cta_primary_label";
  ALTER TABLE "services" DROP COLUMN "cta_primary_href";
  ALTER TABLE "services" DROP COLUMN "cta_secondary_label";
  ALTER TABLE "services" DROP COLUMN "cta_secondary_href";
  ALTER TABLE "services" DROP COLUMN "waitlist_heading";
  ALTER TABLE "services" DROP COLUMN "waitlist_intro";
  ALTER TABLE "services" DROP COLUMN "waitlist_topics_label";
  ALTER TABLE "services" DROP COLUMN "waitlist_contact_label";
  ALTER TABLE "services" DROP COLUMN "waitlist_submit_label";
  ALTER TABLE "services" DROP COLUMN "waitlist_success_title";
  ALTER TABLE "services" DROP COLUMN "waitlist_success_text";
  ALTER TABLE "services" DROP COLUMN "waitlist_reset_label";
  ALTER TABLE "services" DROP COLUMN "other_services_heading";
  ALTER TABLE "services" DROP COLUMN "other_services_notice_title";
  ALTER TABLE "services" DROP COLUMN "other_services_notice_text";
  ALTER TABLE "home_page" DROP COLUMN "hero_title_end";
  ALTER TABLE "home_page" DROP COLUMN "hero_primary_label";
  ALTER TABLE "home_page" DROP COLUMN "hero_primary_href";
  ALTER TABLE "home_page" DROP COLUMN "hero_secondary_label";
  ALTER TABLE "home_page" DROP COLUMN "hero_secondary_href";
  ALTER TABLE "home_page" DROP COLUMN "services_waitlist_link_label";
  ALTER TABLE "home_page" DROP COLUMN "services_waitlist_link_href";
  ALTER TABLE "home_page" DROP COLUMN "focus_service_id";
  ALTER TABLE "home_page" DROP COLUMN "focus_heading_accent";
  ALTER TABLE "home_page" DROP COLUMN "focus_primary_label";
  ALTER TABLE "home_page" DROP COLUMN "focus_primary_href";
  ALTER TABLE "home_page" DROP COLUMN "focus_secondary_label";
  ALTER TABLE "home_page" DROP COLUMN "focus_secondary_href";
  ALTER TABLE "home_page" DROP COLUMN "guides_all_link_label";
  ALTER TABLE "home_page" DROP COLUMN "guides_all_link_href";
  ALTER TABLE "home_page" DROP COLUMN "cta_primary_label";
  ALTER TABLE "home_page" DROP COLUMN "cta_primary_href";
  ALTER TABLE "home_page" DROP COLUMN "cta_secondary_label";
  ALTER TABLE "home_page" DROP COLUMN "cta_secondary_href";
  ALTER TABLE "footer" DROP COLUMN "contact_title";
  ALTER TABLE "footer" DROP COLUMN "copyright";`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_leads_alert_status" AS ENUM('sent-telegram', 'sent-email', 'failed');
  ALTER TABLE "leads" ADD COLUMN "alert_status" "enum_leads_alert_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leads" DROP COLUMN "alert_status";
  DROP TYPE "public"."enum_leads_alert_status";`)
}

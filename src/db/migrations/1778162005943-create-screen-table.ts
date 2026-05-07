import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateScreenTable1778162005943 implements MigrationInterface {
    name = 'CreateScreenTable1778162005943'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "screens" ("id" varchar PRIMARY KEY NOT NULL, "name" varchar NOT NULL, "label" varchar NOT NULL, "route" varchar NOT NULL, "icon" varchar, "order" integer NOT NULL DEFAULT (0), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "deletedAt" datetime, "parentId" varchar)`);
        await queryRunner.query(`CREATE TABLE "screen_permissions" ("screen_id" varchar NOT NULL, "permission_id" varchar NOT NULL, PRIMARY KEY ("screen_id", "permission_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_c426bf7ff2fceac9f0201c306b" ON "screen_permissions" ("screen_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_82240198155a1dedd02becb5af" ON "screen_permissions" ("permission_id") `);
        await queryRunner.query(`CREATE TABLE "temporary_screens" ("id" varchar PRIMARY KEY NOT NULL, "name" varchar NOT NULL, "label" varchar NOT NULL, "route" varchar NOT NULL, "icon" varchar, "order" integer NOT NULL DEFAULT (0), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "deletedAt" datetime, "parentId" varchar, CONSTRAINT "FK_2d61f744ddb9476396beb526619" FOREIGN KEY ("parentId") REFERENCES "screens" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_screens"("id", "name", "label", "route", "icon", "order", "createdAt", "updatedAt", "deletedAt", "parentId") SELECT "id", "name", "label", "route", "icon", "order", "createdAt", "updatedAt", "deletedAt", "parentId" FROM "screens"`);
        await queryRunner.query(`DROP TABLE "screens"`);
        await queryRunner.query(`ALTER TABLE "temporary_screens" RENAME TO "screens"`);
        await queryRunner.query(`DROP INDEX "IDX_c426bf7ff2fceac9f0201c306b"`);
        await queryRunner.query(`DROP INDEX "IDX_82240198155a1dedd02becb5af"`);
        await queryRunner.query(`CREATE TABLE "temporary_screen_permissions" ("screen_id" varchar NOT NULL, "permission_id" varchar NOT NULL, CONSTRAINT "FK_c426bf7ff2fceac9f0201c306b6" FOREIGN KEY ("screen_id") REFERENCES "screens" ("id") ON DELETE CASCADE ON UPDATE CASCADE, CONSTRAINT "FK_82240198155a1dedd02becb5af7" FOREIGN KEY ("permission_id") REFERENCES "permissions" ("id") ON DELETE CASCADE ON UPDATE CASCADE, PRIMARY KEY ("screen_id", "permission_id"))`);
        await queryRunner.query(`INSERT INTO "temporary_screen_permissions"("screen_id", "permission_id") SELECT "screen_id", "permission_id" FROM "screen_permissions"`);
        await queryRunner.query(`DROP TABLE "screen_permissions"`);
        await queryRunner.query(`ALTER TABLE "temporary_screen_permissions" RENAME TO "screen_permissions"`);
        await queryRunner.query(`CREATE INDEX "IDX_c426bf7ff2fceac9f0201c306b" ON "screen_permissions" ("screen_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_82240198155a1dedd02becb5af" ON "screen_permissions" ("permission_id") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_82240198155a1dedd02becb5af"`);
        await queryRunner.query(`DROP INDEX "IDX_c426bf7ff2fceac9f0201c306b"`);
        await queryRunner.query(`ALTER TABLE "screen_permissions" RENAME TO "temporary_screen_permissions"`);
        await queryRunner.query(`CREATE TABLE "screen_permissions" ("screen_id" varchar NOT NULL, "permission_id" varchar NOT NULL, PRIMARY KEY ("screen_id", "permission_id"))`);
        await queryRunner.query(`INSERT INTO "screen_permissions"("screen_id", "permission_id") SELECT "screen_id", "permission_id" FROM "temporary_screen_permissions"`);
        await queryRunner.query(`DROP TABLE "temporary_screen_permissions"`);
        await queryRunner.query(`CREATE INDEX "IDX_82240198155a1dedd02becb5af" ON "screen_permissions" ("permission_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_c426bf7ff2fceac9f0201c306b" ON "screen_permissions" ("screen_id") `);
        await queryRunner.query(`ALTER TABLE "screens" RENAME TO "temporary_screens"`);
        await queryRunner.query(`CREATE TABLE "screens" ("id" varchar PRIMARY KEY NOT NULL, "name" varchar NOT NULL, "label" varchar NOT NULL, "route" varchar NOT NULL, "icon" varchar, "order" integer NOT NULL DEFAULT (0), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "deletedAt" datetime, "parentId" varchar)`);
        await queryRunner.query(`INSERT INTO "screens"("id", "name", "label", "route", "icon", "order", "createdAt", "updatedAt", "deletedAt", "parentId") SELECT "id", "name", "label", "route", "icon", "order", "createdAt", "updatedAt", "deletedAt", "parentId" FROM "temporary_screens"`);
        await queryRunner.query(`DROP TABLE "temporary_screens"`);
        await queryRunner.query(`DROP INDEX "IDX_82240198155a1dedd02becb5af"`);
        await queryRunner.query(`DROP INDEX "IDX_c426bf7ff2fceac9f0201c306b"`);
        await queryRunner.query(`DROP TABLE "screen_permissions"`);
        await queryRunner.query(`DROP TABLE "screens"`);
    }

}

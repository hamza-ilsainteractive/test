import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUsers1700000000001 implements MigrationInterface {
  name = 'CreateUsers1700000000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
    await queryRunner.query(`CREATE TABLE IF NOT EXISTS "auth"."users" (
      "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
      "uid" varchar NOT NULL UNIQUE,
      "roles" varchar[] NOT NULL DEFAULT ARRAY[]::varchar[],
      "disabled_roles" varchar[] NOT NULL DEFAULT ARRAY[]::varchar[],
      "email" varchar NULL,
      "created_at" TIMESTAMP NOT NULL DEFAULT now(),
      "updated_at" TIMESTAMP NOT NULL DEFAULT now()
    )`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS "auth"."users"');
  }
}



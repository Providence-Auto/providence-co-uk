-- Where a car was built, and what it weighs fully loaded.
--
-- specdossier."builtIn"        the factory's country, when it differs from the
--                              country we export the car from. The Patrol Y63
--                              is built in Japan and exported from Australia,
--                              and "countryOfOrigin" holds only the second.
--                              Empty means "not stated": the car page keeps its
--                              single Origin row. Never used for tax copy.
--
-- specdossier."grossWeightKg"  maximum authorised mass in kilograms. Above
--                              3,500 the UK option on the car page carries a
--                              licence note (src/lib/uk-licence.ts). NULL means
--                              not recorded, and shows nothing.
--
-- ADD COLUMN IF NOT EXISTS, so this is safe to apply twice and safe to apply
-- ahead of the deploy. Apply with scripts/apply-built-in-weight-columns.mjs
-- (the drizzle migrator is unusable — see 0002_loving_sprite.sql).
ALTER TABLE "specdossier" ADD COLUMN IF NOT EXISTS "builtIn" text DEFAULT '' NOT NULL;
ALTER TABLE "specdossier" ADD COLUMN IF NOT EXISTS "grossWeightKg" integer;

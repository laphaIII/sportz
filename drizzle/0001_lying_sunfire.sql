ALTER TABLE "commentary"
  ALTER COLUMN "tags" SET DATA TYPE text[]
  USING CASE
    WHEN "tags" IS NULL THEN NULL
    ELSE ARRAY["tags"]
  END;
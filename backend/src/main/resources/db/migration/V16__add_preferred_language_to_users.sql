SET @column_exists = (
    SELECT COUNT(*)
    FROM information_schema.columns
    WHERE table_schema = DATABASE()
      AND table_name = 'users'
      AND column_name = 'preferred_language'
);

SET @migration_sql = IF(
    @column_exists = 0,
    'ALTER TABLE users ADD COLUMN preferred_language VARCHAR(20) NOT NULL DEFAULT ''English''',
    'SELECT 1'
);

PREPARE yatraindia_stmt FROM @migration_sql;
EXECUTE yatraindia_stmt;
DEALLOCATE PREPARE yatraindia_stmt;
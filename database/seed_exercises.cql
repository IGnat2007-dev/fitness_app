USE fitness_app;

INSERT INTO exercises (bucket, name) VALUES ('all', 'Приседания со штангой');
INSERT INTO exercises (bucket, name) VALUES ('all', 'Жим лежа');
INSERT INTO exercises (bucket, name) VALUES ('all', 'Подтягивания');
INSERT INTO exercises (bucket, name) VALUES ('all', 'Становая тяга');
INSERT INTO exercises (bucket, name) VALUES ('all', 'Отжимания на брусьях');
INSERT INTO exercises (bucket, name) VALUES ('all','Жим под наклоном');
INSERT INTO exercises (bucket, name) VALUES ('all','Штанга на бицепс');
INSERT INTO exercises (bucket, name) VALUES ('all','Отжимания с хлопком');
INSERT INTO exercises (bucket, name) VALUES ('all','Алмазные отжимания');



-- ... docker cp ./database/seed_exercises.cql cassandra-for-exercises:/tmp/seed_exercises.cql
-- ... docker exec -it cassandra-for-exercises cqlsh -f /tmp/seed_exercises.cql
-- ... добавьте остальные 45 упражнений по аналогии

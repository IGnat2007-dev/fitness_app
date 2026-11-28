import client from "./cassandra.js"

const queries=[ 
`CREATE TABLE IF NOT EXISTS fitness_app.exercises (
    bucket text,
    name text,
    PRIMARY KEY((bucket),name)
) WITH CLUSTERING ORDER BY (name ASC);`,

`CREATE TABLE IF NOT EXISTS fitness_app.workout_logs (
    exercise_name text,      
    workout_date date,
    set_id timeuuid,
    weight decimal,
    reps int,      
    PRIMARY KEY ((exercise_name), workout_date, set_id)
) WITH CLUSTERING ORDER BY (workout_date DESC, set_id ASC);`
];

async function initDatabase() {
    try{
        for(const query of queries){
            await client.execute(query)
        }
        console.log("ALL TABLES CREATED SUCCESSFULLY")
    }catch(err){
        console.log('ERROR WITH CREATING TABLES:'+err)
    }finally{
        await client.shutdown();
    }
}

initDatabase()
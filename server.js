import client from './database/cassandra.js';
import cassandra from 'cassandra-driver';

import express from 'express'
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import workoutsRouter from './routes/workouts.route.js';

const app=express();
const PORT = 3000;

const filename=fileURLToPath(import.meta.url);
const dirname=path.join(filename,'../');

app.use(express.static(path.join(dirname,'public')));
app.use(express.json());

app.use('/api/workouts',workoutsRouter);

const getExercisesList=async()=>{
    try{
        const query = `SELECT name FROM fitness_app.exercises WHERE bucket='all'`
        const res =await client.execute(query);
        
        const exercises=res.rows.map(row=>row.name);
        
        return exercises;
    }catch(err){
        console.log('Error getting exercises '+err)
    }
}

app.get('/api/get-exercises',async(req,res)=>{
    const exercises=await getExercisesList();

    res.status(200).json(exercises)
});

app.listen(PORT,()=>{
    console.log(`server is running at adress http://localhost:${PORT}/`)
    
})
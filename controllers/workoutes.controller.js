import client from "../database/cassandra.js";
import cassandra from 'cassandra-driver'

export const getWorkouts=async(req,res,next)=>{
    try{
        const query=`SELECT * FROM fitness_app.workout_logs`

        const result=await client.execute(query);

        const workouts=result.rows.map(row=>({
            exercise:row.exercise_name,
            weight:row.weight ? row.weight.toNumber():0,
            reps:row.reps,
            date:row.workout_date.toString(),
            id:row.set_id.toString()
        }));
        
        res.status(200).json(workouts);
    }catch(err){
        console.log('Ошибка получения подходов:', err);
        
    }
};

export const saveWorkouts=async(req,res,next)=>{
    try{
        const {exercise,weight,reps}=await req.body;

        if(!exercise || !reps){
            console.log('ERROR')
            return res.status(400).json({ error: 'Не все поля получены' });
        }

        const id=cassandra.types.TimeUuid.now();
        const date=new Date().toISOString().split('T')[0];
        const query=`INSERT INTO fitness_app.workout_logs (workout_date,set_id,exercise_name,weight,reps) VALUES(?,?,?,?,?)`;

        await client.execute(
            query,
            [date,id,exercise,weight,reps],
            {prepare:true}
        );
        console.log('Exercise saved successfully')
        res.status(201).json(
            {
            id:id.toString(),
            date,
            exercise,
            weight,
            reps
            },
        );

    }catch(err){
        console.log("Не удалось сохранить данные на Сервере "+err)
        res.status(500)
    }
};

export const deleteExercise=async(req,res)=>{
    try{
        const {id,exercise_name,date}=await req.body;
    
        const query=`DELETE FROM fitness_app.workout_logs WHERE exercise_name=? AND set_id=? AND workout_date=?`
    
        await client.execute(query,[exercise_name,id,date],{prepare:true});

        console.log('Exercise deleted successfully')
        res.status(200).json({message:'Deleted'})
    }catch(err){
        console.log("Ошибка удаления данных на сервере: ",err)
    }
};
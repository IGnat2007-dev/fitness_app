import './ExerciseTable.css'

import { BiTrash } from "react-icons/bi";

export default function ExerciseTable({workouts,item,onDelete}) {  

  const deleteExercise=async(id,exercise_name,date)=>{
    try{
      const res=await fetch('/api/workouts/',{
        method:'DELETE',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify({id,exercise_name,date})
      });

      if(!res.ok){
        console.log('Ошибка удаления на фронтенде: '); return res
      }

      onDelete(id)
      console.log('DELETE SUCCESSFULLY');
    }catch(err){
      console.log("Ошибка удаления упражнения на фронтенде: ",err)
    }
  }

  return (
    <div className="workout-card">
        <div className="workout-title">{item.exercise}</div>

        <div className="workout-stat">
            <span className="stat-label">Вес</span>
            <span className="stat-value">{item.weight} кг</span>
        </div>

        <div className="workout-stat">
            <span className="stat-label">Повторения</span>
            <span className="stat-value">{item.reps}</span>
        </div>

        <div className="workout-stat">
            <span className="stat-label">Дата</span>
            <span className="stat-value">{item.date}</span>
        </div>

        <button
            className="deleteButton"
            onClick={() => deleteExercise(item.id, item.exercise, item.date)}
        >
            <BiTrash size={20} />
        </button>
    </div>
  );
}


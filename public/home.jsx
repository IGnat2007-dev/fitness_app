import './home.css'

import { useState,useEffect } from 'react';
import ExercisesModel from '../components/ExercisesModel';
import OptionsModel from '../components/OptionsModel.jsx';
import ExerciseTable from '../components/ExerciseTable.jsx';


function Home() {
  
  const [exercises,setExercises]=useState();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [workouts, setWorkouts] = useState([]);

  useEffect(()=>{
    const fetchExercises=async()=>{
        try{
            const responce=await fetch ('/api/get-exercises');

            if(!responce.ok){
                throw new Error('Ошибка при загрузке упражнений');
            }

            const data=await responce.json();

            setExercises(Array.isArray(data)?data:[]);
        }catch(err){
            console.log('Oшбка '+err)
        }
    };

    const fetchWorkouts=async()=>{
      try{
        const res=await fetch('/api/workouts/');

        if(!res.ok)throw new Error('ОШибка при загрузке подходов');

        const data=await res.json()

        console.log(data)
        setWorkouts(data);

      }catch(err){
        console.log('Ошибка получения подходов на фронтенде: '+err);
      }

    };

    fetchWorkouts();
    fetchExercises();

  },[]);

  // Функция добавления упражнения из модального окна
  const handleSelectExercise = async (setData)=>{
    try{

      const response= await fetch('/api/workouts/',{
        method:'POST',
        headers:{'Content-Type':'application/json',},
        body:JSON.stringify(setData)
      });
  
      if(!response.ok)throw new Error("Не удалось сохранить упражнение ОШИБКА:");

      const savedWorkout=await response.json();

      setWorkouts((prev)=>[savedWorkout,...prev]);
  
      setIsModalOpen(false);

    }catch(err){
      console.log("Данные не получены ОШИБКА: "+err)
    }
  };

  const handleDeleteWorkout=(deletedId)=>{
    setWorkouts((prev)=>prev.filter((workout)=>workout.id!==deletedId));
  }

  return (
    <div className='main'>
      <h1>Моя тренировка</h1>
      
      <button onClick={() => setIsModalOpen(true)}>
        Добавить упражнение
      </button>

      <button onClick={()=>{
        console.log(Number.isInteger(49))
      }}>
        ONCLICK
      </button>

      {/* Список уже добавленных упражнений */}
      <ul>
        {workouts.map((item) => (
            <ExerciseTable style={{background:'rgba(0, 0, 0, 0.93)'}}
            key={item.id}
            workouts={workouts}
            item={item}
            onDelete={handleDeleteWorkout}
            />
        ))}
      </ul>


      {isModalOpen && 
        <ExercisesModel 
        onClose={()=>setIsModalOpen(false)}
        onSelect={handleSelectExercise}
        exercises={exercises}
        />
      }
    </div>
  );
}

export default Home;
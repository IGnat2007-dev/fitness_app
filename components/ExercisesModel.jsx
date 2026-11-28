import './ExercisesModel.css'

import { useState,useEffect } from 'react'

function ExerciseItem({exercise,onSelect}){

    const [weight,setWeight]=useState('');
    const [reps,setReps]=useState('');
    
    const handleSave=()=>{
        if(!weight || !reps){
            return alert('Введи данные')
        }

        onSelect({
            exercise,
            weight:Number(weight),
            reps:Number(reps),
        });

        setWeight('');
        setReps('');
    };

    return(
        <>
        <details key={exercise} style={{ marginBottom: '4px' }}>
            <summary 
                style={{ width: '100%', padding: '8px', cursor: 'pointer' }}>
                {exercise}
            </summary>
            <div className='options'>
                <input 
                    type='text'
                    inputMode='numeric' 
                    placeholder='Вес (кг)'
                    value={weight}
                    onChange={(e)=>{
                        if(e.target.value>=0 && e.target.value<=150){
                            setWeight(e.target.value)
                        }
                    }}
                />
                <p className='error'></p>
                <input 
                    type='text'
                    inputMode='numeric' 
                    placeholder='Кол. повторений'
                    value={reps}
                    onChange={(e)=>{
                        if(
                            e.target.value>=0 && 
                            e.target.value<=1000){
                            setReps(e.target.value)
                        }
                    }}
                />
                <p className='error'></p>

                <button type='button' onClick={handleSave}>Сохранить</button>
                
            </div>
        </details>
        </>
    )
}

export default function ExercisesModel({onClose,onSelect,exercises=[]}){


    const AVAILABLE_EXERCISES=exercises;

    return (
        <div className="overlay" onClick={onClose}>
            {/* stopPropagation нужен, чтобы клик по самому окну не закрывал его */}
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h3>Выберите упражнение</h3>
                
                <ul style={{ listStyle: 'none', padding: 0 }}>
                {AVAILABLE_EXERCISES.map((exercise) => (
                    <ExerciseItem key={exercise}
                    exercise={exercise}
                    onSelect={onSelect}/>
                ))}
                </ul>

                <button onClick={onClose}>Закрыть</button>
            </div>
        </div>
    )
}
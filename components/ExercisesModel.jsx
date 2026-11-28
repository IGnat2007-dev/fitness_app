import './ExercisesModel.css'

import { useState,useEffect } from 'react'

function ExerciseItem({exercise,onSelect}){

    const [weight,setWeight]=useState('');
    const [reps,setReps]=useState('');
    const [weightNote,setWeightNote]=useState('')
    
    const handleSave=()=>{
        if (!reps){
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

    const handleWeightChange=(e)=>{
        const val=e.target.value;

        if(val===''){
            setWeight('');
            return;
        }
        const cleanVal = val.replace(/^0+(?=\d)/, '');
        //Регулярное выразение пропускает только цифры и до 2 знаков после точки
        if (/^\d{0,3}(\.\d{0,1})?$/.test(cleanVal) && Number(cleanVal) <= 150) {
            setWeight(cleanVal);
        }
    };

    const handleRepsChange=(e)=>{
        const val=e.target.value;

        if(val===''){
            setReps('');
            return;
        }
        if (/^[1-9]\d{0,2}$/.test(val) && Number(val) <= 100) {
            setReps(val);
        }
    };

    return(
        <>
        <details name="faq" key={exercise} style={{ marginBottom: '4px' }}>
            <summary 
                style={{ width: '100%', padding: '8px', cursor: 'pointer' }}>
                {exercise}
            </summary>
            <div className='options'>
                <input 
                    type='text'
                    inputMode='decimal' 
                    placeholder='Вес (кг)'
                    value={weight}
                    onChange={(e)=>{
                        handleWeightChange(e)
                    }}
                />

                 <h5>! Число от 0 до 150 без лишего (12.5) допускается</h5>

                <input 
                    type='text'
                    inputMode='decimal' 
                    placeholder='Кол. повторений'
                    value={reps}
                    onChange={(e)=>{
                        handleRepsChange(e)
                    }}
                />
                <h5>! Целое число от 1 до 100</h5>

                <button type='button' onClick={handleSave}>Сохранить</button>
                
            </div>
        </details>
        </>
    )
}

export default function ExercisesModel({onClose,onSelect,exercises=[]}){

    const [searchWord,setSearchWord]=useState('')

    const AVAILABLE_EXERCISES=exercises;
    const filteredExercises=AVAILABLE_EXERCISES.filter((exercise)=>{
        if(searchWord!==''){
            let length=searchWord.length
            for(let i =0;i<=length;i++){
                return exercise.charAt(i).toLowerCase()===searchWord.charAt(i).toLowerCase();
            }
        }
        return AVAILABLE_EXERCISES
    });

    return (
        <div className="overlay" onClick={onClose}>
            {/* stopPropagation нужен, чтобы клик по самому окну не закрывал его */}
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h3>Выберите упражнение</h3>
                
                <input type="text" placeholder='search' 
                onChange={(e)=>{
                    setSearchWord(e.target.value)
                    
                }}/>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                {filteredExercises.map((exercise) => (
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
import './OptionsModel.css'

export default function OptionsModel({onClose}){
    return (
        <div className='overlay' onClick={onClose}>
            <div className="modal" onClick={(e)=>e.stopPropagation()}>
                <h1>Детали упражнения</h1>
                <h3>Вес (кг)</h3>
                <input type="number" />
                <h3>Количество повторений</h3><input type="number" />
                <button>Сохранить</button>
            </div>
        </div>
    )
}
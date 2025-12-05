import { useState } from 'react';

export default function TaskList() {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Criar o HTML do Pomodoro App', completed: true },
        { id: 2, text: 'Aplicar estilos CSS', completed: false },
        { id: 3, text: 'Adicionar interatividade com Javascript', completed: false }
    ]);
    const [hideCompleted, setHideCompleted] = useState(false);

    const addNewTask = () => {
        const newTask = { id: Date.now(), text: '', completed: false, isEditing: true };
        setTasks([...tasks, newTask]);
    };

    const updateTask = (id, text) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, text, isEditing: false } : task
        ));
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const visibleTasks = hideCompleted 
        ? tasks.filter(task => !task.completed) 
        : tasks;

    return (
        <div className="tasks">
            <div className="tasks__header">
                <h2>Tarefas</h2>
                <button 
                    className="btn-link btn-active"
                    onClick={() => setHideCompleted(!hideCompleted)}
                >
                    Ocultar finalizadas
                </button>
            </div>

            <ul className="tasks__list tasks__list--card">
                {visibleTasks.map(task => (
                    <li key={task.id}>
                        {task.isEditing ? (
                            <input
                                type="text"
                                autoFocus
                                placeholder="Digite sua tarefa"
                                onBlur={(e) => updateTask(task.id, e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        updateTask(task.id, e.target.value);
                                    }
                                }}
                            />
                        ) : (
                            <>
                                <input
                                    type="checkbox"
                                    id={`task${task.id}`}
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                />
                                <label htmlFor={`task${task.id}`}>{task.text}</label>
                                <button 
                                    onClick={() => deleteTask(task.id)}
                                    className="btn-delete"
                                >
                                    ×
                                </button>
                            </>
                        )}
                    </li>
                ))}
            </ul>

            <button className="btn-large btn-alt" onClick={addNewTask}>
                Nova Tarefa
            </button>
        </div>
    );
}

import TodoForm from "./TodoForm";
import {useRef} from "react";
import {useTodos} from "./hooks/useTodos";
import TodoList from "./TodoList";
import TodoStats from "./TodoStats";
import Button from "../../shared/ui/Button.tsx";


const TodoApp = () => {

    const inputRef = useRef<HTMLInputElement>(null);
    const { todos, addTodo, deleteTodo, editTodo, toggleTodo, clearAll } = useTodos();

    const handleAdd = (text: string) => {
        addTodo(text);
        inputRef.current?.focus();
    }

    return (
        <>
            <div className="max-w-sm mx-auto pb-12">
                <h1 className="text-center text-2xl py-8">To-Do List</h1>

                <TodoForm onAdd={handleAdd} inputRef={inputRef} />

                <TodoList
                    todos={todos}
                    onToggle={toggleTodo}
                    onEdit={editTodo}
                    onDelete={deleteTodo}
                />

                <TodoStats todos={todos} />

                {
                    todos.length > 0 && (
                        <Button
                            addClasses="bg-cf-dark-red"
                            label="Clear All"
                            onClick={clearAll}
                            disabled={todos.length === 0}
                        />
                    )
                }

            </div>
        </>
    )
}
export default TodoApp;
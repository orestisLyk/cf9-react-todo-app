import IconButton from "../../shared/ui/IconButton.tsx";
import {CheckSquare, Edit, Save, Square, Trash2, X} from "lucide-react";
import type {TodoListProps} from "./types.ts";
import {useState} from "react";

const TodoList = ({todos, onToggle, onEdit, onDelete}: TodoListProps) => {
    
    const [editId, setEditId] = useState<number | null>(null);
    const [editText, setEditText] = useState<string>("");

    const handleEdit = (id: number, text: string) => {
        setEditId(id);
        setEditText(text);
    }

    const handleSave = (id: number, editText: string) => {
        if(editText.trim() !== "") {
            onEdit(id, editText);
            setEditId(null);
            setEditText("");
        }
    }

    const handleCancel = () => {
        setEditId(null);
        setEditText("");
    }

    return (
        <>
            <ul className={"space-y-2"}>
                {
                    todos.map(
                        todo => (
                            <li key={todo.id} className="flex items-center justify-between bg-gray-100 p-2 rounded-md">

                                {
                                    editId == todo.id ? (
                                        <>
                                            <div className="flex items-center gap-2 flex-1">
                                               <input
                                                   type="text"
                                                   value={editText}
                                                   onChange={e => setEditText(e.target.value)}
                                                   className="flex-1 border rounded-md gap-2"
                                               />
                                                <IconButton
                                                    icon={<Save size={18}/>}
                                                    onClick={() => handleSave(editId, editText)}

                                                />
                                                <IconButton
                                                    icon={<X size={18}/>}
                                                    onClick={() => {handleCancel()}}
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="flex items-center gap-2 flex-1">
                                                <IconButton
                                                    addClasses="text-green-600"
                                                    onClick={() => {onToggle(todo.id)}}
                                                    icon={todo.completed ? <CheckSquare size={18}/> : <Square size={18}/>}/>
                                                <span>{todo.text}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <IconButton
                                                    icon={<Edit size={18}/>}
                                                    onClick={() => handleEdit(todo.id, todo.text)}

                                                />
                                                <IconButton
                                                    icon={<Trash2 size={18}/>}
                                                    onClick={() => {onDelete(todo.id)}}
                                                    addClasses= "text-cf-dark-red"
                                                />
                                            </div>
                                        </>
                                    )
                                }


                            </li>
                        )
                    )
                }
            </ul>
        </>
    )
}
export default TodoList;
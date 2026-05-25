import Button from "../../shared/ui/Button.tsx";
import type {TodoFormProps} from "./types.ts";

const TodoForm = ({inputRef} : TodoFormProps) => {

    return (
        <>
            <form className="flex gap-4 ">
                <input
                    ref={inputRef}
                    type="text"
                    className="flex-1 border p-2 rounded-md"
                    placeholder="new task..."
                />
                <Button label="Add" addClasses="" />
            </form>
        </>
    )
}
export default TodoForm;
import { Dialog, DialogContent } from "@mui/material"
import { TaskForm } from "./task-create-form";
import { createTask } from "@api/tasks";


export const TaskCreateDialog = ({ open, handleClose, }) => {

    const handleSubmit = async (values) => {
        let newSearchParams = values.search_params;
        Object.keys(newSearchParams).forEach(key => {
            if (newSearchParams[key] === 0 || newSearchParams[key] === false) {
                newSearchParams[key] = null;
            }
        });
        values.search_params = newSearchParams;
        await createTask(values)
        handleClose()
    }

    return <Dialog
        open={open}
        onClose={handleClose}
        scroll="paper"
        fullWidth
        maxWidth={"lg"}
    >
        <DialogContent dividers={true}>
            <TaskForm onSubmit={handleSubmit} />
        </DialogContent>
    </Dialog>
}
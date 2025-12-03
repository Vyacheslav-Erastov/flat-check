import { getTask } from "@api/tasks";
import { AdvertisementsList } from "@features/advertisements/advertisements-list";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export const TaskPage = () => {
    const params = useParams();

    const [task, setTask] = useState()

    const fetchTask = async (task_id) => {
        const response = await getTask(task_id);
        const data = response.data;
        if (!data) return
        setTask(data)
    }

    useEffect(() => {
        if (!params?.task_id) return
        fetchTask(params.task_id)
    }, [params?.task_id])

    return <>
        <Box sx={{height: "100%", overflow: "auto"}}>
            {task &&
                <AdvertisementsList advertisements={task.advertisements} />}
        </Box>
    </>
}
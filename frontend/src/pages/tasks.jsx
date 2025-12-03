import { getTasks } from "@api/tasks"
import { useCustomWebSocket } from "@features/layout"
import { TasksList } from "@features/tasks/tasks-list"
import { Box } from "@mui/material"
import { useEffect, useState } from "react"

export const TasksPage = () => {
    const [tasks, setTasks] = useState([])

    const ws = useCustomWebSocket()

    useEffect(() => {
        if (!ws.lastMessage) return;
        const data = JSON.parse(ws.lastMessage.data);
        if (
            data.event === "TASK_FAILED" ||
            data.event === "TASK_UPDATED" ||
            data.event === "TASK_CREATED" ||
            data.event === "TASK_DELETED" ||
            data.event === "TASK_COMPLETED"
        ) {
            fetchTasks();
        }
    }, [ws.lastMessage]);

    const fetchTasks = async () => {
        const response = await getTasks();
        const data = response.data
        if (!data) return
        setTasks(data)
    }

    useEffect(() => {
        fetchTasks()
    }, [])

    return <Box sx={{ display: "flex", justifyContent: "center", height: "100%", overflow: "auto", py: 2 }}>
        <Box sx={{ width: "70%" }}>
            <TasksList tasks={tasks} />
        </Box></Box>
}
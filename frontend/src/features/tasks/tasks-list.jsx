import { ExpandMore } from "@mui/icons-material"
import { Accordion, AccordionDetails, AccordionSummary, Box, Chip, Typography } from "@mui/material"
import { ParamsCard } from "./params-card"
import { useNavigate } from "react-router-dom"
import { task_status_color, task_status_ru } from "@utils/const"

export const TasksList = ({ tasks }) => {
    const navigate = useNavigate()
    return <Box>
        {tasks.map((task, i) => <Accordion key={i}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1-content"
                id="panel1-header"
            >
                <Box>
                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Chip label={task.name} variant="outlined" color="primary" clickable onClick={() => { navigate(`/${task.id}`) }} />
                        <Chip label={task_status_ru[task.status]} color={task_status_color[task.status]} />
                    </Box>
                    <Typography>{task.description}</Typography>
                </Box>
            </AccordionSummary>
            <AccordionDetails>
                <ParamsCard params={task.search_params} />
            </AccordionDetails>
        </Accordion>)}
    </Box>
}
import { get, post } from "./main";

const tasks_path = `/tasks`;

export const getTasks = async () => {
    return await get(tasks_path);
};

export const getTask = async (task_id) => {
    return await get(`${tasks_path}/${task_id}`);
};

export const createTask = async (data) => {
    return await post(tasks_path, data);
};
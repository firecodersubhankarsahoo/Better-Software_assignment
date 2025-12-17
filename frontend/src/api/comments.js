import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getComments = async (taskId) => {
    const response = await axios.get(`${API_URL}/comments/task/${taskId}`);
    return response.data;
};

export const addComment = async (taskId, content) => {
    const response = await axios.post(`${API_URL}/comments`, { task_id: taskId, content });
    return response.data;
};

export const editComment = async (commentId, content) => {
    const response = await axios.put(`${API_URL}/comments/${commentId}`, { content });
    return response.data;
};

export const deleteComment = async (commentId) => {
    const response = await axios.delete(`${API_URL}/comments/${commentId}`);
    return response.data;
};

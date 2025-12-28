const API_BASE_URL = 'http://localhost:8000';

export const getTodos = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return { success: true, data };
    } catch (error) {
        console.error('Error fetching todos:', error);
        return { success: false, error: error.message };
    }
};

export const createTodo = async (description) => {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ description }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return { success: true, data };
    } catch (error) {
        console.error('Error creating todo:', error);
        return { success: false, error: error.message };
    }
};

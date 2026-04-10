import axios from 'axios';

// API client configuration
const api = axios.create({
    baseURL: 'http://localhost:8080/api', // Adjust if your Spring Boot URL is different
});

// To allow the frontend to talk to the backend, add the following exact annotation
// to your Spring Boot controller (usually above the class or the @PostMapping method):
// @CrossOrigin(origins = "http://localhost:5173")
export const analyzeImage = async (formData) => {
    try {
        const response = await api.post('/analyze', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error calling /api/analyze:", error);
        throw error;
    }
};

export default api;

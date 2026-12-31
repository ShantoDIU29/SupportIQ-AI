
import axios from "axios";

const API_URL = "http://localhost:5001/api/knowledge";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

const knowledgeService = {
  // Get all knowledge documents
  getAllKnowledge: async () => {
    const response = await axios.get(API_URL, {
      headers: getAuthHeaders(),
    });

    return response.data;
  },

  // Upload PDF document
  uploadKnowledge: async (formData) => {
    const response = await axios.post(
      `${API_URL}/upload`,
      formData,
      {
        headers: {
          ...getAuthHeaders(),
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  // Delete knowledge document
  deleteKnowledge: async (documentId) => {
    const response = await axios.delete(
      `${API_URL}/${documentId}`,
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },
};

export default knowledgeService;



import axios from "axios";

const API_URL = "http://localhost:5001/api/admin";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

const adminService = {
  // Get Dashboard Statistics
  getDashboardStats: async () => {
    const response = await axios.get(`${API_URL}/dashboard`, {
      headers: getAuthHeaders(),
    });

    return response.data;
  },

  // Get Recent Conversations
  getRecentConversations: async () => {
    const response = await axios.get(`${API_URL}/conversations`, {
      headers: getAuthHeaders(),
    });

    return response.data;
  },

  // Get All Conversations with Search and Status Filter
  getAllConversations: async (params = {}) => {
    const response = await axios.get(
      `${API_URL}/conversations/all`,
      {
        headers: getAuthHeaders(),
        params,
      }
    );

    return response.data;
  },

  // Update Conversation Status
  updateConversationStatus: async (conversationId, status) => {
    const response = await axios.patch(
      `${API_URL}/conversations/${conversationId}/status`,
      { status },
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },

  // Get Complete Conversation Details
  getConversationDetails: async (conversationId) => {
    const response = await axios.get(
      `${API_URL}/conversations/${conversationId}`,
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },

  // Get Human Support Handoff Requests
  getHandoffRequests: async () => {
    const response = await axios.get(`${API_URL}/handoffs`, {
      headers: getAuthHeaders(),
    });

    return response.data;
  },

  // Assign Conversation to Logged-in Admin
  assignConversation: async (conversationId) => {
    const response = await axios.patch(
      `${API_URL}/conversations/${conversationId}/assign`,
      {},
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },

  // Send Admin Reply
  replyToConversation: async (conversationId, message) => {
    const response = await axios.post(
      `${API_URL}/conversations/${conversationId}/reply`,
      { message },
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  },
};

export default adminService;

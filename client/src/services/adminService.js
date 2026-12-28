
import axios from "axios";

const API_URL = "http://localhost:5001/api/admin";

const adminService = {
  getDashboardStats: async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${API_URL}/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  },
};

export default adminService;

import axios from "axios";

const API_BASE_URL = "http://localhost:5005";

export async function fetchWellnessData() {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/wellness`);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching wellness data:", error);
    return [];
  }
}

export async function addWellnessData(payload) {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/wellness/saveAll`, payload);
    return response.data;
  } catch (error) {
    console.error("❌ Error adding wellness data:", error);
    return null;
  }
}

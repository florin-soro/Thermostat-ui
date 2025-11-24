import axios from 'axios'; 

const API_BASE_URL = 'http://localhost:1548';

const fetchThermostatSettings = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/thermostatSettings`);
    return response.data;
  } catch (error) {
    console.error("Error getting settings", error);
    throw error; // Aruncă eroarea pentru a fi gestionată de componentă
  }
};

const updateThermostatSettings = async (settingsData) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/thermostatSettings`, settingsData);
    return response.data;
  } catch (error) {
    console.error("Error updating settings:", error);
    throw error;
  }
};

const ThermostatService = {
    fetchThermostatSettings,
    updateThermostatSettings
};

export default ThermostatService;
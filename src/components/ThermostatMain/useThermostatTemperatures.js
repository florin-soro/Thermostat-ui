import { useState, useCallback } from "react";
import ThermostatService from "../../services/ThermostatService.js";

/**
 * Custom hook to manage temperature state and related actions for a thermostat.
 *
 * @param {object} initialValues - Initial temperature values.
 * @returns {object} Contains temperature state and helper functions.
 */
export const useThermostatState = (initialValues = {
  tempLowBoundary: 19.5,
  tempCurrent: 21.5,
  tempHighBoundary: 22,
  heating: 'ON',
  humidityAlert: 'OFF',
  humidity: 45,
  humidityAlertThreshold: 70,
}) => {
  const [heatingSystemState, setHeatingSystemState] = useState(initialValues);

  // Generic helper to update single temperature fields
  const updateProperty = useCallback((key, value) => {
    setHeatingSystemState((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);
 
  // Simulates fetching new/current values
  const refresh = () => {
    // Imagine an API call here to get current temp/boundaries
    setHeatingSystemState((prev) => ({
      ...prev,
      tempLowBoundary: 18.5,
      tempCurrent: 19.5,
      tempHighBoundary: 19
    }));
    updateProperty("heating", 'OFF');
  };

  // Handles updating the thermostat settings via API
  const saveThermostatSettings = async () => {
    try {
      console.log("Updating thermostat settings...");
      // Only boundary values are sent for update in the original component
      const response = await ThermostatService.updateThermostatSettings({
        tempLowBoundary: heatingSystemState.tempLowBoundary,
        tempHighBoundary: heatingSystemState.tempHighBoundary,
      });
      console.log("Thermostat settings updated successfully:", response);
    } catch (error) {
      console.error("Error updating thermostat settings:", error);
    }
  };

function isRealNumber(value) {
  return !isNaN(parseFloat(value)) && isFinite(value);
}

  const updateTemperature=useCallback( (tempPropName,newValue)=> {
    const keywords = ["tempLowBoundary", "tempCurrent", "tempHighBoundary"];
    const hasAny = keywords.includes(tempPropName);
    if (!hasAny || !isRealNumber(newValue)) return;
    updateProperty(tempPropName, newValue);
  },[updateProperty]);

  return {
    heatingSystemState,
    updateTemperature,
    refresh,
    saveThermostatSettings,
  };
};
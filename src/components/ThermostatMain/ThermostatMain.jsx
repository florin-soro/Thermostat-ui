import React from "react";
import style from "./ThermostatMain.module.css";
import RealNumberInput from "../RealNumberInput/RealNumberInput.jsx";
import { useThermostatState } from "./useThermostatTemperatures"; // Assuming hook is in a separate file

export default function ThermostatMain() {
  const {
    heatingSystemState,
    updateTemperature,
    refresh,
    saveThermostatSettings,
  } = useThermostatState();

function determineTempDisplayColor(tempCurrent, tempLowBoundary, tempHighBoundary) {
  if (tempCurrent < tempLowBoundary) return style.temperatureValueLower
 else if (tempCurrent > tempHighBoundary) return style.temperatureValueHigher;
 return style.temperatureValue;
}


  return (
    <main>
      <button onClick={refresh}>Set Temperatures</button>

      <div className={style.thermostatWrapper}>
        <div className={style.circleFancy}>
          <div className={style.circleSimple}>
            <div 
  className={
    `${style.heatingStatus} ${heatingSystemState.heating ==='ON' ? `${style.heatingOn} ${style['blinking-text']}` : style['heatingOff']}`
  }
>
    {heatingSystemState.heating}
</div>
            <div className={style.temperatureDisplayWrapper}>
              <div className={style.temperatureValuesColumn}>
                <div className={style.temperatureDisplayBoundary}>
                  <RealNumberInput
                    value={heatingSystemState.tempLowBoundary}
                    onChange={(val) => updateTemperature("tempLowBoundary", val)}
                    placeholder="12.5"
                  />
                </div>

                <div className = {style.temperatureDisplay}>
                  <span className={determineTempDisplayColor(heatingSystemState.tempCurrent,heatingSystemState.tempLowBoundary,heatingSystemState.tempHighBoundary)}>
                    {heatingSystemState.tempCurrent}
                  </span>
                </div>

                <div className={style.temperatureDisplayBoundary}>
                  <RealNumberInput
                    value={heatingSystemState.tempHighBoundary}
                    onChange={(val) =>
                      updateTemperature("tempHighBoundary", val)
                    }
                    placeholder="12.5"
                  />
                </div>
              </div>

              <div className={style.temperatureUnit}>
                <span className={style.temperatureUnit}>°C</span>
              </div>
            </div>
          </div>
        </div>

        <button className={style.saveButton} onClick={saveThermostatSettings}>
          <span className={style.saveButtonText}>Save</span>
        </button>
      </div>
    </main>
  );
}
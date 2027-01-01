import store from '../redux/store';


export const validateTemperature = (temp: number): boolean => {
    return (temp >= -55 && temp <= 125); 
}

export const validateHumidity = (hum: number): boolean => {
    return (hum >= 0 && hum <= 100); 
}

export const validatePressureHPA = (pres: number): boolean => {
    return (pres >= 870 && pres <= 1085); 
}

export const validatePressureMM = (pres: number): boolean => {
    return (pres >= 650 && pres <= 815); 
}

export const vaidateAbsHum = (ah: number | undefined): boolean => {
    return ah !== undefined && ah >= 0.0 && ah <= 60.0;
}

export const validateDewPoint = (dp: number | undefined, temp: number | undefined): boolean => {
    return dp !== undefined && temp !== undefined && dp >= -60.0 && dp <= 60.0 && dp <= temp;
}

export const validateWindSpeed = (speed: number): boolean => {
    return (speed >= 0 && speed <= 100);
}

export const validateWindDirection = (dir: number): boolean => {
    return (dir >= 0 && dir < 360);
}

export const validateLight = (light: number): boolean => {
    return (light >= 0 && light <= 188000); 
}

export const validateAnalogVoltage = (volt: number): boolean => {
    return (volt >= 0 && volt <= 5);
}

export const validatePercentage = (prc: number): boolean => {
    return (prc >= 0 && prc <= 100); 
}

export const validateBatteryVoltage = (volt: number): boolean => {
    return (volt >= 0.6 && volt <= 20); 
}

export const validateBatteryADC = (adc: number): boolean => {
    return (adc >= 0 && adc < 1024); 
}

export const validateHighVoltage = (volt: number): boolean => {
    return (volt >= 80 && volt <= 260); 
}

export const validateCurrent = (curr: number): boolean => {
    return (curr >= 0 && curr <= 100); 
}

export const validatePower = (powr: number): boolean => {
    return (powr >= 0 && powr <= 23000); 
}

export const validateEnergy = (enrg: number): boolean => {
    return (enrg >= 0 && enrg <= 10000); 
}

export const validateFrequency = (freq: number): boolean => {
    return (freq >= 45 && freq <= 65); 
}

export const validateIaq = (iaq: number): boolean => {
    return (iaq >= 0 && iaq <= 500); 
}

export const validateIaqArrc = (accr: number): boolean => {
    return (accr >= 0 && accr <= 9); 
}

export const validateCO2 = (co2: number): boolean => {
    return (co2 >= 400 && co2 <= 10000); 
}

export const validateThingspeak = (thng: number): boolean => {
    return (thng >= -100 && thng <= 120000);
}

export const WsensorDataRelevance = (num: number) => {
    const config = store.getState().config;
    const data = store.getState().data;
    return !((data.time - (data.wsensor?.time[num] ?? 0) > ((config.wsensor?.expire[num] ?? 0) * 60)) && (data.wsensor?.time[num] ?? 0) > 0);
}

export const ThingspeakDataRelevance = (num: number) => {
    const config = store.getState().config;
    const data = store.getState().data;

    const expire = Array.isArray(config.thingspeakReceive.expire)
        ? config.thingspeakReceive.expire[num]
        : config.thingspeakReceive.expire;

    const thingTime = Array.isArray(data.thing.time)
        ? data.thing.time[num]
        : data.thing.time;

    return !(((data.time - thingTime) > (expire * 60)) && thingTime > 0);
};
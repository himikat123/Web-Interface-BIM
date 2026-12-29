import type { iSensorTHconfig } from "../../redux/configTypes/sensors";
import type { iSensorTHdata } from "../../redux/dataTypes/sensors";
import * as vl from "../validateValues";
import * as calculate from "../calculate";

export default function tempHum(conf: iSensorTHconfig | undefined, data: iSensorTHdata | undefined) {
    const temp = data?.temp ?? 40400;
    const hum = data?.hum ?? 40400;
    const tempCorr = temp + (conf?.t ?? 0);
    const humCorr = hum + (conf?.h ?? 0);


    return {
        temp: vl.validateTemperature(temp) ? tempCorr.toFixed(1) + '°C' : '--',
        hum: vl.validateHumidity(hum) ? humCorr.toFixed(1) + '%' : '--',
        aHum: calculate.absoluteHum(temp, hum),
        dp: calculate.dewPoint(temp, hum)
    }
}
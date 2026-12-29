import i18n from "../../i18n/main";
import * as vl from "../validateValues";
import { iBattery } from "../../redux/dataTypes/battery";

export default function battery(data: iBattery | undefined) {
    const volt = vl.validateBatteryVoltage(data?.volt ?? -1) 
        ? (data?.volt ?? 0).toFixed(1) + i18n.t('units.v') 
        : '--';

    return vl.validatePercentage(data?.percent ?? -1) 
        ? volt + ' (' + (data?.percent ?? 0).toFixed(1) + '%)'
        : volt;
}
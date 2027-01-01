import i18n from "../../i18n/main";
import { useSelector } from 'react-redux';
import SelectSwitch from "../../atoms/selectSwitch";
import { iConfig } from "../../redux/configTypes";
import type { iData } from "../../redux/dataTypes";
import type { iSelectSensor } from "../../interfaces";
import * as vl from "../../atoms/validateValues";
import device from "../../device";

export default function ThingspeakFields(props: iSelectSensor) {
    const config = useSelector((state: iConfig) => state.config);
    const data = useSelector((state: iData) => state.data);

    const isBim32 = device() === 'WeatherMonitorBIM32';
    const ch = isBim32 ? Math.floor(props.value / 10) : 0;
    const field = isBim32 ? (props.value % 10) : props.value;

    // Channel list (for BIM32)
    const channels = [
        config.thingspeakReceive.name?.[0] || 'Thingspeak 1',
        config.thingspeakReceive.name?.[1] || 'Thingspeak 2'
    ];

    // Channel data
    const channelData = Array.isArray(data.thing?.data?.[0])
        ? (data.thing.data as number[][])[ch]
        : (data.thing?.data as number[]);

    const fieldNames = config.thingspeakReceive.fields?.name?.[ch];
    const fieldUnits = config.thingspeakReceive.fields?.units?.[ch];
    const isRelevant = vl.ThingspeakDataRelevance(ch);

    // Fields
    const fields: string[] = [];
    for(let i=0; i<8; i++) {
        const label = (isBim32 && fieldNames?.[i]) ? fieldNames[i] : `${i18n.t('field')} ${i + 1}`;
        const rawVal = channelData ? channelData[i] : -40400;
        const unit = (isBim32 && fieldUnits?.[i]) ? ` ${fieldUnits[i]}` : '';

        const valStr = isRelevant
            ? (vl.validateThingspeak(rawVal) ? `${rawVal.toFixed(2)}${unit}` : '--')
            : i18n.t('dataExpired');

        fields.push(`${label} (${valStr})`);
    }

    return <>
        {isBim32 && <div className="mt-8">
            <SelectSwitch label={i18n.t('channel')}
                options={channels}
                value={ch}
                onChange={newCh => props.changeValue(newCh * 10 + field)}
            />
        </div>}

        <div className="mt-8">
            <SelectSwitch label={i18n.t('field')}
                options={fields}
                value={field}
                onChange={newField => props.changeValue(isBim32 ? (ch * 10 + newField) : newField)}
            />
        </div>
    </>;
}
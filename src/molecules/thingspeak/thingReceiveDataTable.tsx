import { useState } from 'react';
import i18n from '../../i18n/main';
import { useSelector, useDispatch } from 'react-redux';
import { iConfig } from '../../redux/configTypes';
import type { iData } from "../../redux/dataTypes";
import * as cf from "../../redux/slices/config";
import * as vl from "../../atoms/validateValues";
import device from '../../device';
import { Pencil } from "@phosphor-icons/react"; 

export default function ThingReceiveDataTable(props: { num: number }) {
    const dispatch = useDispatch();
    const config = useSelector((state: iConfig) => state.config);
    const data = useSelector((state: iData) => state.data);

    const [editing, setEditing] = useState<string | null>(null);
    const [tempVal, setTempVal] = useState<string>('');

    const isBim32 = device() === 'WeatherMonitorBIM32';

    const channelData = Array.isArray(data.thing?.data?.[0])
        ? (data.thing.data as number[][])[props.num]
        : (data.thing?.data as number[]);

    const channelName = config.thingspeakReceive.name?.[props.num] ?? `Thingspeak ${props.num + 1}`;
    const fieldNames = config.thingspeakReceive.fields?.name?.[props.num];
    const fieldUnits = config.thingspeakReceive.fields?.units?.[props.num];
    const isRelevant = vl.ThingspeakDataRelevance(props.num);

    const startEdit = (key: string, current: string) => {
        setEditing(key);
        setTempVal(current);
    };

    const saveChannelName = () => {
        const cleaned = tempVal.trim() || `Thingspeak ${props.num + 1}`;
        dispatch(cf.thingspeakReceiveNameChange({ num: props.num, val: cleaned }));
        setEditing(null);
    };

    const saveFieldName = (idx: number) => {
        const cleaned = tempVal.trim() || `${i18n.t('field')} ${idx + 1}`;
        dispatch(cf.thingspeakReceiveFieldsNameChange({ ch: props.num, field: idx, val: cleaned }));
        setEditing(null);
    };

    const saveFieldUnit = (idx: number) => {
        dispatch(cf.thingspeakReceiveFieldsUnitsChange({ ch: props.num, field: idx, val: tempVal.trim() }));
        setEditing(null);
    };

    return <div className='mt-4'>
        <div className="table-row h-2" />

        {/* Channel name */}
        {isBim32 && (
            <div className="table-row">
                <div className="table-cell pb-2">
                    {i18n.t('channelName')}:
                </div>
                <div className="table-cell ps-1 pb-2">
                    {editing === 'channel' 
                        ? <input type="text"
                            maxLength={24}
                            value={tempVal}
                            autoFocus
                            onChange={(e) => setTempVal(e.target.value)}
                            onBlur={saveChannelName}
                            onKeyDown={(e) => e.key === 'Enter' && saveChannelName()}
                            className="px-1.5 py-0.5 text-sm rounded border border-primary bg-card_light dark:bg-card_dark outline-none w-36"
                        />
                        : <div onClick={() => startEdit('channel', channelName)} className="cursor-pointer flex">
                            <span className='me-2'>{channelName}</span> 
                            <Pencil size={12} />
                        </div>
                    }
                </div>
            </div>
        )}

        {/* Fields table */}
        {[...Array(8)].map((_, i) => {
            const val = channelData ? channelData[i] : -40400;
            const isValid = vl.validateThingspeak(val);
            const rawName = fieldNames?.[i] || `${i18n.t('field')} ${i + 1}`;
            const rawUnit = fieldUnits?.[i] ?? '';

            return <div key={i} className="table-row">
                {/* Field name */}
                <div className="table-cell py-0.5">
                    {isBim32 && editing === `name-${i}` 
                        ? <input type="text"
                            maxLength={20}
                            value={tempVal}
                            autoFocus
                            onChange={(e) => setTempVal(e.target.value)}
                            onBlur={() => saveFieldName(i)}
                            onKeyDown={(e) => e.key === 'Enter' && saveFieldName(i)}
                            className="px-1.5 py-0.5 text-sm rounded border border-primary bg-card_light dark:bg-card_dark outline-none w-28"
                        />
                        : <div onClick={() => isBim32 && startEdit(`name-${i}`, rawName)} className={isBim32 ? "cursor-pointer flex" : ""}>
                            <span className="ms-2">{rawName}</span>
                            {isBim32 && <Pencil size={12} />}
                            <span className='ms-1'>:</span>
                        </div>
                    }
                </div>

                {/* Values */}
                <div className={"table-cell ps-2 py-0.5 " + (isRelevant ? "text-blue-700 dark:text-blue-400" : "text-red-700 dark:text-red-400")}>
                    <div className='flex'>
                        <span>{isValid ? val.toFixed(2) : '--'}</span>

                        {isBim32 && editing === `unit-${i}` 
                            ? <input type="text"
                                maxLength={10}
                                value={tempVal}
                                autoFocus
                                onChange={(e) => setTempVal(e.target.value)}
                                onBlur={() => saveFieldUnit(i)}
                                onKeyDown={(e) => e.key === 'Enter' && saveFieldUnit(i)}
                                className="ms-1.5 px-1.5 py-0.5 text-sm rounded border border-primary bg-card_light dark:bg-card_dark outline-none w-16 text-text_light dark:text-text_dark"
                            />
                            : <div onClick={() => startEdit(`unit-${i}`, rawUnit)}
                                className="ms-1 cursor-pointer flex"
                            >
                                <span className='me-2'>{rawUnit}</span>
                                <Pencil size={12} />
                            </div>
                        }
                    </div>
                </div>
            </div>
        })}
    </div>;
}
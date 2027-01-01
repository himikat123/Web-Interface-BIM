import i18n from '../../i18n/main';
import Moment from 'react-moment';
import { getLocale } from '../../atoms/getLocale';
import { useSelector } from 'react-redux';
import type { iConfig } from "../../redux/configTypes";
import type { iData } from "../../redux/dataTypes";
import * as vl from "../../atoms/validateValues";

export default function ThingReceiveDataDate(props: { num: number }) {
    const config = useSelector((state: iConfig) => state.config);
    const data = useSelector((state: iData) => state.data);

    const thingTime = Array.isArray(data.thing?.time)
        ? data.thing.time[props.num]
        : data.thing?.time;

    return <div className="flex">
        <div>{i18n.t('dataFrom')}:</div>

        <div className={"ms-2 " + (vl.ThingspeakDataRelevance(props.num) 
            ? "text-blue-700 dark:text-blue-400" 
            : "text-red-700 dark:text-red-400"
        )}>
            {(thingTime && thingTime > 0) ? <>
                <Moment unix format="DD.MM.YYYY HH:mm:ss">
                    {thingTime + new Date().getTimezoneOffset() * 60}
                </Moment> (
                    {(config.lang === 'de' || config.lang === 'bg') && i18n.t('ago') + ' '}
                    <Moment locale={getLocale()} unix fromNow ago>
                        {thingTime + new Date().getTimezoneOffset() * 60}
                    </Moment>
                    {(config.lang !== 'de' && config.lang !== 'bg') && ' ' + i18n.t('ago')}
                ) {!vl.ThingspeakDataRelevance(props.num) && <> - {i18n.t('dataExpired')}</>}
            </> : '--'}
        </div>
    </div>
}
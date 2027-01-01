import i18n from '../i18n/main';
import { useSelector } from 'react-redux';
import TwoColumns from "../templates/twoColumns";
import type { iConfig } from "../redux/configTypes";
import CardThingReceiveOnOff from "../organisms/thingspeak/cardThingReceiveOnOff";
import CardThingReceivePeriodExpire from "../organisms/thingspeak/cardThingReceivePeriodExpire";
import CardThingReceiveCHID from "../organisms/thingspeak/cardThingReceiveCHID";
import CardThingReceiveRdKey from "../organisms/thingspeak/cardThingReceiveRdKey";

export default function ReceiveThingspeak(props: { num: number }) {
    const config = useSelector((state: iConfig) => state.config);
    const rx = config.thingspeakReceive;
    const period = Array.isArray(rx.period) ? rx.period[props.num] : rx.period;

    const content = <>
        {/* On/Off */}
        <CardThingReceiveOnOff num={props.num} period={period} />

        {period > 0 && <>
            {/* Period & Data expire */}
            <CardThingReceivePeriodExpire num={props.num} />

            {/* Channel ID */}
            <CardThingReceiveCHID num={props.num} />

            {/* Read API Key */}
            <CardThingReceiveRdKey num={props.num} />
        </>}
    </>;

    return <TwoColumns navbar={true}
        header={[i18n.t('receiveFromThingspeak') + ' ' + String(props.num + 1)]} 
        content={[content]} 
        buttons={['save', 'reset']} 
    />;
}
import i18n from '../../i18n/main';
import { useSelector, useDispatch } from 'react-redux';
import NumberInput from "../../atoms/numberInput";
import type { iConfig } from "../../redux/configTypes";
import * as cf from "../../redux/slices/config";
import type { iThingReceiveValid } from '../../interfaces';

export default function ThingReceivePeriod(props: iThingReceiveValid) {
    const dispatch = useDispatch();
    const config = useSelector((state: iConfig) => state.config);
    const rx = config.thingspeakReceive;

    const period = Array.isArray(rx.period) ? rx.period[props.num] : rx.period;
    const expire = Array.isArray(rx.expire) ? rx.expire[props.num] : rx.expire;

    return <NumberInput
        label={i18n.t('periodMinutes')}
        value={period}
        min={1}
        max={999}
        onChange={val => {
            dispatch(cf.thingspeakReceivePeriodChange({ num: props.num, val }));
            dispatch(cf.thingspeakReceiveExpireChange({ num: props.num, val: Math.max(expire, val) }));
        }}
        isValid={valid => props.setIsValid(valid)}
    />
}
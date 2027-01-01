import { useSelector, useDispatch } from 'react-redux';
import Card from "../../atoms/card";
import TextInput from "../../atoms/textInput";
import type { iConfig } from "../../redux/configTypes";
import * as cf from "../../redux/slices/config";

export default function CardThingReceiveRdKey(props: { num: number }) {
    const dispatch = useDispatch();
    const config = useSelector((state: iConfig) => state.config);
    const rx = config.thingspeakReceive;
    const rdkey = Array.isArray(rx.rdkey) ? rx.rdkey[props.num] : rx.rdkey;

    return <Card content={
        <TextInput label="Read API Key"
            value={rdkey}
            maxLength={32}
            onChange={val =>
                dispatch(cf.thingspeakReceiveRdkeyChange({ num: props.num, val: val.target.value }))
            }
        />
    } />
}
import { useSelector, useDispatch } from 'react-redux';
import Card from "../../atoms/card";
import TextInput from "../../atoms/textInput";
import type { iConfig } from "../../redux/configTypes";
import * as cf from "../../redux/slices/config";

export default function CardThingReceiveCHID(props: { num: number }) {
    const dispatch = useDispatch();
    const config = useSelector((state: iConfig) => state.config);
    const rx = config.thingspeakReceive;
    const channelId = Array.isArray(rx.channelID) ? rx.channelID[props.num] : rx.channelID;

    return <Card content={
        <TextInput label="Channel ID"
            value={channelId}
            maxLength={20}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) =>
                dispatch(cf.thingspeakReceiveChannelIdChange({ num: props.num, val: val.target.value }))
            }
        />
    } />
}
import { useState, useEffect } from "react";
import { useDispatch } from 'react-redux';
import Card from "../../atoms/card";
import { receive1ValidChange } from "../../redux/slices/valid";
import { receive2ValidChange } from "../../redux/slices/valid";
import ThingReceivePeriod from "../../molecules/thingspeak/thingReceivePeriod";
import ThingReceiveExpire from "../../molecules/thingspeak/thingReceiveExpire";

export default function CardThingReceivePeriodExpire(props: { num: number }) {
    const [isValid, setIsValid] = useState<boolean[]>([true, true]);
    const dispatch = useDispatch();
        
    useEffect(() => {
        const valid = !isValid.includes(false);
        dispatch(props.num === 0 ? receive1ValidChange(valid) : receive2ValidChange(valid));
    }, [isValid, props.num, dispatch]);

    return <Card content={<>
        {/* Period */}
        <ThingReceivePeriod num={props.num}
            setIsValid={valid => {
                setIsValid(prev => {
                    const nv = [...prev];
                    nv[0] = valid;
                    return nv;
                });
            }}
        />

        {/* Data expire */}
        <ThingReceiveExpire num={props.num}
            setIsValid={valid => {
                setIsValid(prev => {
                    const nv = [...prev];
                    nv[1] = valid;
                    return nv;
                });
            }}
        />
    </>} />
}
import { useSelector } from 'react-redux';
import { iMenuItems } from "../../interfaces";
import { iValid } from "../../redux/validTypes";
import MenuItem from "../../atoms/menuItem";
import MenuSubItem from "../../atoms/menuSubItem";
import i18n from '../../i18n/main';
import { CloudArrowDown } from "@phosphor-icons/react";

export default function MenuDataReceiveSingleSeveral(props: iMenuItems) {
    const validRecieve1 = useSelector((state: iValid) => state.valid.receive1);
    const validRecieve2 = useSelector((state: iValid) => state.valid.receive2);

    return <MenuItem link="#" 
        current={props.current} 
        title={i18n.t('dataReceive')} 
        mobile={props.mobile} 
        icon={<CloudArrowDown />} 
        valid={validRecieve1 && validRecieve2}
    >
        <MenuSubItem link={"/receive1"} 
            current={props.current} 
            title={`${i18n.t('receiveFromThingspeak')} 1`} 
            valid={validRecieve1} 
        />
        <MenuSubItem link={"/receive2"} 
            current={props.current} 
            title={`${i18n.t('receiveFromThingspeak')} 2`} 
            valid={validRecieve2} 
        />
    </MenuItem>
}
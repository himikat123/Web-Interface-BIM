import { createSlice } from '@reduxjs/toolkit';

export const validSlice = createSlice({
    name: 'valid',
    initialState: {
        connect: true,
        accesspoint: true,
        wsensors: true,
        clock: true,
        display1: true,
        display2: true,
        sleep: true,
        history: true,
        receive1: true,
        receive2: true,
        sendThingspeak: true,
        sendNarodmon: true,
        sendMqtt: true,
        account: true
    },
    reducers: {
        connectValidChange: (state, action) => { state.connect = action.payload },
        accesspointValidChange: (state, action) => { state.accesspoint = action.payload },
        wsensorsValidChange: (state, action) => { state.wsensors = action.payload },
        clockValidChange: (state, action) => { state.clock = action.payload },
        display1ValidChange: (state, action) => { state.display1 = action.payload },
        display2ValidChange: (state, action) => { state.display2 = action.payload },
        sleepValidChange: (state, action) => { state.sleep = action.payload },
        historyValidChange: (state, action) => { state.history = action.payload },
        receive1ValidChange: (state, action) => { state.receive1 = action.payload },
        receive2ValidChange: (state, action) => { state.receive2 = action.payload },
        sendThingspeakValidChange: (state, action) => { state.sendThingspeak = action.payload },
        sendNarodmonValidChange: (state, action) => { state.sendNarodmon = action.payload },
        sendMqttValidChange: (state, action) => { state.sendMqtt = action.payload },
        accountValidChange: (state, action) => { state.account = action.payload },
    }
});

export const { 
    connectValidChange,
    accesspointValidChange,
    wsensorsValidChange,
    clockValidChange,
    display1ValidChange,
    display2ValidChange,
    sleepValidChange,
    historyValidChange,
    receive1ValidChange,
    receive2ValidChange,
    sendThingspeakValidChange,
    sendNarodmonValidChange,
    sendMqttValidChange,
    accountValidChange
} = validSlice.actions;
  
export default validSlice.reducer;
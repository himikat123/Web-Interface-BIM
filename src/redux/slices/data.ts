import { createSlice } from '@reduxjs/toolkit';
import device from '../../device';

const createHistoryMatrix = () => 
    Array.from({ length: 8 }, (_, index) => 
        Array(24).fill(index === 7 ? 0 : -40400)
    );

export const dataSlice = createSlice({
    name: 'data',
    initialState: {
        dataState: 'default',
        wsConnected: true,
        updateData: true,
        dataFetching: false,
        state: "",
        fw: "",
        ...(device() === 'WeatherMonitorBIM32'
            ? {
                esp32: {
                    temp: 0
                }
            }
            : {}
        ),
        runtime: "",
        time: 0,
        cyd: 0,
        dispState: [1, 1],
        network: {
            ssid: "",
            ch: 0,
            sig: "",
            mac: "",
            ip: "",
            mask: "",
            gw: "",
            dns1: "",
            dns2: ""
        },    
        ssids: [],
        ...(device() === 'WeatherMonitorBIM32'
            ? {
                bme680: {
                    temp: 4040,
                    hum: 4040,
                    pres: 4040,
                    iaq: 4040,
                    iaqAccr: 4040
                }
            }
            : {}
        ),
        bme280: {
            temp: 4040,
            hum: 4040,
            pres: 4040
        },
        bmp180: {
            temp: 4040,
            pres: 4040
        },
        sht21: {
            temp: 4040,
            hum: 4040
        },
        dht22: {
            temp: 4040,
            hum: 4040
        },
        ds18b20: {
            temp: 4040
        },
        max44009: {
            light: -1
        },
        bh1750: {
            light: -1
        },
        analog: {
            volt: -1
        },
        ...(device() === 'WeatherMonitorBIM'
            ? {
                battery: {
                    adc: -1,
                    volt: -1,
                    percent: -1,
                    level: -1
                }
            }
            : {}
        ),
        ...(device() === 'WeatherMonitorBIM32'
            ? {
                wsensor: {
                    time: [],
                    temp: {
                        data: [[404, 404], [404, 404], [404, 404], [404, 404], [404, 404]],
                        name: [['', ''], ['', ''], ['', ''], ['', ''], ['', '']]
                    },
                    hum: {
                        data: [404, 404],
                        name: ['', '']
                    },
                    pres: {
                        data: [4040, 4040],
                        name: ['', '']
                    },
                    wind: {
                        speed: {
                            data: [-1, -1],
                            name: ['', '']
                        },
                        dir: {
                            data: [-1, -1],
                            name: ['', '']
                        }
                    },
                    light: {
                        data: [-1, -1],
                        name: ['', '']
                    },
                    co2: {
                        data: [-1, -1],
                        name: ['', '']
                    },
                    voltage: {
                        data: [-1, -1],
                        name: ['', '']
                    },
                    current: {
                        data: [-1, -1],
                        name: ['', '']
                    },
                    power: {
                        data: [-1, -1],
                        name: ['', '']
                    },
                    energy: {
                        data: [-1, -1],
                        name: ['', '']
                    },
                    freq: {
                        data: [-1, -1],
                        name: ['', '']
                    },
                    bat: [-1, -1]
                }
            }
            : {}
        ),
        weather: {
            temp: 4040,
            hum: 4040,
            pres: 4040,
            wind: {
                speed: -1,
                dir: -1
            },
            descript: "",
            icon: -1,
            isDay: 0,
            time: -1,
            daily: {
                tMax: [404, 404, 404, 404],
                tMin: [404, 404, 404, 404],
                wind: [-1, -1, -1, -1],
                icon: [-1, -1, -1, -1]
            },
            ...(device() === 'WeatherMonitorBIM32'
                ? {
                    hourly: {
                        date: [-1, -1, -1, -1],
                        icon: [-1, -1, -1, -1],
                        temp: [4040, 4040, 4040, 4040],
                        pres: [4040, 4040, 4040, 4040],
                        windSpeed: [-1, -1, -1, -1],
                        windDir: [-1, -1, -1, -1],
                        prec: [4040, 4040, 4040, 4040]
                    }
                }
                : {}
            )
        },
        thing: {
            ...(device() === 'WeatherMonitorBIM32'
                ? {
                    time: [0, 0],
                    data: [Array(8).fill(-40400), Array(8).fill(-40400)],
                    history: createHistoryMatrix()
                }
                : {
                    time: 0,
                    data: Array(8).fill(-40400)
                }
            )
        },
        fs: { 
            total: -1,
            free: -1,
            list: ""
        }
    },
    reducers: {
        dataStateChange: (state, action) => { state.dataState = action.payload },
        wsConnectedChange: (state, action) => { state.wsConnected = action.payload },
        setDataState: (state, action) => { Object.assign(state, action.payload) },
        updateDataChange: (state, action) => { state.updateData = action.payload },
        dataFetchingChange: (state, action) => { state.dataFetching = action.payload }
    }
});

export const { 
    dataStateChange,
    wsConnectedChange,
    setDataState,
    updateDataChange,
    dataFetchingChange,
} = dataSlice.actions;
  
export default dataSlice.reducer;
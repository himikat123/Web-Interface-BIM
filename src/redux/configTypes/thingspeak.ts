export interface iThingspeakSend {
    period: number,
    channelID: string,
    wrkey: string,
    rdkey: string,
    fields: number[],
    types: number[],
    wsensors?: number[],
    wtypes?: number[]
}

export interface iThingspeakReceive {
    period: number | number[];
    channelID: string | string[];
    rdkey: string | string[];
    expire: number | number[];
    name?: string[];
    fields?: {
        name: string[][];
        units: string[][];
    };
}
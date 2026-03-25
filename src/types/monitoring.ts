export type EnvironmentType = 'Production' | 'Non-Production' | 'On-Premises';
export type ProbeType = 'Auto-detect' | 'HTTP' | 'TCP' | 'Auth';

export interface MonitoringUrl {
    id: string;
    url: string;
    region: string;
    environment: EnvironmentType;
    sslGroup: string;
    probeType: ProbeType;
    serverName: string;
    serverIp: string;
    responseTimeThreshold: string;
    customerGroup: string;
    isActive?: boolean;
}

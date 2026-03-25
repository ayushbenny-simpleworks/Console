export interface CustomerGroup {
    id: string;
    customer: string;
    workingHours: string;
    region: string;
    status: 'Active' | 'Inactive' | 'Pending';

    // Team / Ownership
    teamHead: string;
    technicalArchitect: string;
    scrumMaster: string;
    developer1: string;
    developer2: string;
    ba: string;
    infraSupport1: string;
    infraSupport2: string;

    // Technical Stack
    apiVersion: string;
    v3: string;
    os: string;
    php: string;
    database: string; // MySQL / MSSQL / MongoDB
    webServer: string; // Apache / Nginx
    nodeJs: string;

    // Config
    urls: string[];
}

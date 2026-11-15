// src/constants/apiConstants.js



const BASE_URL = '/api';

export const API_ENDPOINTS = {
    CAMPAIGNS: `${BASE_URL}/report`,
    CAMPAIGN_PREPARE: (campaignName: string, connectionId: string) => `${BASE_URL}/report/${campaignName}/connection/${connectionId}/prepare`,
    CAMPAIGN_START: (campaignName: string) => `${BASE_URL}/report/${campaignName}/start`,
    CAMPAIGN_DOWNLOAD: (campaignName: string) => `${BASE_URL}/report/${campaignName}/download`,
    //CAMPAIGN_CONTROLS: (campaignName: string) => `${BASE_URL}/campaigns/${campaignName}/controls`,
    CAMPAIGN_CONTROLS: (campaignName: string) => `${BASE_URL}/report/${campaignName}/controls`,

    CAMPAIGN_CONNECTIONS: `${BASE_URL}/campaignConnections`,

    //Exclusions
    EXCLUSIONS: `${BASE_URL}/exclusion`,
    EXCLUSIONS_EXPORT: `${BASE_URL}/exclusion/export`,

    //Users
    USERS: `${BASE_URL}/user`,
    USERS_EXPORT: `${BASE_URL}/user/export`,

    //Connections
    CONNECTIONS : `${BASE_URL}/connection`,
    TEST_CONNECTION:`${BASE_URL}/connections/test-connection`,

     //Controls
     CONTROLS : `${BASE_URL}/control`,
     CONTROLS_EXPORT: `${BASE_URL}/control/export`,
     //Entitlements
     ENTITLEMENTS : `${BASE_URL}/entitlement`,
     ENTITLEMENTS_EXPORT: `${BASE_URL}/entitlement/export`,
     ENTITLEMENTS_ACCESSLIST: `${BASE_URL}/accessSet`,
     ACCESSLIST: `${BASE_URL}/access`,

//Config
      CONFIG: {
        PASSWORD_POLICY: `${BASE_URL}/config/password-policy`,
        OIDC: `${BASE_URL}/config/oidc`
      },

      // Version & Changelog
      VERSION: `${BASE_URL}/version`,
      CHANGELOG: '/changelog.md'

    // Add more API endpoints as needed
};
export const environment = {
  name: 'dev',
  production: false,
  version: '0.1.0-dev',
  backend: {
    operations: import.meta.env.VITE_OPS_SERVER_URL || 'http://localhost:5000/api/v1',
    bulkConnector: import.meta.env.VITE_BULK_CONNECTOR_URL || 'http://localhost:5001',
    vouchers: import.meta.env.VITE_VOU_SERVER_URL || 'http://localhost:5000/api/v1',
    account: import.meta.env.VITE_ACT_SERVER_URL || 'http://localhost:5000/api/v1',
    registeringInstitutionId: import.meta.env.VITE_REGISTERING_INSTITUTION_ID || 'default',
  },
  oauth: {
    enabled: import.meta.env.VITE_OAUTH_ENABLED === 'true',
    type: import.meta.env.VITE_OAUTH_TYPE || 'keycloak',
    serverUrl: import.meta.env.VITE_OAUTH_SERVER_URL || '',
    realm: import.meta.env.VITE_OAUTH_REALM || 'paymenthub',
    clientId: import.meta.env.VITE_OAUTH_CLIENT_ID || 'opsapp',
  },
  tenant: import.meta.env.VITE_PLATFORM_TENANT_ID || 'gorilla',
}

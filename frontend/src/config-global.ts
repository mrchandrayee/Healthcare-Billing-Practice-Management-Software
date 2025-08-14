import packageJson from '../package.json';

// ----------------------------------------------------------------------

export const CONFIG = {
  site: {
    name: 'Practice Management System',
    serverUrl: process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:8000',
    assetURL: process.env.NEXT_PUBLIC_ASSET_URL ?? '',
    basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
    version: packageJson.version,
  },
  isStaticExport: JSON.parse(`${process.env.BUILD_STATIC_EXPORT || 'false'}`),
  /**
   * Auth
   * @method jwt | firebase | supabase | auth0
   */
  auth: {
    method: 'jwt' as const,
    skip: false,
    redirectPath: '/dashboard',
  },
} as const;
import { routesConfig } from './routes.config';

export const authConfig = {
  redirects: {
    afterLogin: routesConfig.dashboard,
    afterLogout: routesConfig.login,
    unauthenticated: routesConfig.login,
  },
  session: {
    cookieName: 'sb-session',
  },
} as const;

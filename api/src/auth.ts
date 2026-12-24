import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { drizzledb } from './db'; // your drizzle instance
import * as schema from './db/schema';

export const auth = betterAuth({
  database: drizzleAdapter(drizzledb, {
    provider: 'pg',
    schema,
  }),

  baseURL: process.env.BETTER_AUTH_URL,
  basePath: '/auth',
  trustedOrigins: ['https://annotationsanonymous.com', 'https://www.annotationsanonymous.com', 'http://localhost:5173'],

  // user: {
  //   additionalFields: {
  //     handle: {
  //       type: 'string',
  //       required: true,
  //       unique: true,
  //       input: true,
  //     },
  //     displayName: {
  //       type: 'string',
  //       required: true,
  //       unique: false,
  //       input: false,
  //     },
  //   },
  // },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      mapProfileToUser: async (profile) => {
        return { email: profile.email, name: profile.name };
      },
    },
  },
  //...other options
});

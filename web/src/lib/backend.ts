import { QueryClient } from '@tanstack/react-query';
import { createTRPCClient, httpBatchLink, routerType } from '@trpc/client';
import { createTRPCContext, createTRPCOptionsProxy } from '@trpc/tanstack-react-query';
import { createAuthClient } from 'better-auth/react';
import type { AppRouter } from '../../../api/src/appRouter';
import superjson from 'superjson';

export const { TRPCProvider, useTRPC, useTRPCClient } = createTRPCContext<AppRouter>();

export const queryClient = new QueryClient({});

export const trpcClient = createTRPCClient({
  router: routerType<AppRouter>(),
  links: [httpBatchLink({ url: 'https://api.annotationsanonymous.com/trpc', transformer: superjson })],
});

export const trpc = createTRPCOptionsProxy<AppRouter>({
  client: trpcClient,
  queryClient,
});

export const authClient = createAuthClient({
  baseURL: 'https://api.annotationsanonymous.com',
  basePath: '/auth',
  fetchOptions: { credentials: 'include' },
});

export type Session = typeof authClient.$Infer.Session;

import type { DbClient } from '@/repositories/types';

export function createMockDb(): DbClient {
  return {} as DbClient;
}

export function createMockDbWithAuth(userId: string) {
  return {
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: { id: userId } },
        error: null,
      }),
    },
  } as unknown as DbClient;
}

export function createMockDbWithNoAuth() {
  return {
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: null },
        error: null,
      }),
    },
  } as unknown as DbClient;
}

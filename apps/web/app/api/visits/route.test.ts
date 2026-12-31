// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GET, POST } from './route';

const client = vi.hoisted(() => ({
  fetch: vi.fn().mockResolvedValue(886),
  createIfNotExists: vi.fn(),
  patch: vi.fn().mockReturnThis(),
  setIfMissing: vi.fn().mockReturnThis(),
  inc: vi.fn().mockReturnThis(),
  commit: vi.fn().mockResolvedValue({ visits: 887 }),
}));

vi.mock('@/lib/sanity/writeClient', () => ({ writeClient: client }));

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

describe('visit totals', () => {
  it('counts the historical visits just once and only increments the new count by one', async () => {
    vi.stubEnv('VERCEL_ENV', 'production');
    vi.stubEnv('VISIT_COUNTER_READ_ONLY', 'false');
    expect(await (await GET()).json()).toEqual({ visits: 17886 });
    expect(await (await POST()).json()).toEqual({ visits: 17887 });
    expect(client.inc).toHaveBeenCalledWith({ visits: 1 });
    expect(client.inc).toHaveBeenCalledTimes(1);
  });

  it('reads the total without any mutations in a preview', async () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    expect(await (await POST()).json()).toEqual({ visits: 17886 });
    expect(client.createIfNotExists).not.toHaveBeenCalled();
    expect(client.patch).not.toHaveBeenCalled();
  });
});

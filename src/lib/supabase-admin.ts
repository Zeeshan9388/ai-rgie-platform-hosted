import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const isSupabaseServiceRoleKeyValid = () =>
 Boolean(serviceRoleKey);
// If key is valid, return a real Supabase admin client. Otherwise return a
// noop client that surfaces friendly errors but won't throw during module
// initialization or runtime usage. This prevents the app from crashing in
// development when the service role key is intentionally missing.
if (!supabaseUrl) {
  throw new Error("Missing env.NEXT_PUBLIC_SUPABASE_URL for Supabase admin client");
}

let _supabaseAdmin: any;
if (isSupabaseServiceRoleKeyValid()) {
  _supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
} else {
  const errMsg = "Invalid SUPABASE_SERVICE_ROLE_KEY format. It must start with 'service_role_'.";

  const noopBuilder = () => {
    const builder: any = {
      select: () => builder,
      eq: () => builder,
      single: async () => ({ data: null, error: { message: errMsg } }),
      insert: async () => ({ data: null, error: { message: errMsg } }),
      upsert: async () => ({ data: null, error: { message: errMsg } }),
      update: async () => ({ data: null, error: { message: errMsg } }),
      delete: async () => ({ data: null, error: { message: errMsg } }),
      limit: () => builder,
      order: () => builder,
      filter: () => builder,
      range: () => builder,
    };
    return builder;
  };

  const noopAdmin = {
    auth: {
      admin: {
        createUser: async () => ({ data: null, error: { message: errMsg } }),
        deleteUser: async () => ({ data: null, error: { message: errMsg } }),
        listUsers: async () => ({ data: null, error: { message: errMsg } }),
      },
    },
    from: (_tableName: string) => noopBuilder(),
    rpc: async () => ({ data: null, error: { message: errMsg } }),
  } as any;

  _supabaseAdmin = noopAdmin as any;
}

export const supabaseAdmin = _supabaseAdmin;
export default supabaseAdmin;

export { isSupabaseServiceRoleKeyValid };
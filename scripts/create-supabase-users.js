// Load environment variables from .env.local when running the script
require("dotenv").config({ path: ".env.local" });
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "";

if (!supabaseUrl) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL in .env.local");
  process.exit(1);
}

const usingAdmin = Boolean(supabaseServiceRoleKey);

let supabaseAdmin = null;
let supabaseAnon = null;

if (usingAdmin) {
  supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false },
  });
  console.log("Using Supabase admin client (service role key).");
} else if (anonKey) {
  supabaseAnon = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false },
  });
  console.log(
    "Service role key missing or invalid — falling back to anon client. Some profile inserts may fail due to RLS.",
  );
} else {
  console.error(
    "No valid Supabase keys found. Set SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local",
  );
  process.exit(1);
}

const accounts = [
  {
    role: "admin",
    email: "admin@example.com",
    password: "Admin1234!",
    full_name: "AI Rige Admin",
    company: "AI Rige Platform",
  },
  {
    role: "user",
    email: "user@example.com",
    password: "User1234!",
    full_name: "AI Rige User",
    company: "AI Rige Platform",
  },
];

async function createAccount(account) {
  console.log(`Creating ${account.role} account: ${account.email}`);
  try {
    if (usingAdmin && supabaseAdmin) {
      const { data: authData, error: authError } =
        await supabaseAdmin.auth.admin.createUser({
          email: account.email,
          password: account.password,
          email_confirm: true,
        });

      if (authError) {
        console.error(
          `Failed to create auth user for ${account.email}:`,
          authError.message,
        );
        return;
      }

      if (!authData.user) {
        console.error(`Supabase auth returned no user for ${account.email}`);
        return;
      }

      const { error: profileError } = await supabaseAdmin.from("users").upsert(
        {
          id: authData.user.id,
          email: account.email,
          full_name: account.full_name,
          company: account.company,
          role: account.role,
        },
        { onConflict: ["id"] },
      );

      if (profileError) {
        console.error(
          `Failed to create profile for ${account.email}:`,
          profileError.message,
        );
        return;
      }

      console.log(
        `Created ${account.role} account ${account.email} with password ${account.password}`,
      );
    } else if (supabaseAnon) {
      // Fallback to anon sign-up. This will create an auth user but may require email confirmation.
      const { data, error } = await supabaseAnon.auth.signUp({
        email: account.email,
        password: account.password,
      });
      if (error) {
        console.error(
          `Anon signUp failed for ${account.email}:`,
          error.message,
        );
        return;
      }

      console.log(
        `Signed up ${account.email} via anon client. Email confirmation may be required.`,
      );

      // Try to sign in to get the user id (works if email confirmation is not required)
      try {
        const { data: signInData, error: signInError } =
          await supabaseAnon.auth.signInWithPassword({
            email: account.email,
            password: account.password,
          });

        if (signInError) {
          console.log(
            `Sign-in after signup not available for ${account.email}: ${signInError.message}`,
          );
          console.log(
            "You may need to confirm the email before profile creation.",
          );
          return;
        }

        const userId = signInData?.user?.id;
        if (userId) {
          // Attempt to upsert profile with anon client (may fail due to RLS)
          const { error: profileError } = await supabaseAnon
            .from("users")
            .upsert(
              {
                id: userId,
                email: account.email,
                full_name: account.full_name,
                company: account.company,
                role: account.role,
              },
              { onConflict: ["id"] },
            );

          if (profileError) {
            console.log(
              `Profile creation with anon client failed: ${profileError.message}`,
            );
            console.log(
              "If RLS prevents inserts, use the service role key to create profiles.",
            );
            return;
          }

          console.log(`Created profile for ${account.email} via anon client.`);
        }
      } catch (err) {
        console.error(
          `Post-signup processing error for ${account.email}:`,
          err?.message || err,
        );
      }
    }
  } catch (err) {
    console.error(
      `Error creating account ${account.email}:`,
      err?.message || err,
    );
  }
}

(async () => {
  for (const account of accounts) {
    await createAccount(account);
  }
  console.log("Done.");
})();

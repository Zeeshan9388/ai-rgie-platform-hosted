// Validate SUPABASE_SERVICE_ROLE_KEY by making a lightweight admin call,
// then run the seeder script if validation succeeds.
require("dotenv").config({ path: ".env.local" });
const { createClient } = require("@supabase/supabase-js");
const { execSync } = require("child_process");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.error(
    "Missing Supabase env vars. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local",
  );
  process.exit(1);
}

if (!supabaseServiceRoleKey) {
  console.error("Missing SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: { persistSession: false },
});

async function validate() {
  try {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({
      perPage: 1,
    });
    if (error) {
      console.error(
        "Supabase admin validation failed:",
        error.message || error,
      );
      process.exit(1);
    }
    console.log("Supabase admin client validated. Sample user count check OK.");
    // Run the existing seeder
    console.log("Running seeder: scripts/create-supabase-users.js");
    execSync("node scripts/create-supabase-users.js", { stdio: "inherit" });
  } catch (err) {
    console.error("Validation error:", err?.message || String(err));
    process.exit(1);
  }
}

validate();

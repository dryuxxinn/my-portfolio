import { config } from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { fallbackCertificates } from "../src/modules/certificates/fallback";
import { fallbackProfile } from "../src/modules/profile/fallback";
import { fallbackProjects } from "../src/modules/projects/fallback";
import {
  fallbackEducations,
  fallbackExperiences,
  fallbackSkills,
  fallbackTools,
} from "../src/modules/resume/fallback";

config({ path: path.resolve(process.cwd(), ".env.local") });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const skipUpload = process.argv.includes("--skip-upload");
const BUCKET = "portfolio-media";

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const uploadedCache = new Map<string, string>();

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const map: Record<string, string> = {
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".pdf": "application/pdf",
  };
  return map[ext] ?? "application/octet-stream";
}

function toStorageKey(localPublicPath: string, folder: string): string {
  const baseName = path
    .basename(localPublicPath)
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9._-]/g, "");
  return `${folder}/${baseName}`;
}

async function resolveMediaUrl(url: string, folder: string): Promise<string> {
  if (skipUpload || /^https?:\/\//i.test(url)) {
    return url;
  }

  if (uploadedCache.has(url)) {
    return uploadedCache.get(url)!;
  }

  const relativePath = url.replace(/^\/+/, "");
  const fullPath = path.resolve(process.cwd(), "public", relativePath);

  if (!fs.existsSync(fullPath)) {
    console.warn(`File tidak ditemukan, pakai URL asli: ${fullPath}`);
    return url;
  }

  const storageKey = toStorageKey(relativePath, folder);
  const fileBuffer = fs.readFileSync(fullPath);

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(storageKey, fileBuffer, {
      contentType: getMimeType(fullPath),
      upsert: true,
    });

  if (error) {
    throw new Error(`Gagal upload ${relativePath}: ${error.message}`);
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(storageKey);
  uploadedCache.set(url, data.publicUrl);
  console.log(`Uploaded: ${relativePath} -> ${storageKey}`);
  return data.publicUrl;
}

async function seed() {
  console.log(
    `Mulai seeding ke Supabase (${skipUpload ? "tanpa upload storage" : "dengan upload ke bucket portfolio-media"})...`
  );

  // 1. Profile Settings
  const profileImageUrl = await resolveMediaUrl(
    fallbackProfile.profile_image_url,
    "profile"
  );
  const cvPdfUrl = await resolveMediaUrl(fallbackProfile.cv_pdf_url, "cv");

  const { error: profileError } = await supabase
    .from("profile_settings")
    .upsert(
      {
        id: 1,
        ...fallbackProfile,
        profile_image_url: profileImageUrl,
        cv_pdf_url: cvPdfUrl,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
  if (profileError) throw profileError;
  console.log("Seeded: profile_settings");

  // 2. Experiences
  await supabase.from("experiences").delete().neq("sort_order", -9999);
  const { error: expError } = await supabase
    .from("experiences")
    .insert(fallbackExperiences.map(({ id: _id, ...rest }) => rest));
  if (expError) throw expError;
  console.log(`Seeded: experiences (${fallbackExperiences.length})`);

  // 3. Educations
  await supabase.from("educations").delete().neq("sort_order", -9999);
  const { error: eduError } = await supabase
    .from("educations")
    .insert(fallbackEducations.map(({ id: _id, ...rest }) => rest));
  if (eduError) throw eduError;
  console.log(`Seeded: educations (${fallbackEducations.length})`);

  // 4. Skills
  await supabase.from("skills").delete().neq("sort_order", -9999);
  const { error: skillError } = await supabase
    .from("skills")
    .insert(fallbackSkills.map(({ id: _id, ...rest }) => rest));
  if (skillError) throw skillError;
  console.log(`Seeded: skills (${fallbackSkills.length})`);

  // 5. Tools
  await supabase.from("tools").delete().neq("sort_order", -9999);
  const toolsPayload = await Promise.all(
    fallbackTools.map(async ({ id: _id, ...rest }) => ({
      ...rest,
      icon_url: await resolveMediaUrl(rest.icon_url, "tools"),
    }))
  );
  const { error: toolError } = await supabase
    .from("tools")
    .insert(toolsPayload);
  if (toolError) throw toolError;
  console.log(`Seeded: tools (${toolsPayload.length})`);

  // 6. Certificates
  await supabase.from("certificates").delete().neq("sort_order", -9999);
  const certsPayload = await Promise.all(
    fallbackCertificates.map(async ({ id: _id, ...rest }) => ({
      ...rest,
      image_url: await resolveMediaUrl(
        rest.image_url,
        `certificates/${rest.category}`
      ),
    }))
  );
  const { error: certError } = await supabase
    .from("certificates")
    .insert(certsPayload);
  if (certError) throw certError;
  console.log(`Seeded: certificates (${certsPayload.length})`);

  // 7. Projects
  const projectsPayload = await Promise.all(
    fallbackProjects.map(async ({ id: _id, ...rest }) => ({
      ...rest,
      thumbnail_url: await resolveMediaUrl(rest.thumbnail_url, "projects"),
      gallery_urls: await Promise.all(
        rest.gallery_urls.map((u) => resolveMediaUrl(u, "projects"))
      ),
      thumbnail_grid_urls: await Promise.all(
        (rest.thumbnail_grid_urls ?? rest.gallery_urls).map((u) =>
          resolveMediaUrl(u, "projects")
        )
      ),
      updated_at: new Date().toISOString(),
    }))
  );

  const { error: projectError } = await supabase
    .from("projects")
    .upsert(projectsPayload, { onConflict: "slug" });
  if (projectError) throw projectError;
  console.log(`Seeded: projects (${projectsPayload.length})`);

  console.log("Seeding selesai!");
}

seed().catch((err) => {
  console.error("Seeding gagal:", err);
  process.exit(1);
});

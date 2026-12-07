import { revalidatePath } from "next/cache";

export function revalidatePortfolio(slugs?: (string | undefined | null)[]) {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/project");
  revalidatePath("/contact");

  if (slugs) {
    for (const slug of slugs) {
      if (slug) {
        revalidatePath(`/project/${slug}`);
      }
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/profile");
  revalidatePath("/admin/resume");
  revalidatePath("/admin/certificates");
  revalidatePath("/admin/projects");
}

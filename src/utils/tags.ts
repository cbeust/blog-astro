/**
 * URL slug of a tag: lowercase, accents stripped, every run of other
 * characters turned into a single dash. "TestNG" and "testng" share the
 * slug "testng", "Video Games" becomes "video-games".
 */
export function tagSlug(tag: string): string {
  const slug = tag
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || encodeURIComponent(tag.trim().toLowerCase());
}

export interface TagGroup {
  slug: string;
  /** The most used spelling of the tag, shown to readers. */
  label: string;
}

/**
 * Groups tags that share a slug, so that "TestNG" and "testng" lead to
 * one page. The label is the spelling used most often.
 */
export function groupTags(tags: string[]): TagGroup[] {
  const counts = new Map<string, Map<string, number>>();
  for (const tag of tags.filter(Boolean)) {
    const slug = tagSlug(tag);
    const spellings = counts.get(slug) ?? new Map<string, number>();
    spellings.set(tag, (spellings.get(tag) ?? 0) + 1);
    counts.set(slug, spellings);
  }
  return [...counts].map(([slug, spellings]) => ({
    slug,
    label: [...spellings].sort((a, b) => b[1] - a[1])[0][0],
  }));
}

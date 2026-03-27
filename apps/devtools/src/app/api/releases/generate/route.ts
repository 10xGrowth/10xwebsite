import { NextResponse } from "next/server";
import { generateReleaseDraft } from "@/lib/release-generator";
import { writeReleaseFile, releaseFileExists } from "@/lib/markdown";

export async function POST() {
  try {
    const { slug, content } = generateReleaseDraft();

    // If a file with today's date already exists, append a suffix
    let finalSlug = slug;
    let counter = 1;
    while (releaseFileExists(finalSlug)) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    writeReleaseFile(finalSlug, content);

    return NextResponse.json({ slug: finalSlug, ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to generate release draft";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

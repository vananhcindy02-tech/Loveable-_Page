import viData from "./hah-ai.json";
import type { Content } from "@/i18n/LanguageProvider";

/**
 * @deprecated Static Vietnamese content. Use `useContent()` from
 * `@/i18n/LanguageProvider` for locale-aware content.
 */
export const content = viData as Content;
export type { Content };

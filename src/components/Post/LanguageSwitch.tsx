import Link from "next/link";
import { LANG_NAMES, postPath, type Lang } from "@/lib/i18n";

interface LanguageSwitchProps {
  slug: string;
  current: Lang;
  langs: Lang[];
}

// The languages a post can be read in, each named in its own language.
export const LanguageSwitch: React.FC<LanguageSwitchProps> = ({ slug, current, langs }) => (
  <nav aria-label="Language" lang="en">
    <ul className="flex items-center gap-4">
      {langs.map((lang) => (
        <li key={lang} lang={lang}>
          {lang === current ? (
            <span aria-current="page" className="font-semibold text-foreground">
              {LANG_NAMES[lang]}
            </span>
          ) : (
            // the ::after pads the hit area to 44px without moving the line
            <Link
              href={postPath(slug, lang)}
              hrefLang={lang}
              className="relative underline underline-offset-4 decoration-muted-foreground hover:text-primary transition-colors after:absolute after:-inset-x-2 after:-inset-y-3.5"
            >
              {LANG_NAMES[lang]}
            </Link>
          )}
        </li>
      ))}
    </ul>
  </nav>
);

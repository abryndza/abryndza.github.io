import { SocialLinks } from "@/shared/components/social-links";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="app-layout">
      <div className="flex flex-col items-center justify-between border-t border-border py-6 tablet:flex-row-reverse tablet:py-4">
        <SocialLinks />

        <div className="my-2 flex flex-col items-center gap-1 text-center text-sm text-muted-foreground tablet:items-start tablet:text-left">
          <span>© {year} Adam Bryndza</span>
          <span>
            Wygląd mocno inspirowany motywem{" "}
            <a
              href="https://github.com/satnaing/astro-paper"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-accent"
            >
              AstroPaper
            </a>{" "}
            (
            <a
              href="https://github.com/abryndza/abryndza.github.io/blob/master/THIRD_PARTY_NOTICES.md"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-accent"
            >
              licencja MIT
            </a>
            )
          </span>
        </div>
      </div>
    </footer>
  );
};

import { useTranslations } from "next-intl";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

import { profile, socialLinks } from "@/data/profile";

import { Reveal } from "@/components/common/reveal";
import { SocialLinks } from "@/components/common/social-links";
import { Container } from "@/components/layout/container";

export function Contact() {
  const t = useTranslations("Contact");
  const hero = useTranslations("Hero");
  const common = useTranslations("Common");
  const contactHref =
    profile.contactHref ??
    (profile.email
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
      : undefined);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container>
        <Reveal>
          <div className="portfolio-card overflow-hidden px-5 py-10 hover:translate-y-0 sm:px-8 sm:py-12 lg:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center">{t("eyebrow")}</p>
              <h2 id="contact-heading" className="section-title mt-4 text-balance">
                {t("title")}
              </h2>
              <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base">
                {t("description")}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {contactHref ? (
                  <a
                    href={contactHref}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring focus-visible:ring-offset-background inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:hover:translate-y-0 sm:w-auto"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    {t("action")}
                  </a>
                ) : (
                  <p className="text-muted-foreground text-sm">{common("contactComingSoon")}</p>
                )}
                <a
                  href="#home"
                  className="border-border text-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border px-6 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
                >
                  <ArrowUp className="size-4" aria-hidden="true" />
                  {common("backToTop")}
                </a>
              </div>
            </div>

            <ul className="border-border/70 mx-auto mt-10 grid max-w-4xl gap-4 border-t pt-8 text-sm sm:grid-cols-3">
              {profile.email ? (
                <li className="flex min-w-0 items-start gap-3">
                  <span className="icon-tile mt-0.5 size-9 rounded-lg">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                      {hero("emailLabel")}
                    </p>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                      title={profile.email}
                      className="text-foreground hover:text-primary mt-1 block truncate font-medium transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                </li>
              ) : null}

              {profile.phone ? (
                <li className="flex min-w-0 items-start gap-3">
                  <span className="icon-tile mt-0.5 size-9 rounded-lg">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                      {hero("phoneLabel")}
                    </p>
                    <a
                      href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                      className="text-foreground hover:text-primary mt-1 block font-medium transition-colors"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </li>
              ) : null}

              <li className="flex min-w-0 items-start gap-3">
                <span className="icon-tile mt-0.5 size-9 rounded-lg">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                    {t("locationLabel")}
                  </p>
                  <p className="text-foreground mt-1 font-medium">{hero("location")}</p>
                </div>
              </li>
            </ul>

            {socialLinks.length > 0 ? (
              <SocialLinks
                links={socialLinks}
                label={t("socialLabel")}
                className="mt-8 justify-center"
              />
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

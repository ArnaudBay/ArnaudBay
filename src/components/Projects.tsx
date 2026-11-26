import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeUp, staggerContainer } from "../utils/animations";
import type { SiteLanguage } from "./Layout";
import { urlFor } from "../sanity/client";
import { useSanityQuery } from "../sanity/useSanityQuery";
import { PROJECTS_QUERY, type ProjectDoc } from "../sanity/queries";

const labels = {
  fr: { title: "Projets", loading: "Chargement…", empty: "Aucun projet pour l'instant." },
  en: { title: "Projects", loading: "Loading…", empty: "No projects yet." },
};

const Projects = ({ language }: { language: SiteLanguage }) => {
  const projects = useSanityQuery<ProjectDoc[]>(PROJECTS_QUERY, {}, []);

  return (
    <motion.section id="projects" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="section-block">
      <div className="page-container">
        {/* En-tête centré */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl text-foreground md:text-5xl">{labels[language].title}</h2>
        </div>

        {projects === undefined ? null : projects.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">{labels[language].empty}</p>
        ) : (
          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto max-w-3xl border-t border-border"
          >
            {projects.map((project, index) => {
              const description = language === "fr" ? project.descriptionFr : project.descriptionEn;
              const badge = language === "fr" ? project.badgeFr : project.badgeEn;
              const imageUrl = project.image
                ? urlFor(project.image)?.width(240).height(160).fit("crop").auto("format").quality(80).url() ?? "/placeholder.svg"
                : null;
              const techs = (project.techs || []).slice(0, 5);

              const row = (
                <div className="group relative -mx-3 flex items-center gap-4 rounded-xl px-3 py-5 transition-colors duration-300 hover:bg-foreground/[0.03] md:gap-6 md:py-6">
                  {/* Numéro */}
                  <span className="w-7 shrink-0 text-sm font-medium tabular-nums text-[#9c6a45]/70 md:text-base">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Corps : titre + description + techs */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <h3 className="truncate text-lg text-foreground transition-colors group-hover:text-[#9c6a45] md:text-xl">
                        {project.title}
                      </h3>
                      {badge ? (
                        <span className="hidden shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground/70 sm:inline">
                          {badge}
                        </span>
                      ) : null}
                    </div>
                    {description ? (
                      <p className="mt-1 truncate text-sm font-medium text-foreground/70">{description}</p>
                    ) : null}
                    {techs.length ? (
                      <p className="mt-1.5 truncate text-xs text-muted-foreground/70">{techs.join(" · ")}</p>
                    ) : null}
                  </div>

                  {/* Aperçu de l'image, révélé au survol (desktop uniquement) */}
                  {imageUrl ? (
                    <div className="pointer-events-none absolute right-12 top-1/2 z-10 hidden h-16 w-24 -translate-y-1/2 scale-95 overflow-hidden rounded-lg opacity-0 shadow-xl ring-1 ring-black/5 transition duration-300 group-hover:scale-100 group-hover:opacity-100 md:block">
                      <img src={imageUrl} alt="" loading="lazy" width={240} height={160} className="h-full w-full object-cover" />
                    </div>
                  ) : null}

                  {/* Flèche */}
                  {project.url ? (
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  ) : null}
                </div>
              );

              return (
                <motion.li key={project._id} variants={fadeUp} className="border-b border-border">
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noreferrer" aria-label={project.title} className="block">
                      {row}
                    </a>
                  ) : (
                    row
                  )}
                </motion.li>
              );
            })}
          </motion.ol>
        )}
      </div>
    </motion.section>
  );
};

export default Projects;

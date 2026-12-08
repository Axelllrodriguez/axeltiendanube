import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { getProjectUrl, projects, type Project } from '@/lib/data/projects'
import { getFormUrl } from '@/lib/site-config'
import { Container, CtaLink, PlaceholderTag, SectionHeading } from '@/components/primitives'
import { Reveal } from '@/components/reveal'

function ScreenPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.025)_0_10px,transparent_10px_20px)] text-muted-foreground">
      <ImageIcon className="size-5" aria-hidden />
      <span className="text-[11px] font-medium">{label}</span>
    </div>
  )
}

function ProjectMockup({ project }: { project: Project }) {
  return (
    <div className="relative px-6 pt-8 pb-4 sm:px-8">
      <div className="overflow-hidden rounded-xl border border-border bg-[#0a0d18] transition-transform duration-700 group-hover:-translate-y-1.5">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
        </div>
        <div className="relative aspect-[16/10]">
          {project.desktopImage ? (
            <Image src={project.desktopImage} alt={`Captura desktop de ${project.brand}`} fill sizes="(min-width: 1024px) 400px, 90vw" className="object-cover object-top" />
          ) : (
            <ScreenPlaceholder label="Captura desktop" />
          )}
        </div>
      </div>
      <div className="absolute right-3 bottom-0 w-[28%] overflow-hidden rounded-xl border-4 border-[#0a0d18] bg-background shadow-[0_20px_50px_-10px_rgb(0_0_0/0.9)] transition-transform duration-700 group-hover:-translate-y-3 sm:right-5">
        <div className="relative aspect-[9/17]">
          {project.mobileImage ? (
            <Image src={project.mobileImage} alt={`Captura mobile de ${project.brand}`} fill sizes="120px" className="object-cover object-top" />
          ) : (
            <ScreenPlaceholder label="Mobile" />
          )}
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="proyectos-title"
          eyebrow="Proyectos"
          title="Proyectos que toman forma."
          description="Cada negocio tiene una identidad, una historia y objetivos diferentes. Por eso, cada tienda se diseña pensando en las necesidades de su marca y sus clientes."
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const projectUrl = p.placeholder ? '' : getProjectUrl(p)
            return (
              <li key={`${p.brand}-${i}`}>
                <Reveal delay={i * 90} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-500 hover:border-sky/35">
                    <div className="relative bg-gradient-to-b from-night/80 to-transparent">
                      {p.placeholder && (
                        <div className="absolute top-4 left-4 z-10">
                          <PlaceholderTag />
                        </div>
                      )}
                      <ProjectMockup project={p} />
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="rounded-full bg-brand/20 px-2.5 py-1 font-medium text-sky">{p.work}</span>
                        <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">{p.industry}</span>
                      </div>
                      <h3 className="text-xl font-bold">{p.brand}</h3>
                      <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>
                      {projectUrl ? (
                        <CtaLink href={projectUrl} variant="ghost" className="w-fit min-h-11 px-5 text-sm">
                          Visitar proyecto
                        </CtaLink>
                      ) : (
                        <p className="text-sm text-muted-foreground/80">El enlace al proyecto se agrega al publicarlo.</p>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-border bg-surface p-7 sm:flex-row sm:items-center sm:p-8">
          <p className="max-w-xl text-pretty text-lg leading-relaxed">
            ¿Querés que tu tienda sea el próximo proyecto de esta galería?
          </p>
          <CtaLink href={getFormUrl()}>Hablemos de tu proyecto</CtaLink>
        </Reveal>
      </Container>
    </section>
  )
}

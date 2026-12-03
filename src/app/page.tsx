"use client";
import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { CategoryCard } from "@/components/category-card";
import { ResumeCard } from "@/components/resume-card";
import { WorkArchiveCard } from "@/components/work-archive-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { WORK_ARCHIVE_COMPANIES } from "@/data/work_archive";
import { config } from "@/data/config";
import { getTopCategories, categoryToSlug } from "@/lib/projects";
import Link from "next/link";
import { BlogPreview } from "@/components/blog-preview";
import Markdown from "react-markdown";
import { motion } from "framer-motion";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {

  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10 max-w-2xl mx-auto w-full py-12 sm:py-24 px-6">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            >
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                // Show current position when multiple roles exist
                // @ts-ignore allow mixed shapes for work items
                subtitle={
                  // @ts-ignore
                  work.positions && work.positions.length > 0
                    ? // @ts-ignore
                      `${work.positions[0].title}${work.positions[0].employmentType ? ` · ${work.positions[0].employmentType}` : ""}`
                    : // @ts-ignore
                      work.title
                }
                href={work.href}
                badges={work.badges}
                // compute period: if positions exist, use first start to last end
                // @ts-ignore allow optional positions
                period={
                  // @ts-ignore
                  work.positions && work.positions.length > 0
                    ? // @ts-ignore
                      `${work.positions[work.positions.length - 1].start} - ${
                        // @ts-ignore
                        work.positions[0].end
                      }`
                    : `${work.start} - ${work.end ?? "Present"}`
                }
                // @ts-ignore bullets for single-role entries
                bullets={work.bullets}
                // @ts-ignore pass positions when available
                positions={work.positions}
                // @ts-ignore legacy description fallback
                description={work.description}
                // @ts-ignore isDefaultOpen for work items
                defaultOpen={work.isDefaultOpen ?? false}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                <Badge key={skill}>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      {DATA.publications && DATA.publications.length > 0 && (
        <section id="publications">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 10.5}>
              <h2 className="text-xl font-bold">Publications</h2>
            </BlurFade>
            {DATA.publications.map((pub, id) => (
              <BlurFade key={pub.title} delay={BLUR_FADE_DELAY * 10.6 + id * 0.05}>
                <div className="rounded-lg border bg-card p-4 text-card-foreground">
                  <h3 className="font-semibold text-sm leading-tight">{pub.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{pub.authors}</p>
                  <p className="text-xs text-muted-foreground mt-1">{pub.venue}</p>
                  <div className="flex gap-2 mt-2">
                    <Link
                      href={pub.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-500 hover:underline"
                    >
                      DOI
                    </Link>
                    <Link
                      href={pub.arxiv}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-500 hover:underline"
                    >
                      arXiv
                    </Link>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>
      )}
      <section id="projects">
        <div className="space-y-12 w-full py-6">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my projects
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  I&apos;ve worked on a variety of projects, from simple
                  websites to complex applications.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 max-w-[1000px] mx-auto">
            {getTopCategories(DATA.projects, 5).map((categoryData, id) => (
              <BlurFade
                key={categoryData.category}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              >
                <CategoryCard
                  category={categoryData.category}
                  projectCount={categoryData.count}
                  href={`/projects?category=${categoryToSlug(categoryData.category)}`}
                />
              </BlurFade>
            ))}
          </div>
          <div className="flex items-center justify-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Link
                href="/projects"
                className="shadow-2xl bg-white text-black px-4 py-2 text-sm rounded-md hover:bg-gray-200 transition-colors"
              >
                Show All Projects
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      {config.enableBlog && (
        <section id="blog">
          <div className="space-y-12 w-full py-6">
            <BlurFade delay={BLUR_FADE_DELAY * 11.5}>
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                    Read my latest thoughts
                  </h2>
                  <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Short notes on software, learning, and building things.
                  </p>
                </div>
              </div>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 12}>
              <BlogPreview limit={3} />
            </BlurFade>
          </div>
        </section>
      )}
      {config.enableWorkArchive && (
        <section id="work-archive">
          <div className="space-y-12 w-full py-6">
            <BlurFade delay={BLUR_FADE_DELAY * 12.5}>
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                    Work Archive
                  </h2>
                  <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Detailed experiences and projects from my work journey.
                  </p>
                </div>
              </div>
            </BlurFade>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-2 max-w-[1000px] mx-auto">
              {WORK_ARCHIVE_COMPANIES.map((company, id) => (
                <BlurFade
                  key={company.slug}
                  delay={BLUR_FADE_DELAY * 13 + id * 0.05}
                >
                  <WorkArchiveCard
                    company={company.name}
                    logoUrl={company.logoUrl}
                    href={`/work-archive?company=${company.slug}`}
                  />
                </BlurFade>
              ))}
            </div>
            <div className="flex items-center justify-center w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Link
                  href="/work-archive"
                  className="shadow-2xl bg-muted text-foreground px-4 py-2 text-sm rounded-md hover:bg-muted/80 transition-colors"
                >
                  View All Work Archive
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      )}
      <section id="hackathons">
        <div className="space-y-12 w-full py-6">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Hackathons
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  During my time in university, I participated in {DATA.hackathons.length}+
                  hackathons. People from around the country would come together
                  and build incredible things in 1-2 days.
                </p>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
              {DATA.hackathons.map((project, id) => (
                <BlurFade
                  key={project.title + project.dates}
                  delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                >
                  <HackathonCard
                    title={project.title}
                    description={project.description}
                    location={project.location}
                    dates={project.dates}
                    image={project.image}
                    links={project.links}
                  />
                </BlurFade>
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>
      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-6">
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Want to chat? Just shoot me a dm{" "}
                <Link
                  href={DATA.contact.social.X.url}
                  className="text-blue-500 hover:underline"
                >
                  with a direct question on twitter
                </Link>{" "}
                and I&apos;ll respond whenever I can. I will ignore all
                soliciting.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}

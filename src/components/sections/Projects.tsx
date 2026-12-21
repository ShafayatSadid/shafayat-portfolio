// src/components/sections/Projects.tsx
"use client";

import { useEffect, useState } from "react";
import * as motion from "motion/react-client";
import type { Variants } from "motion/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { getProjects } from "@/lib/api";
import { Project } from "@/types/project";

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to load projects:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24">
      {/* Section Header */}
      <div className="mb-12 text-center md:mb-16">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          A selection of my recent full-stack work, focusing on real-world
          problems and clean architecture.
        </p>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-[340px] animate-pulse rounded-2xl border bg-muted/50"
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <p className="text-center text-muted-foreground">No projects found.</p>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto w-full"
        >
          <Carousel className="w-full">
            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem
                  key={project._id}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <ProjectCard project={project} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Desktop Arrows */}
            <CarouselPrevious className="hidden lg:flex -left-14 h-11 w-11" />
            <CarouselNext className="hidden lg:flex -right-14 h-11 w-11" />

            {/* Mobile / Tablet Arrows */}
            <div className="mt-8 flex justify-center gap-4 lg:hidden">
              <CarouselPrevious className="relative left-0 top-0 translate-y-0 h-10 w-10" />
              <CarouselNext className="relative right-0 top-0 translate-y-0 h-10 w-10" />
            </div>
          </Carousel>
        </motion.div>
      )}
    </section>
  );
}
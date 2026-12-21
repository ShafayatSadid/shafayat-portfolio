// src/app/my-work/page.tsx
"use client";

import { useEffect, useState } from "react";
import * as motion from "motion/react-client";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { getProjects } from "@/lib/api";
import { Project } from "@/types/project";

export default function MyWorkPage() {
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
    <main className="mx-auto min-h-[80vh] max-w-6xl px-4 py-24">
      <div className="mb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          My <span className="text-primary">Work</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          A complete showcase of my recent full-stack projects and technical expertise.
        </p>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[400px] animate-pulse rounded-2xl border bg-muted"
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <p className="text-center text-muted-foreground">No projects found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
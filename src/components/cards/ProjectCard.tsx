// src/components/cards/ProjectCard.tsx
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:border-primary/40 hover:shadow-md">
      {/* Image Side — Details-এ নিয়ে যাবে */}
      <Link
        href={`/my-work/${project._id}`}
        className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden border-b bg-muted/30"
      >
        <Image
          src={project.image}
          alt={project.title}
          width={800}
          height={500}
          priority={index === 0}
          unoptimized
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      {/* Content Side */}
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-1.5 font-mono text-xs font-semibold text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>

        <Link href={`/my-work/${project._id}`}>
          <h3 className="mb-2 line-clamp-1 text-lg font-bold tracking-tight transition-colors hover:text-primary md:text-xl">
            {project.title}
          </h3>
        </Link>

        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Action Buttons */}
        <div className="mt-auto flex items-center gap-2 border-t pt-4">
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "flex-1 gap-1.5 rounded-full"
            )}
          >
            Live Demo
            <ExternalLink className="size-3.5" />
          </Link>
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "flex-1 gap-1.5 rounded-full"
            )}
          >
            <SiGithub className="size-4" />
            Repo
          </Link>
        </div>
      </div>
    </div>
  );
}
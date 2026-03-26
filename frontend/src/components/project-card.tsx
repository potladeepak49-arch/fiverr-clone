import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/types";
import { formatDistanceToNow } from 'date-fns';
import { PlaceHolderImages } from "@/lib/placeholder-images";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const projectImage = project.imageId ? PlaceHolderImages.find(img => img.id === project.imageId) : undefined;

  return (
    <Card className="flex flex-col h-full transition-shadow duration-300 shadow-sm hover:shadow-lg overflow-hidden">
      {projectImage && (
        <div className="relative w-full aspect-[3/2]">
            <Image
                src={projectImage.imageUrl}
                alt={project.title}
                fill
                className="object-cover"
                data-ai-hint={projectImage.imageHint}
            />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg leading-snug font-headline">
          <Link href={`/projects/${project.id}`} className="hover:text-primary">
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription>
          Posted {formatDistanceToNow(new Date(project.postedAt), { addSuffix: true })}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
          {project.skills.length > 4 && (
            <Badge variant="outline">+{project.skills.length - 4} more</Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="flex justify-between w-full text-sm">
            <div className="font-semibold text-primary">${project.budget}</div>
            <div className="text-muted-foreground">Deadline: {project.deadline} days</div>
        </div>
        <div className="flex w-full gap-2">
            <Button asChild variant="outline" className="w-full">
                <Link href={`/projects/${project.id}`}>View Details</Link>
            </Button>
            <Button className="w-full">Bid Now</Button>
        </div>
      </CardFooter>
    </Card>
  );
}

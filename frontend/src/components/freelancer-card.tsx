import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

type FreelancerCardProps = {
  freelancer: User;
};

export function FreelancerCard({ freelancer }: FreelancerCardProps) {
  const freelancerImage = PlaceHolderImages.find(img => img.id === freelancer.id);

  return (
    <Card className="flex flex-col h-full overflow-hidden text-center transition-shadow duration-300 shadow-sm hover:shadow-xl">
        <CardHeader className="items-center p-6">
            {freelancerImage && (
                <Link href={`/profile/${freelancer.id}`}>
                    <Image
                        src={freelancerImage.imageUrl}
                        alt={freelancer.name}
                        width={128}
                        height={128}
                        className="object-cover rounded-full border-4 border-background shadow-md"
                        data-ai-hint={freelancerImage.imageHint}
                    />
                </Link>
            )}
            <div className="pt-4">
                <CardTitle className="text-lg font-headline">
                    <Link href={`/profile/${freelancer.id}`} className="hover:text-primary">
                        {freelancer.name}
                    </Link>
                </CardTitle>
                <CardDescription className="line-clamp-2 h-10 mt-1">{freelancer.bio}</CardDescription>
            </div>
        </CardHeader>
        <CardContent className="flex-grow">
            <div className="flex flex-wrap justify-center gap-2">
                {freelancer.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="secondary">
                        {skill}
                    </Badge>
                ))}
                {freelancer.skills.length > 3 && (
                    <Badge variant="outline">+{freelancer.skills.length - 3} more</Badge>
                )}
            </div>
             <div className="flex items-center justify-center gap-1 mt-4 text-sm text-muted-foreground">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="font-bold text-foreground">4.9</span> (120 reviews)
            </div>
        </CardContent>
        <CardFooter className="p-4">
            <Button asChild className="w-full">
                <Link href={`/profile/${freelancer.id}`}>View Profile</Link>
            </Button>
        </CardFooter>
    </Card>
  );
}

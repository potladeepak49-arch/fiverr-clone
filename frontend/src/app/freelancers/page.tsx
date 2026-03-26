import { FreelancerCard } from "@/components/freelancer-card";
import { users } from "@/lib/data";
import type { User } from "@/lib/types";
import BlurText from "@/components/BlurText";
import BounceCards from "@/components/BounceCards";

export default function FreelancersPage() {
    const freelancers = users.filter((user): user is User => user.role === 'freelancer');

    return (
        <div className="container py-12">
            <div className="flex flex-col items-center space-y-4 text-center mb-12">
                <BlurText 
                    text="Find Top Talent"
                    className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline"
                    delay={150}
                    animateBy="words"
                    direction="top"
                />
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                    Browse our community of skilled freelancers ready to take on your next project.
                </p>
                <div className="flex justify-center mt-12 w-full h-[300px]">
                    <BounceCards 
                        images={freelancers.slice(0, 5).map(f => f.profilePicture)} 
                        containerWidth={500} 
                        containerHeight={250} 
                        animationDelay={1} 
                        enableHover={true}
                    />
                </div>
            </div>
            {freelancers.length > 0 ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {freelancers.map((freelancer) => (
                        <FreelancerCard key={freelancer.id} freelancer={freelancer} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center border-dashed border-2 rounded-lg bg-card/50">
                    <p className="text-lg font-semibold">No Freelancers Found</p>
                </div>
            )}
        </div>
    );
}

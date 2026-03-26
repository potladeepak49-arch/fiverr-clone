"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { projects } from "@/lib/data";

const skills = [...new Set(projects.flatMap(p => p.skills))].sort();

export default function ExplorePage() {
    const [filteredProjects, setFilteredProjects] = useState(projects);
    const [budget, setBudget] = useState(20000);
    const [deadline, setDeadline] = useState<number | "">("");
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
    const [category, setCategory] = useState("all");

    const handleSkillChange = (skill: string) => {
        setSelectedSkills((prev) =>
            prev.includes(skill)
                ? prev.filter((s) => s !== skill)
                : [...prev, skill]
        );
    };

    const applyFilters = () => {
        let tempProjects = [...projects];

        // Filter by budget
        tempProjects = tempProjects.filter((project) => project.budget <= budget);

        // Filter by deadline
        if (deadline) {
            tempProjects = tempProjects.filter((project) => project.deadline <= deadline);
        }

        // Filter by skills
        if (selectedSkills.length > 0) {
            tempProjects = tempProjects.filter((project) =>
                selectedSkills.every((skill) => project.skills.includes(skill))
            );
        }
        
        setFilteredProjects(tempProjects);
    };

    const resetFilters = () => {
        setFilteredProjects(projects);
        setBudget(20000);
        setDeadline("");
        setSelectedSkills([]);
        setCategory("all");
    };

    return (
        <div className="container py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-bold font-headline">Explore Projects</h1>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                <aside className="lg:col-span-1">
                    <div className="p-6 border rounded-lg bg-card">
                        <h3 className="mb-4 text-lg font-semibold font-headline">Filters</h3>
                        <div className="space-y-6">
                            <div>
                                <Label htmlFor="category">Category</Label>
                                <Select onValueChange={setCategory} value={category}>
                                    <SelectTrigger id="category">
                                        <SelectValue placeholder="All Categories" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Categories</SelectItem>
                                        <SelectItem value="web-dev">Web Development</SelectItem>
                                        <SelectItem value="ui-ux">UI/UX Design</SelectItem>
                                        <SelectItem value="mobile-dev">Mobile App Development</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label>Budget (Max: ${budget.toLocaleString()})</Label>
                                <Slider 
                                    value={[budget]} 
                                    onValueChange={(value) => setBudget(value[0])} 
                                    max={20000} 
                                    step={100} 
                                    className="my-4"
                                />
                                <div className="flex justify-between text-sm text-muted-foreground">
                                    <span>$0</span>
                                    <span>$20,000+</span>
                                </div>
                            </div>
                            <div>
                                <Label>Skills</Label>
                                <div className="mt-2 space-y-2 h-48 overflow-y-auto">
                                    {skills.map((skill) => (
                                        <div key={skill} className="flex items-center space-x-2">
                                            <Checkbox 
                                                id={skill} 
                                                onCheckedChange={() => handleSkillChange(skill)} 
                                                checked={selectedSkills.includes(skill)}
                                            />
                                            <label htmlFor={skill} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                {skill}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="deadline">Deadline (days)</Label>
                                <Input 
                                    id="deadline" 
                                    type="number" 
                                    placeholder="e.g., 30" 
                                    value={deadline}
                                    onChange={(e) => setDeadline(e.target.value ? Number(e.target.value) : "")}
                                    min="0"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Button className="w-full" onClick={applyFilters}>Apply Filters</Button>
                                <Button className="w-full" variant="outline" onClick={resetFilters}>Reset Filters</Button>
                            </div>
                        </div>
                    </div>
                </aside>
                <main className="lg:col-span-3">
                    {filteredProjects.length > 0 ? (
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>
                    ) : (
                         <div className="flex flex-col items-center justify-center h-full p-8 text-center border-dashed border-2 rounded-lg bg-card/50">
                            <p className="text-lg font-semibold">No Projects Found</p>
                            <p className="text-muted-foreground">Try adjusting your filters or clearing them.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}
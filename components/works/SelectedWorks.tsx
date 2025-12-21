'use client';

import ProjectScene from './ProjectScene';

const projects = [
    {
        title: "Doualair",
        role: "Frontend Architecture · Internal Ops",
        impact: "Designed to scale clarity across complex operations.",
        imageUrl: "/assets/projects/doualair.png"
    },
    {
        title: "Cynthia Cosmétique",
        role: "Experience Design · Branding",
        impact: "Built to translate brand emotion into digital motion.",
        imageUrl: "/assets/projects/cynthia.png"
    },
    {
        title: "GreenTech",
        role: "System Design · Performance",
        impact: "Structured for performance, longevity, and trust.",
        imageUrl: "/assets/projects/greentech.png"
    }
];

export default function SelectedWorks() {
    return (
        <div className="bg-[#0A0A0D] relative z-20 pb-20">
            {/* Section Title */}
            <div className="pt-32 pb-20 px-6 text-center">
                <span className="text-sm text-zinc-500 tracking-[0.2em] uppercase">Selected Works</span>
            </div>

            {/* Projects List */}
            <div className="flex flex-col gap-32">
                {projects.map((project, index) => (
                    <ProjectScene
                        key={project.title}
                        index={index}
                        {...project}
                    />
                ))}
            </div>
        </div>
    );
}

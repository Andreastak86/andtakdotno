"use client";
import { useState, useEffect } from "react";
import ProjectCard from "./ProjectCard";

interface GitHubProsjekt {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
}

const brukernavn = "Andreastak86";

const valgteProsjekter = ["andtakdotno", "3d-print-portal", "hotdog"];

export default function GitHubProjects() {
    const [prosjekter, setProsjekter] = useState<GitHubProsjekt[]>([]);

    useEffect(() => {
        async function hentProsjekter() {
            try {
                const data = await Promise.all(
                    valgteProsjekter.map(async (repo) => {
                        const response = await fetch(
                            `https://api.github.com/repos/${brukernavn}/${repo}`,
                        );

                        if (!response.ok) {
                            throw new Error(`Kunne ikke hente ${repo}`);
                        }

                        return (await response.json()) as GitHubProsjekt;
                    }),
                );

                setProsjekter(data);
            } catch (error) {
                console.error("Feil ved henting:", error);
            }
        }

        hentProsjekter();
    }, []);

    return (
        <section className='mx-auto max-w-6xl px-4 py-12'>
            <h2 className='mb-8 text-3xl font-bold'>Mine prosjekter</h2>

            <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                {prosjekter.map((prosjekt) => (
                    <ProjectCard
                        key={prosjekt.id}
                        name={prosjekt.name}
                        description={prosjekt.description}
                        html_url={prosjekt.html_url}
                    />
                ))}
            </div>
        </section>
    );
}

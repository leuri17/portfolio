import { projectList, projectSummary } from '@/data/projects';

import FeaturedProject from './FeaturedProject';
import ProjectCard from './ProjectCard';

const featuredProject = projectList.find((project) => project.featured);
const otherProjects = projectList.filter((project) => !project.featured);

const ProjectSection = () => {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="frame">
        <div className="cell flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
          <h2 id="projects-title" className="font-mono text-[0.8125rem] leading-[1.45] text-foreground">
            Selected work
          </h2>
          <p className="font-mono text-[0.8125rem] leading-[1.45] text-muted-foreground">{projectSummary}</p>
        </div>
      </div>

      {featuredProject ? <FeaturedProject project={featuredProject} /> : null}

      <div className="frame">
        <ul className="grid lg:grid-cols-2 lg:gap-x-(--cell-gap)">
          {otherProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} shared />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProjectSection;

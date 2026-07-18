import React from 'react';
import { MoveUpRight } from 'lucide-react';
import { Github } from '../assets/Github';

const ProjectCard = ({ project }) => {
  return (
    <div className='w-full min-h-112 flex flex-col justify-between relative bg-amber-200 rounded-4xl p-10 text-black'>
      {/* Github Link Button */}
      <a href={project.githubLink} className='absolute right-8 top-8 rounded-full bg-black p-6 cursor-pointer text-white transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black border-2 border-transparent hover:border-black'>
        <MoveUpRight size={32} />
      </a>

      {/* Top Content */}
      <div>
        {/* Project Name */}
        <h1 className='text-4xl md:text-6xl font-bold uppercase tracking-tight pr-20'>{project.name}</h1>

        {/* Tech Icons Pill */}
        <div className="mt-6 flex flex-wrap gap-3">
          {(Array.isArray(project.techIcons) ? project.techIcons : project.techIcons.split(' ')).map((icon, i) => (
            <span key={i} className="inline-flex items-center gap-2 bg-amber-200 text-black border-2 border-black px-4 py-1.5 rounded-full text-sm font-bold tracking-wide shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-default">
              {icon}
            </span>
          ))}
        </div>

        {/* Tagline */}
        <p className='text-xl md:text-2xl font-semibold mt-8 leading-relaxed max-w-lg'>
          {project.tagline}
        </p>
      </div>

      {/* Bottom Content */}
      <div className="mt-9">
        <div className='border-t-3 border-black mb-6'></div>

        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
          <div>
            <p className="text-xs md:text-sm font-bold tracking-widest uppercase opacity-60 mb-2">Maintainers</p>
            <p className="text-base md:text-lg font-semibold max-w-sm">{project.maintainers}</p>
          </div>

          <a href={project.githubLink} className="text-base md:text-lg font-bold uppercase tracking-wider hover:underline flex items-center gap-2">
            <Github className="w-8 h-8" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

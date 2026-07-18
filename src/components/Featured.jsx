import React from 'react';
import ProjectCard from './ProjectCard';
import { ReactIcon } from '../assets/ReactIcon';
import { Python } from '../assets/Python';
import { Supabase } from '../assets/Supabase';
import { Kotlin } from '../assets/Kotlin';
import { JetpackCompose } from '../assets/JetpackCompose';
import { Firebase } from '../assets/Firebase';

const Featured = () => {
  const featuredProjects = [
    {
      name: "YDO",
      techIcons: [
        <React.Fragment key="react"><ReactIcon className="w-4 h-4" /> React</React.Fragment>,
        <React.Fragment key="python"><Python className="w-4 h-4" /> Python</React.Fragment>,
        <React.Fragment key="supabase"><Supabase className="w-4 h-4" /> Supabase</React.Fragment>
      ],
      tagline: "Anonymous campus matchmaking for students",
      maintainers: "Arunit Chakraborty, Jnana Sampath",
      githubLink: "#",
    },
    {
      name: "Nudj",
      techIcons: [
        <React.Fragment key="kotlin"><Kotlin className="w-4 h-4" /> Kotlin</React.Fragment>,
        <React.Fragment key="jetpack"><JetpackCompose className="w-4 h-4" /> Jetpack</React.Fragment>,
        <React.Fragment key="firebase"><Firebase className="w-4 h-4" /> Firebase</React.Fragment>
      ],
      tagline: "Event management with seamless host-to-attendee flow",
      maintainers: "Nirvan Jain, Shlok Sharma",
      githubLink: "#",
    },
  ];

  return (
    <div className='w-full py-10'>
      <div className='w-full px-10 border-b-2 pb-10 border-zinc-600' >
        <h1 className='text-6xl font-semibold px-10'>Featured Projects</h1>
      </div>

      <div className='w-full grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 px-10 md:px-20 py-10' >
        {featuredProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>

    </div>
  )
}

export default Featured

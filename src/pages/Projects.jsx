import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { ReactIcon } from '../assets/ReactIcon';
import { Firebase } from '../assets/Firebase';
import { Python } from '../assets/Python';
import { Supabase } from '../assets/Supabase';
import { Kotlin } from '../assets/Kotlin';
import { JetpackCompose } from '../assets/JetpackCompose';
import { PostgreSQL } from '../assets/PostgreSQL';
import { Pandas } from '../assets/Pandas';
import { NumPy } from '../assets/NumPy';
import { Unity } from '../assets/Unity';
import { CSharp } from '../assets/CSharp';
import { Github } from '../assets/Github';
import { Figma } from '../assets/Figma';
import { Notion } from '../assets/Notion';

const Projects = () => {
  const projectSections = [
    {
      title: "Web Development",
      projects: [
        {
          name: "BSoC Website",
          techIcons: [
            <React.Fragment key="react"><ReactIcon className="w-4 h-4" /> React</React.Fragment>,
            <React.Fragment key="firebase"><Firebase className="w-4 h-4" /> Firebase</React.Fragment>
          ],
          tagline: "The official hub for all things BSoC",
          maintainers: "Rajvi Singh Rathore, Atharv Sonje",
          githubLink: "#",
        },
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
      ]
    },
    {
      title: "App Development",
      projects: [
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
        {
          name: "Splitt",
          techIcons: [
            <React.Fragment key="react"><ReactIcon className="w-4 h-4" /> React</React.Fragment>,
            <React.Fragment key="postgres"><PostgreSQL className="w-4 h-4" /> PostgreSQL</React.Fragment>
          ],
          tagline: "Split auto fares with batchmates going the same way",
          maintainers: "Pratyush Yadav, Charan Sai",
          githubLink: "#",
        },
      ]
    },
    {
      title: "AI & Machine Learning",
      projects: [
        {
          name: "Summer of ML",
          techIcons: [
            <React.Fragment key="python"><Python className="w-4 h-4" /> Python</React.Fragment>,
            <React.Fragment key="pandas"><Pandas className="w-4 h-4" /> Pandas</React.Fragment>,
            <React.Fragment key="numpy"><NumPy className="w-4 h-4" /> NumPy</React.Fragment>
          ],
          tagline: "8-week guided journey into AI and Machine Learning",
          maintainers: "Dhairya Pandya, Aditya Poddar, Kush Patel",
          githubLink: "#",
        },
      ]
    },
    {
      title: "Game Development",
      projects: [
        {
          name: "MindShift",
          techIcons: [
            <React.Fragment key="unity"><Unity className="w-4 h-4" /> Unity</React.Fragment>,
            <React.Fragment key="csharp"><CSharp className="w-4 h-4" /> C#</React.Fragment>
          ],
          tagline: "A mind-bending puzzle game about perspective",
          maintainers: "Nilanjan Sikdar, Dharm Parmar, Siddharth Kamble",
          githubLink: "#",
        },
      ]
    },
    {
      title: "Systems & Design",
      projects: [
        {
          name: "RUST",
          techIcons: [
            <React.Fragment key="github"><Github className="w-4 h-4" /> GitHub</React.Fragment>
          ],
          tagline: "Open-source statistics library built for scale",
          maintainers: "OM Barkare, Sreehari Rathish",
          githubLink: "#",
        },
        {
          name: "Design",
          techIcons: [
            <React.Fragment key="figma"><Figma className="w-4 h-4" /> Figma</React.Fragment>,
            <React.Fragment key="notion"><Notion className="w-4 h-4" /> Notion</React.Fragment>
          ],
          tagline: "Work like a real product design team",
          maintainers: "Heramb Bhavsar, Srilekshmi, Parth Varshney",
          githubLink: "#",
        },
      ]
    }
  ];

  return (
    <div className="w-full min-h-screen flex flex-col pt-32 pb-5  text-white bg-black">

      {/* Header */}
      <div className='w-full px-10 md:px-20  pb-15  mb-16'>
        <h1 className='font-semibold text-5xl md:text-7xl tracking-tight'>Projects</h1>
      </div>

      {/* Project Section */}
      {projectSections.map((section, sectionIdx) => (

        <div key={sectionIdx} className="mb-20 w-full">
          <div className='w-full px-10 md:px-20 mb-10 border-b-2 border-zinc-600 pb-4'>
            <h2 className='text-3xl md:text-6xl font-semibold tracking-tight text-white pb-4 inline-block'>
              {section.title}
            </h2>
          </div>

          <div className='w-full px-10 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-10'>

            {section.projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      ))}

    </div>
  );
};

export default Projects;

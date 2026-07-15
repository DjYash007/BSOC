import React from 'react';
import { MoveUpRight } from 'lucide-react';
import githubLogo from '../assets/github.svg';

const Projects = () => {
  const projectSections = [
    {
      title: "Web Development",
      projects: [
        {
          name: "BSoC Website",
          techIcons: "Vue 🔥",
          tagline: "The official hub for all things BSoC",
          maintainers: "Rajvi Singh Rathore, Atharv Sonje",
          githubLink: "#",
        },
        {
          name: "YDO",
          techIcons: "⚛️ 🐍 ⚡",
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
          techIcons: "Kotlin 🔷 🔥",
          tagline: "Event management with seamless host-to-attendee flow",
          maintainers: "Nirvan Jain, Shlok Sharma",
          githubLink: "#",
        },
        {
          name: "Splitt",
          techIcons: "⚛️ 🐘 Hasura",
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
          techIcons: "🐍 NumPy",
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
          techIcons: "🎮 C#",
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
          techIcons: "🦀 GitHub",
          tagline: "Open-source statistics library built for scale",
          maintainers: "OM Barkare, Sreehari Rathish",
          githubLink: "#",
        },
        {
          name: "Design",
          techIcons: "Figma Notion",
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
              <div key={index} className='w-full min-h-112 flex flex-col justify-between relative bg-amber-200 rounded-4xl p-10  text-black'>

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
                    {project.techIcons.split(' ').map((icon, i) => (

                      <span key={i} className="inline-block bg-amber-200 text-black border-2 border-black px-4 py-1.5 rounded-full text-sm font-bold tracking-wide shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-default">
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


                      <img src={githubLogo} alt="GitHub" className="w-8 h-8" />

                      GitHub
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      ))}

    </div>
  );
};

export default Projects;

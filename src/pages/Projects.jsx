import React from 'react';
import ProjectCard from '../components/ProjectCard';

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
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      ))}

    </div>
  );
};

export default Projects;

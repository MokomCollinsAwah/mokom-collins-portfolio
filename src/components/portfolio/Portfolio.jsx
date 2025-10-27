import React from 'react';
import './portfolio.css';
import IMG2 from '../../assets/academiease-banner.png';
// import IMG3 from '../../assets/work3.jpg';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'AcademiEase (Academic Ease)',
      subtitle: 'Intelligent School Management System',
      description: 'An all-in-one school management system that simplifies administration, enhances efficiency, and promotes data-driven education across Africa. Features student & teacher management, automated attendance & timetables, marks & report card generation, fees tracking, analytics dashboard, and multi-school access. Built to be a daily driver for educators, empowering smarter decisions through intelligent automation.',
      mission: 'To make school management a continuous learning ecosystem where technology serves education daily.',
      image: IMG2,
      // github: 'https://github.com/MokomCollinsAwah',
      demo: 'https://academiease.com/',
      tags: ['Next.js', 'MongoDB', 'Tailwind CSS', 'EdTech', 'Python Flask', "RESTful API"],
      featured: true
    },
    // {
    //   id: 2,
    //   title: 'NextJs Blog Application',
    //   description: 'A modern blog platform built with Next.js 14, featuring server-side rendering, dynamic routing, and optimized performance. Styled with Tailwind CSS for a responsive and elegant design.',
    //   image: IMG2,
    //   github: 'https://github.com/MokomCollinsAwah/nextjsBlogApp.git',
    //   demo: 'https://nextjs-mokom-app.vercel.app/',
    //   tags: ['Next.js', 'Tailwind CSS', 'React', 'Vercel']
    // },
    // {
    //   id: 3,
    //   title: 'Research Management Platform',
    //   description: 'A collaborative platform for academic research teams to manage projects, share findings, and track publications. Features real-time collaboration and document management.',
    //   image: IMG3,
    //   github: 'https://github.com/MokomCollinsAwah',
    //   demo: 'https://mokomcollinsawah.vercel.app',
    //   tags: ['React', 'Node.js', 'MongoDB', 'Python Flask']
    // }
  ];

  return (
    <section className="portfolio section" id='portfolio'>
        <h2 className="section__title">Featured Project</h2>
        <span className="section__subtitle">My flagship work</span>

        <div className="container portfolio_container">
          {projects.map(project => (
            <article key={project.id} className={`portfolio__item ${project.featured ? 'portfolio__item--featured' : ''}`}>
              {project.featured && <span className="portfolio__badge">Featured Project</span>}
              <div className="portfolio__item-image">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
              <div className="portfolio__content">
                <h3 className='portfolio__project-title'>{project.title}</h3>
                {project.subtitle && <p className='portfolio__project-subtitle'>{project.subtitle}</p>}
                <p className='portfolio__project-description'>{project.description}</p>
                {project.mission && (
                  <div className="portfolio__mission">
                    <strong>Mission:</strong> {project.mission}
                  </div>
                )}
                <div className="portfolio__tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="portfolio__tag">{tag}</span>
                  ))}
                </div>
                <div className="portfolio__item-cta">
                  <a 
                    href={project.github} 
                    className='btn' 
                    target='_blank' 
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    GitHub
                  </a>
                  <a 
                    href={project.demo} 
                    className='btn btn-primary' 
                    target='_blank' 
                    rel="noreferrer"
                    aria-label={`View live demo of ${project.title}`}
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
    </section>
  )
}

export default React.memo(Portfolio);
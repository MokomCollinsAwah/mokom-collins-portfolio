import React from 'react'

const Info = () => {
  return (
    <>
    <div className='about__info grid'>
        <div className="about__box">
            <i className="bx bx-award about__icon"></i>
            <h3 className="about__title">Experience</h3>
            <span className="about__subtitle">5+ Years Working</span>
        </div>

        <div className="about__box">
            <i className="bx bx-briefcase-alt about__icon"></i>
            <h3 className="about__title">Completed</h3>
            <span className="about__subtitle">30+ Projects</span>
        </div>

        <div className="about__box">
            <i className="bx bx-book about__icon"></i>
            <h3 className="about__title">Lecturer</h3>
            <span className="about__subtitle">2 Universities</span>
        </div>

        <div className="about__box">
            <i className="bx bx-search-alt about__icon"></i>
            <h3 className="about__title">Research</h3>
            <span className="about__subtitle">200+ Projects Analyzed</span>
        </div>
    </div>

    <p className="about__description">
        I'm <strong>Mokom Collins Awah</strong>, a software developer, research expert, and data analyst with over <strong>5+ years of professional experience</strong>, specializing in full-stack development with expertise in JavaScript, React.js, Next.js, Node.js, TypeScript, Python Flask, MongoDB, MySQL, and Tailwind CSS.
    </p>
    
    <p className="about__description">
        I currently serve as <strong>Vice Principal at Bernice High School (BHS) Buea</strong> and lecture at <strong>St. Louis University Institute Douala</strong> and <strong>Gracious University Institute of Excellence Buea</strong>, where I mentor students to bridge the gap between software theory and real-world application. As a research expert, I have analyzed over <strong>200+ university projects across different fields in Cameroon</strong>, bringing data-driven insights to academic and industry contexts.
    </p>

    <p className="about__description">
        I am dedicated to integrating values like <strong>integrity, discipline, excellence, purpose, and courage</strong> into my work. I enjoy taking on new challenges to further my development skills, building scalable user-centered applications that solve real-world problems. Outside of work, I value hobbies for maintaining a healthy work-life balance.
    </p>

    <p className="about__description">
        I'm open to discussions about new projects, innovative ideas, EdTech partnerships, and industry-academia collaborations. Let's connect and create something impactful together.
    </p>
    </>
  )
}

export default Info
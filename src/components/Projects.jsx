import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../css/Projects.css";

const projects = [
  {
    images: [
      "/images/coca-cola/coca-cola 1.jpg",
      "/images/coca-cola/coca-cola 2.jpg",
      "/images/coca-cola/coca-cola 3.jpg"
    ],
    title: "Coca-Cola Clone",
    type: "Soft drink website",
    demo: "https://coca-cola-clone-six.vercel.app",
    github: "https://github.com/jpumoh73-blip/coca-cola-clone",
    tech: ["React", "JavaScript", "CSS"]
  },
  {
    images: [
      "/images/bella-vista/bella-vista 1.jpg",
      "/images/bella-vista/bella-vista 2.jpg",
      "/images/bella-vista/bella-vista 3.jpg"
    ],
    title: "Bella Vista",
    type: "Restaurant Website",
    demo: "https://bella-vista-qy8e.vercel.app",
    github: "https://github.com/jpumoh73-blip/bella-vista",
    tech: ["React", "TypeScript", "Tailwind"]
  },
  {
    images: [
      "/images/movie-app/movie-app 1.jpg",
      "/images/movie-app/movie-app 2.jpg"
    ],
    title: "Movie App",
    type: "Movie Discovery App",
    demo: "https://movie-app-red-theta.vercel.app",
    github: "https://github.com/jpumoh73-blip/movie-app",
    tech: ["React", "API", "LocalStorage"]
  },
  {
    images: [
      "/images/amazon-clone/amazon-clone 1.jpg",
      "/images/amazon-clone/amazon-clone 2.jpg"
    ],
    title: "Mini Amazon Clone",
    type: "Ecommerce Website",
    demo: "https://mini-amazon-clone-teal.vercel.app",
    github: "https://github.com/jpumoh73-blip/mini-amazon-clone",
    tech: ["React", "JavaScript", "CSS"]
  }
];

function ProjectCard({ project }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  const totalImages = project.images.length;

  useEffect(() => {
    if (totalImages <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % totalImages);
    }, 3500);

    return () => clearInterval(interval);
  }, [totalImages]);

  const previousImage = () => {
    setCurrentImage((previous) =>
      previous === 0 ? totalImages - 1 : previous - 1
    );
  };

  const nextImage = () => {
    setCurrentImage((previous) => (previous + 1) % totalImages);
  };

  const handleTouchStart = (event) => {
    setTouchStart(event.touches[0].clientX);
  };

  const handleTouchEnd = (event) => {
    if (touchStart === null) return;

    const touchEnd = event.changedTouches[0].clientX;
    const difference = touchStart - touchEnd;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        nextImage();
      } else {
        previousImage();
      }
    }

    setTouchStart(null);
  };

  return (
    <article className="project-card">
      <div
        className="project-image"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="project-image-track"
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {project.images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${project.title} screenshot ${index + 1}`}
            />
          ))}
        </div>

        {totalImages > 1 && (
          <>
            <button
              className="slider-arrow slider-prev"
              onClick={previousImage}
              aria-label="Previous screenshot"
              type="button"
            >
              <FaChevronLeft />
            </button>

            <button
              className="slider-arrow slider-next"
              onClick={nextImage}
              aria-label="Next screenshot"
              type="button"
            >
              <FaChevronRight />
            </button>

            <div className="slider-dots">
              {project.images.map((image, index) => (
                <button
                  key={image}
                  className={`slider-dot ${
                    currentImage === index ? "active" : ""
                  }`}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Show screenshot ${index + 1}`}
                  type="button"
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.type}</p>

        <div className="project-tech">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-buttons">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="live-button"
          >
            Live Demo
            <FaArrowUpRightFromSquare />
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="github-button"
          >
            <FaGithub />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-heading project-heading">
          <div>
            <span className="eyebrow">FEATURED PROJECTS</span>

            <h2>
              My Recent Work
              <span> →</span>
            </h2>
          </div>

          <a href="#projects">View All Projects →</a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
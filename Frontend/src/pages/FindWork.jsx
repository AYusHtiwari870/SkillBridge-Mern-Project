import React, { useEffect, useState } from "react";
import styles from "./FindWork.module.css";
import api from "../api/api";
import { Search, Bookmark, ArrowUpRight, Clock3, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  "All Projects",
  "Web Development",
  "UI/UX Design",
  "Mobile Development",
  "Content Writing",
];

const FindWork = () => {
  const [projectData, setProjectData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, hasMoreData: true });
  const navigate = useNavigate();
  const getProjects = async () => {
    setLoading(true);
    const response = await api.get(`/projects?page=${pagination.page}`);
    const data = response.data.data;
    const paginationData = response.data?.pagination;
    console.log(data);
    setLoading(false);
    setProjectData([...projectData, ...data]);
    setPagination({ ...pagination, hasMoreData: paginationData.hasMoreData });
  };
  const handleLoadMoreProjects = () => {
    setPagination({ ...pagination, page: pagination.page + 1 });
  };
  useEffect(() => {
    getProjects();
  }, [pagination.page]);

  const formatPostedDate = (createDate) => {
    return createDate;
  };
  const handleViewDetails = (projectId) => {
    navigate(`/project/${projectId}`);
  };
  return (
    <div className={styles.page}>
      <main className={styles.container}>
        {/* Page Heading */}
        <section className={styles.heading}>
          <div>
            <h1>Find Projects</h1>
            <p>Explore opportunities and find your next project.</p>
          </div>
        </section>

        {/* Search */}
        <section className={styles.searchSection}>
          <div className={styles.searchBox}>
            <Search size={19} />

            <input
              type="text"
              placeholder="Search projects, skills or keywords..."
            />

            <button type="button">Search</button>
          </div>
        </section>

        {/* Categories */}
        <section className={styles.categories}>
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={index === 0 ? styles.activeCategory : ""}
            >
              {category}
            </button>
          ))}
        </section>

        {/* Projects Heading */}
        <section className={styles.projectsHeader}>
          <div>
            <h2>Available Projects</h2>
            <span>{projectData.length}</span>
          </div>
          <button className={styles.addProject}>Add Project</button>
        </section>

        {/* Project List */}
        <section className={styles.projectList}>
          {projectData.map((project) => (
            <article className={styles.projectCard} key={project._id}>
              <div className={styles.cardMain}>
                <div className={styles.cardTop}>
                  <span className={styles.category}>{project.category}</span>

                  {project.featured && (
                    <span className={styles.featured}>Featured</span>
                  )}
                </div>

                <h3>{project.title}</h3>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.skills}>
                  {project.requiredSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className={styles.projectMeta}>
                  <span>
                    <Clock3 size={14} />
                    {formatPostedDate(project.createAt)}
                  </span>

                  <span>{project.proposals}</span>
                </div>
              </div>

              <div className={styles.cardSide}>
                <button
                  type="button"
                  className={styles.bookmark}
                  aria-label="Bookmark project"
                >
                  <Bookmark size={19} />
                </button>

                <div className={styles.budget}>
                  <span>Budget</span>
                  <strong>{project.budget}</strong>
                  <small>Fixed Price</small>
                </div>

                <button
                  type="button"
                  className={styles.viewBtn}
                  onClick={() => handleViewDetails(project._id)}
                >
                  View Details
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </section>

        {pagination.hasMoreData && (
          <div className={styles.pagination}>
            <button
              type="button"
              onClick={handleLoadMoreProjects}
              disabled={loading}
            >
              {loading ? "Loading...." : "Load More Projects"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default FindWork;

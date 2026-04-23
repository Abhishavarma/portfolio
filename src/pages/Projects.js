function Projects() {
  return (
    <div className="container">

      <h1 className="proj-title">Projects</h1>

      <div className="project-grid">

        <div className="project-card">
          <h3>Drug Interaction Checker</h3>
          <p>NLP system to detect harmful drug interactions using NER.</p>
          <a href="https://github.com/YOUR_LINK">GitHub</a>
        </div>

        <div className="project-card">
          <h3>Sahaaya</h3>
          <p>Technology-driven solution for solving social issues.</p>
          <a href="https://github.com/YOUR_LINK">GitHub</a>
        </div>

        <div className="project-card">
          <h3>Stock Sentiment Analysis</h3>
          <p>NLP pipeline to analyze financial news trends.</p>
          <a href="https://github.com/YOUR_LINK">GitHub</a>
        </div>

      </div>

    </div>
  );
}

export default Projects;
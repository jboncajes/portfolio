export default function Skills() {
  return (
    <div className="skill-info">
      <div className="portfolio-row">
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Languages</h3>
          <span>COBOL, Java, PHP, Python</span>
        </div>
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Frontend</h3>
          <span>JavaScript, ReactJS, TypeScript</span>
        </div>
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Backend</h3>
          <span>Node.js, Spring Boot, Spring Security, JOOQ</span>
        </div>
      </div>

      <div className="portfolio-row">
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Database</h3>
          <span>MySQL, PostgreSQL</span>
        </div>
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Legacy Systems</h3>
          <span>IBM Mainframe</span>
        </div>
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Testing</h3>
          <span>JUnit, Selenium, Playwright, Performance Testing</span>
        </div>
      </div>

      <div className="portfolio-row">
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Tools</h3>
          <span>Eclipse, IntelliJ, pgAdmin, Postman, VS Code, Spring Tool Suite</span>
        </div>
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Workflow</h3>
          <span>Agile Methodology, Jira</span>
        </div>
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          {/* Empty column for layout balance */}
        </div>
      </div>
    </div>
  );
}
export default function Contact() {
  return (
    <div className="contact-info">
      <div className="portfolio-row">
        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>LinkedIn</h3>
          <span>
            <a
              href="https://www.linkedin.com/in/johnrusselboncajes/"
              target="_blank"
              rel="noreferrer"
              title="Visit LinkedIn Profile"
            >
              John Russel Boncajes
            </a>
          </span>
        </div>

        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Contact Number</h3>
          <span>(+63) 917-182-3177</span>
        </div>

        <div className="education-info" style={{ flex: '1', padding: '10px' }}>
          <h3>Email Address</h3>
          <span>
            <a
              href="mailto:johnrusselboncajes@gmail.com"
              title="Send an email"
            >
              johnrusselboncajes@gmail.com
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
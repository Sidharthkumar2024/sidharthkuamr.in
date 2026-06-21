import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Ex-Founder</h4>
                <h5>Hexbytes</h5>
              </div>
              <h3>2023-2025</h3>
            </div>
            <p>
              Handled 100+ clients across multiple business categories, building websites, apps, CRM systems, admin panels, and WhatsApp API automation products. Managed project scopes, client onboarding, and digital marketing.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SaaS & Growth Planner</h4>
                <h5>Freelance & Consulting</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Consulting with startups and agencies to plan digital product architecture, design customer/partner portals, integrate CRMs, setup WhatsApp campaigns, and automate business processes.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE Student</h4>
                <h5>Engineering University</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Undergraduate student focusing on Computer Science and Engineering, building knowledge in software systems, AI automation workflows, database design, and modern app architecture.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "WhatsApp AI SaaS Platform",
    category: "AI & SaaS Platform",
    tools: "Official WhatsApp API, Reseller Billing, AI Chatbot Builder, Multi-user Roles",
    image: "/images/project_whatsapp.png",
  },
  {
    title: "AdGrowly",
    category: "Ads & GBP Automation",
    tools: "Meta & Google Ads API, GMB Automation, AI Review Replies, Local SEO Builder",
    image: "/images/project_adgrowly.png",
  },
  {
    title: "Nexadly",
    category: "Agency Concept",
    tools: "Digital Service Architecture, CRM Setup, Lead Generation Systems",
    image: "/images/project_nexadly.png",
  },
  {
    title: "CRM & Lead System",
    category: "Business CRM",
    tools: "Kanban Pipelines, Follow-up Reminders, WhatsApp Broadcasts, Appointment Booking",
    image: "/images/project_crm.png",
  },
  {
    title: "GMB Automation SaaS",
    category: "Local Marketing",
    tools: "Auto-post Engine, AI Caption/Image Generator, Review Auto-responder",
    image: "/images/project_gmb.png",
  },
  {
    title: "Landing Page Builder",
    category: "SaaS Utilities",
    tools: "Drag-and-drop Visual Editor, Custom Domains, WhatsApp CTA Hooks, Form Handlers",
    image: "/images/project_landing.png",
  },
  {
    title: "AI Chatbot Builder",
    category: "AI & Automation",
    tools: "No-code Flow Builder, AI Intent Matching, Lead Capture, Human Handover",
    image: "/images/project_chatbot.png",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    if (!box.length) return;
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;

import { useParams } from "react-router-dom";
import Navbar from "../assets/components/Navbar";
import aiBg from "../assets/components/ai.png";
import sd from "../assets/components/sd.jpg";
import mad from "../assets/components/mad.jpg";
import "./ServiceDetails.css";

type ServiceDetail = {
  title: string;
  desc: string;
  bg: string;
};

const serviceMap: Record<string, ServiceDetail> = {
  "ai-ml": {
    title: "AI & Machine Learning",
    desc: "We build intelligent AI and ML solutions for businesses.",
    bg: aiBg,
  },
  software: {
    title: "Software Development",
    desc:
      "At Coderz our team of developers are experienced and skilled in building robust software applications that are rich with functionality and aesthetics. We actively develop personalized software to cater to the special needs of our clients.",
    bg: sd,
  },
  mobile: {
    title: "Mobile App Development",
    desc: "High-quality Android and iOS mobile applications.",
    bg: mad,
  },
};


const mobileCards = [
  {
    title: "Android App",
    desc:
      "Using the latest technology and industry experience, our full-stack Android developers develop successful Android apps that get funded and covered.",
    img: "https://api.coderzvisiontech.com/uploads/free_android_logo_3d_icon_png_download_4642762_0_1_2841f8f272.svg",
  },
  {
    title: "iOS App",
    desc:
      "We know what it requires to make a perfect iPhone application and turn a raw app idea into a successful mobile development.",
    img: "https://api.coderzvisiontech.com/uploads/IOS_1_aa0f7587e2.svg",
  },
  {
    title: "Hybrid App",
    desc:
      "We create multi-platform mobile apps that run smoothly on Android and iOS devices using modern frameworks.",
    img: "https://api.coderzvisiontech.com/uploads/Custom_Software_1_d3fcc2d81a.svg",
  },
];

const ServiceDetails = () => {
  const { serviceId } = useParams();
  const service = serviceId ? serviceMap[serviceId] : null;

  if (!service) {
    return <h2 style={{ padding: "80px" }}>Service not found</h2>;
  }

  return (
    <>
      <Navbar />

      <section
        className="service-details"
        style={{ backgroundImage: `url(${service.bg})` }}
      >
        <div className="service-overlay" />

        <div className="service-content">
          <h1>{service.title}</h1>
          <p>{service.desc}</p>

          
          {serviceId === "ai-ml" && (
  <div className="ai-feature-grid">
    <div className="ai-feature-card">
      <h3>Predictive Analytics & Forecasting</h3>
      <p>
        Forecast demand, sales, and resources using advanced machine
        learning models.
      </p>
      <img
        src="https://api.coderzvisiontech.com/uploads/Custom_Software_1_14_8856108248.svg"
        alt="Predictive Analytics"
      />
    </div>

    <div className="ai-feature-card">
      <h3>Intelligent Automation (RPA + AI)</h3>
      <p>
        Automate workflows to increase efficiency and reduce errors.
      </p>
      <img
        src="https://api.coderzvisiontech.com/uploads/Custom_Software_1_15_609ca84080.svg"
        alt="Intelligent Automation"
      />
    </div>

    <div className="ai-feature-card">
      <h3>AI-Powered Security & Fraud Detection</h3>
      <p>
        Detect anomalies in real time and protect sensitive systems.
      </p>
      <img
        src="https://api.coderzvisiontech.com/uploads/Custom_Software_1_16_03987901d3.svg"
        alt="AI Security"
      />
    </div>

    {/* 🔥 NEW AI CARDS — FROM YOUR SCREENSHOT */}
    <div className="ai-feature-card">
      <h3>Personalized Customer Experience</h3>
      <p>
        Deliver hyper-relevant content, product recommendations, and services
        based on deep behavioral insights to maximize customer lifetime value.
      </p>
      <img
        src="https://api.coderzvisiontech.com/uploads/API_6_e21aee55b4.svg"
        alt="Customer Experience"
      />
    </div>

    <div className="ai-feature-card">
      <h3>Computer Vision & Quality Control</h3>
      <p>
        Analyze images and video streams to detect defects, ensure quality
        assurance, and optimize manufacturing precision.
      </p>
      <img
        src="https://api.coderzvisiontech.com/uploads/Custom_Software_1_18_7ce6a1f90d.svg"
        alt="Computer Vision"
      />
    </div>

    <div className="ai-feature-card">
      <h3>Conversational AI & NLP</h3>
      <p>
        Deploy intelligent chatbots and virtual agents capable of understanding
        context, sentiment, and language for 24/7 engagement.
      </p>
      <img
        src="https://api.coderzvisiontech.com/uploads/Custom_Software_1_17_f04609fd07.svg"
        alt="Conversational AI"
      />
    </div>
  </div>
)}


          
          {serviceId === "software" && (
            <div className="software-feature-grid">
              <div className="software-card">
                <h3>Custom Software Development</h3>
                <p>
                  We develop personalized software solutions tailored to your
                  business requirements, from MVPs to enterprise platforms.
                </p>
                <img src="https://api.coderzvisiontech.com/uploads/3d_render_code_testing_functional_test_usability_1_2fe778b9d6.svg" alt="csd"/>
              </div>

              <div className="software-card">
                <h3>Software as a Service (SaaS)</h3>
                <p>
                  Scalable SaaS products with real-time collaboration, security,
                  and cost-effective infrastructure.
                </p>
                <img src="https://api.coderzvisiontech.com/uploads/SAAS_61d4a2c4d0.svg" alt="sas" />
              </div>

              <div className="software-card">
                <h3>Internet of Things (IoT)</h3>
                <p>
                  Build intelligent IoT ecosystems with seamless connectivity,
                  data insights, and automation.
                </p>
                <img src="https://api.coderzvisiontech.com/uploads/IOT_f60822ddfa.svg" alt="iot" />
              </div>

              <div className="software-card">
                <h3>Enterprise Resource Planning</h3>
                <p>
                  Centralized ERP systems to streamline operations and improve
                  productivity.
                </p>
                <img src="https://api.coderzvisiontech.com/uploads/ERP_d807ceaccd.svg" alt="erp" />
              </div>

              <div className="software-card">
                <h3>End-to-End Software Development</h3>
                <p>
                  Complete lifecycle support — from ideation to deployment and
                  optimization.
                </p>
                <img src="https://api.coderzvisiontech.com/uploads/ESD_c388d3a46d.svg" alt="etesd" />
              </div>

              <div className="software-card">
                <h3>Salesforce Development</h3>
                <p>
                  Custom Salesforce solutions to enhance customer engagement and
                  business growth.
                </p>
                <img src="https://api.coderzvisiontech.com/uploads/SFD_881af7735f.svg" alt="sfd" />
              </div>
            </div>
          )}
                    {/* ✅ MOBILE APP DEVELOPMENT SECTION (NEW – EXACT LIKE SCREENSHOT) */}
          {serviceId === "mobile" && (
            <>
              <div className="mobile-feature-grid">
                {mobileCards.map((item, index) => (
                  <div className="mobile-card" key={index}>
                    <h3>{item.title}</h3>

                    <p>{item.desc}</p>

                    <img
                      src={item.img}
                      alt={item.title}
                      className="mobile-card-img"
                    />
                  </div>
                ))}
              </div>

              <div className="mobile-tech-section">
                <h2>Technologies and Tools</h2>

                <div className="mobile-tech-grid">
                  <div className="mobile-gtech1">
                  <img src="https://api.coderzvisiontech.com/uploads/Android_e676a8056c.svg" />
                  </div>
                  <div className="mobile-gtech2">
                  <img src="https://api.coderzvisiontech.com/uploads/IOS_415dbe038f.svg" /></div>
                  <div className="mobile-gtech3">
                  <img src="https://api.coderzvisiontech.com/uploads/HYBRID_APP_ef346abd3f.svg" /></div>
                  
                </div>
              </div>
            </>
          )}

        </div>
      </section>
    </>
  );
};

export default ServiceDetails;

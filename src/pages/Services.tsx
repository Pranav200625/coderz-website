import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../assets/components/Navbar";

const Services = () => {
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const servicesData = [
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      desc: "Infusing business with intelligence using AI and ML.",
      img: "https://api.coderzvisiontech.com/uploads/call_center_isometric_concept_1_f2aba328d0.png",
    },
    {
      id: "software",
      title: "Software Development",
      desc: "Enterprise-grade and custom software solutions.",
      img: "https://api.coderzvisiontech.com/uploads/SD_image_b79ad6c867.svg",
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      desc: "Android & iOS mobile apps using modern technologies.",
      img: "https://api.coderzvisiontech.com/uploads/MD_image_52f7585d58.svg",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="Services" ref={servicesRef} style={{backgroundImage: "url(/pexels-photo-1450082.jpeg)", height: "100%"}}>
        <h3 className="title">Services</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
            marginTop: "30px",
          }}
        >
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="service-card-wrapper"
              onClick={() => navigate(`/services/${service.id}`)}
              style={{ cursor: "pointer", marginBottom: "40px" }}
            >
              <div className="service-card">
                <img
                  src={service.img}
                  alt={service.title}
                  className="service-image"
                />

                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Services;

import { useRef } from "react";
import Navbar from "../assets/components/Navbar";
const Contact = () => {
  const contactRef = useRef<HTMLDivElement | null>(null);

  

  return (
    <>
    <Navbar />
    <div style={{marginTop: "0px", backgroundImage: "url(/pexels-photo-1450082.jpeg)", height: "100%"}} className="Contact" ref={contactRef}>
      <h3 style={{textAlign: "center"}}>Contact Us</h3>

      {/* CONTACT FORM */}
      <form
        style={{
          maxWidth: "520px",
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          marginLeft: "auto",
          marginRight: "auto",
          
          
        }}
      >
        <div style={{ display: "flex", gap: "12px" }}>
          <input
            type="text"
            placeholder="First Name" required
            style={{ flex: 1, padding: "10px" ,borderRadius: "10px",border: "2px solid black"}}
          />
          <input
            type="text" required
            placeholder="Last Name"
            style={{ flex: 1, padding: "10px", borderRadius: "10px",border: "2px solid #000"}}
          />
        </div>

        <input
          type="email"
          placeholder="Email" required
          style={{ padding: "10px" ,borderRadius: "10px", border: "2px solid #000"}}
        />

        <input
          type="tel"
          placeholder="Mobile Number" required
          style={{ padding: "10px", borderRadius: "10px",border: "2px solid #000" }}
        />

        <textarea
          placeholder="Your Message" required
          rows={4}
          style={{ padding: "10px", resize: "none" ,borderRadius: "10px",border: "2px solid #000"}}
        />

        <button type="submit" style={{ padding: "10px", cursor: "pointer",borderRadius: "10px",border: "1px solid #000" }}>
          Submit
        </button>
      </form>

      {/* OFFICE ADDRESSES */}
      <div className="offices" style={{ marginTop: "50px" }}>
        <h3 style={{textAlign: "center"}}>Our Offices</h3>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            marginTop: "16px",
            justifyContent: "center",
            
          }}
        >
          {/* INDIA */}
          <div className="office-card" style={{borderRadius: "17px",border: "2px solid #000"}}>
            <h4>India</h4>
            <p>
              AP 2261, H Block 10th Street, <br />
              Kathiravan Colony, Anna Nagar West, <br />
              Chennai – 600040
            </p>
          </div>

          {/* INDIA */}
          <div className="office-card" style={{borderRadius: "17px",border: "2px solid #000"}}>
            <h4>India</h4>
            <p>
              Plot No. 3978, 6th Avenue, <br />
              S Block, Anna Nagar, <br />
              Chennai – 600040
            </p>
          </div>

          {/* UNITED KINGDOM */}
          <div className="office-card" style={{borderRadius: "17px",border: "2px solid #000"}}>
            <h4>United Kingdom</h4>
            <p>
              Titan Business Centre, Park House, <br />
              Bradford Road, Birstall, <br />
              West Yorkshire, WF17 9PH
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Contact;

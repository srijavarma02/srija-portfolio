






"use client";

const skillStyle = {
  padding: "10px 18px",
  borderRadius: "20px",
  border: "1px solid rgba(0,0,0,0.2)",
  background: "#fff",
  color: "#000",
  fontSize: "14px",
  fontWeight: "500",
  zIndex: 3,
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
};


const sectionStyle = {
  height: "100vh",
  paddingTop: "100px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "16px"
};

const profileCard = {
  padding: "18px 28px",
  borderRadius: "14px",
  border: "1px solid rgba(255,255,255,0.2)",
  color: "#fff",
  textDecoration: "none",
  fontSize: "18px",
  transition: "0.3s",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(8px)"
};


export default function Home() {
  return (
    <main style={{ background: "#000", color: "#fff" }}>

      {/* NAVBAR */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          padding: "16px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(10px)",
          zIndex: 1000
        }}
      >
        <h2 className="gradient-text">Portfolio</h2>
        <div style={{ display: "flex", gap: "20px" }}>
          <a href="#intro">Intro</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#profiles">Profiles</a>
          <a
  href="/resume.pdf"
  target="_blank"
  className="glow"
  style={{
    padding: "8px 16px",
    border: "1px solid white",
    borderRadius: "20px",
    fontWeight: "bold"
  }}
>
  <i className="fa-solid fa-file"></i> Resume
</a>

        </div>
      </nav>

      {/* INTRO */}
      <section id="intro" style={sectionStyle}>
  <h1 className="gradient-text" style={{ fontSize: "48px", fontWeight: "bold" }}>
    Hi, I’m <span style={{ color: "#7cffcb" }}>Srija Varma</span>
  </h1>

  <p style={{ fontSize: "20px", opacity: 0.8, textAlign: "center", maxWidth: "600px" }}>
    Computer Science & IoT student passionate about building
    intelligent systems and impactful tech.
  </p>

  <div style={{ display: "flex", gap: "20px", marginTop: "24px" }}>
    <a href="#projects" className="glow" style={primaryBtn}>
      View Projects
    </a>
    <a href="#profiles" className="glow" style={secondaryBtn}>
      Connect
    </a>
  </div>
</section>

      
      
      

      {/* ABOUT */}
    <section id="about" style={sectionStyle}>
  <h1 className="gradient-text" style={{ fontSize: "36px" }}>About Me</h1>

  <p style={{ maxWidth: "700px", textAlign: "center", opacity: 0.85 }}>
    I’m a second-year BTech student in <b>Computer Science & IoT</b> who enjoys
    building things that sit at the intersection of logic, creativity, and
    real-world impact.
  </p>

  {/* Highlight cards */}
  <div
    style={{
      display: "flex",
      gap: "24px",
      marginTop: "32px",
      flexWrap: "wrap",
      justifyContent: "center"
    }}
  >
    <div className="glow" style={aboutCard}>
      💻 <b>What I build</b>
      <p>Interactive web apps, visualizers, and IoT-based systems</p>
    </div>

    <div className="glow" style={aboutCard}>
      🧠 <b>What I enjoy</b>
      <p>Problem-solving, UI/UX</p>
    </div>

    <div className="glow" style={aboutCard}>
      🚀 <b>What I’m aiming for</b>
      <p>Strong fundamentals, real-world experience, and impactful projects</p>
    </div>
  </div>

  <p style={{ maxWidth: "700px", textAlign: "center", opacity: 0.85, marginTop: "32px" }}>
    I actively practice <b>DSA</b>, work with languages like <b>C, C++, Java,
    Python</b>, and explore full-stack development using the <b>MERN stack</b>.
    I enjoy collaborating in teams, participating in hackathons. Alongside technical work, I actively participate in organizing and conducting events, which has strengthened my leadership, coordination, and networking skills.
    
  </p>
</section>


 

 
 
 
 
 

 
 
 
 
 


      
      
      
      
      
      

      {/* SKILLS */}
      <section
        id="skills"
        style={{
          height: "100vh",
          paddingTop: "100px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative"
        }}
      >
        {/* Center Image */}
        <img
          src="/assets/avatar/idle.png"
          alt="Me"
          style={{
             width: "500px",
    zIndex: 2
            
            
          }}
        />

        {/* Floating Skills */}
        {/* Floating Skills */}

<div className="float3" style={{ ...skillStyle, position: "absolute", top: "16%" }}>SQL</div>
<div className="float1" style={{ ...skillStyle, position: "absolute", top: "18%", left: "22%" }}>C</div>

<div className="float2" style={{ ...skillStyle, position: "absolute", top: "18%", right: "22%" }}>C++</div>

<div className="float3" style={{ ...skillStyle, position: "absolute", top: "35%", left: "10%" }}>Java</div>

<div className="float4" style={{ ...skillStyle, position: "absolute", top: "35%", right: "10%" }}>Python</div>

<div className="float1" style={{ ...skillStyle, position: "absolute", bottom: "25%", left: "20%" }}>MERN</div>

<div className="float2" style={{ ...skillStyle, position: "absolute", bottom: "25%", right: "20%" }}>DSA</div>

<div className="float3" style={{ ...skillStyle, position: "absolute", bottom: "2%" }}>IoT</div>

        
        
        
        
        
         
        
        
        
        
        
      </section>

      {/* PROJECTS */}
    <section
  id="projects"
  style={{
    minHeight: "100vh",
    paddingTop: "100px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "40px"
  }}
>
  <h1 className="gradient-text" style={{ fontSize: "36px" }}>Projects</h1>

  <div 
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "30px",
      width: "80%",
      backgroundColor:"transparent"
    }}
  >
    <ProjectCard
      title="Smart AI-Integrated Blind Cane"
      description="Designed an advanced assistive mobility system that integrates an AI-based vision model with an Arduino powered smart cane. The prototype employs a 360° camera for continuous environmental perception and multiple ultrasonic sensors for real-time obstacle detection. A Bluetooth module transmits audio feedback to the user, providing context-aware voice alerts, while a high-decibel buzzer activates when obstacles are detected within 30 cm"
      tech="Arduino • AI • IoT •MERN"
    />

    <ProjectCard
      title="TripMate – AI Integrated Smart Travel Companion "
      description="Designed and developed a prototype of an intelligent travel companion mobile application focused on enhancing user convenience and safety. The app integrates features such as an expense tracker, offline maps, personalized place suggestions with a fun fact regarding it based on user preferences, and AI-generated travel itineraries. It also supports direct bookings for flights, hotels, and tourist attractions, along with real-time weather updates, currency conversion, translation support, and access to local guides. Additional functionalities include group travel coordination, previous traveller insights, and an integrated SOS system that can send emergency messages and calls to registered contacts."
      tech="AI • API's • MERN • React Native"
    />

    <ProjectCard
      title="DSA Visualizer"
      description="DSA Visualizer is an interactive web application that visually demonstrates core data structures and algorithms. It helps users understand how algorithms work internally through step-by-step animations and real-time execution. The application covers fundamental data structures like arrays,linked lists,stacks,queues,tress and graphs,along with essential algorithms such as sorting and searching.Users can select different algorithms to visualize their operations,adjust speed settings,and observe the impact of various inputs.The project aims to enhance learning and comprehension of DSA concepts for students and enthusiasts."
      tech="DSA • JavaScript"
    />
  </div>
</section>

    
    
    

      {/* PROFILES */}
<section
  id="profiles"
  style={{
    height: "100vh",
    paddingTop: "120px",
    background: "#000",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "40px"
  }}
>
  <h1 className="gradient-text" style={{ fontSize: "36px" }}>Profiles</h1>

  <div
    style={{
      display: "flex",
      gap: "30px",
      flexWrap: "wrap",
      justifyContent: "center"
    }}
  >
    <a className="glow" href="https://github.com/srijavarma02" target="_blank" style={profileCard}>
      <i className="fa-brands fa-github"></i> GitHub

    </a>

    <a className="glow" href="https://www.linkedin.com/in/srija-varma-saripella-8238412a9/" target="_blank" style={profileCard}>
      <i className="fa-brands fa-linkedin"></i> LinkedIn
    </a>

    <a className="glow" href="https://leetcode.com/u/srijavarma_2/" target="_blank" style={profileCard}>
      <i className="fa-solid fa-code"></i> LeetCode
    </a>

    <a className="glow" href="https://www.codechef.com/users/srija_0202" target="_blank" style={profileCard}>
  <i className="fa-solid fa-bowl-food"></i> CodeChef
</a>


    <a className="glow" href="mailto:srijavarma22@gmail.com" style={profileCard}>
      <i className="fa-solid fa-envelope"></i> Email
    </a>
  </div>
</section>

      
      
      
      

    </main>
  );
}
function ProjectCard({ title, description, tech }) {
  return (
    <div
      style={{
        background: "#fff",
        color: "#000",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
      }}
    >
      <h3>{title}</h3>
      <p style={{ margin: "10px 0" }}>{description}</p>
      <p style={{ fontSize: "14px", opacity: 0.7 }}>{tech}</p>
    </div>
  );
}
const primaryBtn = {
  padding: "12px 24px",
  background: "#7cffcb",
  color: "#000",
  borderRadius: "24px",
  fontWeight: "bold"
};

const secondaryBtn = {
  padding: "12px 24px",
  border: "1px solid #7cffcb",
  borderRadius: "24px"
};

const aboutCard = {
  width: "220px",
  padding: "20px",
  borderRadius: "16px",
  background: "rgba(255,255,255,0.05)",
  textAlign: "center"
};



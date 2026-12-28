'use client'
import { useState } from "react";
import "./style.css";

const stats = [
  { icon: "⚙️", count: "2067", title: "Engineering" },
  { icon: "🧪", count: "1773", title: "Science" },
  { icon: "🎨", count: "1266", title: "Arts" },
  { icon: "❤️", count: "122", title: "Medical" },
  { icon: "🏥", count: "622", title: "Paramedical" },
  { icon: "🎓", count: "471", title: "Diploma" },
  { icon: "📖", count: "18", title: "Skill Courses" },
];

const milestones = [
  {
    year: "2010",
    title: "Vidhai Initiated",
    color: "yellow",
  },
  {
    year: "2015",
    title: "Thai Program Launched",
    color: "green",
  },
  {
    year: "2020",
    title: "COVID-19 Relief Support",
    color: "green",
  },
  {
    year: "2022",
    title: "ANPF Fellowship Launched",
    color: "yellow",
  },
  {
    year: "2025",
    title: "Ennuvathu Uyairvu 15th Year Celebration",
    color: "yellow",
  },
];

const stories = [
  {
    id: 1,
    name: "Ramu R",
    batch: "Vidhai Batch – 2014",
    image: "/assets/images/alumini/ramu-2014.jpg",
    description:
      "Overcame many challenges and currently working as a Senior Associate at Hewlett Packard Enterprise (HPE)",
  },
  {
    id: 2,
    name: "Naveenkumar",
    batch: "Vidhai Batch – 2011",
    image: "/assets/images/alumini/naveenkumar-2011.jpg",
    description:
      "First graduate in his family and currently working as a Senior UI/UX Designer.",
  },
  {
    id: 3,
    name: "Manojkumar V",
    batch: "Vidhai Batch – 2015",
    image: "/assets/images/alumini/manojkumar-2015.jpg",
    description:
      "He is from Bommayagoundanpatti in Theni district and currently working as a Design Engineer at Ford Motor Company.",
  },
  {
    id: 4,
    name: "Usha R",
    batch: "Vidhai Batch – 2011",
    image: "/assets/images/alumini/usha-2011.jpg",
    description:
      "She is from - Koovathur, Ariyalur district; earned four degrees and became the first graduate in her family.",
  },
];

const supportCards = [
  {
    amount: "₹60,000",
    icon: "🎓",
    text: "Support one student's residential expenses for one year",
    footer: "One Year Support",
  },
  {
    amount: "₹1,00,000",
    icon: "📖",
    text: "Support one student's academic & residential expenses for one year",
    footer: "One Year Support",
  },
  {
    amount: "₹2,50,000",
    icon: "👥",
    text: "Support a student throughout their Arts & Science degree",
    footer: "Full Course Support",
  },
  {
    amount: "₹4,50,000",
    icon: "💼",
    text: "Support a student throughout their Professional degree",
    footer: "Full Course Support",
  },
  {
    amount: "₹5,000 / month",
    icon: "❤️",
    text: "Recurring support for a specific student",
    footer: "Monthly Support",
  },
];

function Home() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev + 2 >= stories.length ? 0 : prev + 2
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev - 2 < 0 ? stories.length - 2 : prev - 2
    );
  };

  const visibleStories = stories.slice(current, current + 2);

  return (
    <>
      <div className="hero">

        <div className="bg-image">

          <div className="overlay">

            <div className="content">

              <div className="left">
                <h1>
                  <span>JOURNEY</span>
                  <br />
                  OF
                  <br />
                  <span>VIDHAI</span>
                </h1>

                <p className="desc">
                  To bring about a significant positive change in the
                  socio-economic status of the rural society by offering
                  quality education to the deserving students.
                </p>

              </div>

            </div>

            <div className="stats">

              <div className="card">
                <h2>6400+</h2>
                <p>Students Supported</p>
              </div>

              <div className="card">
                <h2>4500+</h2>
                <p>Graduates</p>
              </div>

              <div className="card">
                <h2>1700+</h2>
                <p>Currently Studying</p>
              </div>

              <div className="card">
                <h2>95000+</h2>
                <p>Applications Received</p>
              </div>

              <div className="card">
                <h2>15+</h2>
                <p>Years of Impact</p>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="about-section">
        <div className="about-content">
          <h1 className="sub-title" style={{ color: "#00abc0" }}>ABOUT VIDHAI</h1>
          <p className="description">
            Vidhai was initiated in 2010 for rural government school students.
            We support deserving students in pursuing higher education in fields
            like Engineering, Medicine, Arts, Science and more.
          </p>

          <div className="feature">
            <div className="icon">👁️</div>
            <div>
              <h3><b>Our Vision</b></h3>
              <p>
                To bring about a significant positive change in the socio-economic
                status of the rural society by offering quality education.
              </p>
            </div>
          </div>

          <div className="feature">
            <div className="icon">🎯</div>
            <div>
              <h3><b>Our Mission</b></h3>
              <p>
                Strive to bridge the gap between deserving candidates and quality
                education and build a new generation of responsible youth.
              </p>
            </div>
          </div>
        </div>

        <div className="about-image">
          <img
            src="/assets/images/about_vidhai.png"
            alt="Students"
          />
        </div>
      </div>
      <div className="impact-section">
        <p className="impact-subtitle">OUR IMPACT</p>
        <h2 className="impact-title">Students Across Streams</h2>

        <div className="stats-container">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-icon">{item.icon}</div>
              <h3>{item.count}</h3>
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="journey-section">
        <div className="journey-content">

          <div className="journey-left">
            <span className="section-tag" style={{fontSize:"20px"}}>OUR JOURNEY</span>

            <h2>Fifteen Years of Vidhai Journey</h2>

            <div className="timeline">
              <div className="line"></div>

              <div className="milestone yellow">
                <div className="dot"></div>
                <h4>2010</h4>
                <p>Vidhai Initiated</p>
              </div>

              <div className="milestone green">
                <div className="dot"></div>
                <h4>2015</h4>
                <p>Thai Program Launched</p>
              </div>

              <div className="milestone green">
                <div className="dot"></div>
                <h4>2020</h4>
                <p>COVID-19 Relief Support</p>
              </div>

              <div className="milestone yellow">
                <div className="dot"></div>
                <h4>2022</h4>
                <p>ANPF Fellowship Launched</p>
              </div>

              <div className="milestone yellow">
                <div className="dot"></div>
                <h4>2025</h4>
                <p>Ennuvathu Uyarvu 15th Year Celebration</p>
              </div>
            </div>
          </div>

          <div className="impact-card">
            <div className="impact-left">
              <div className="laurel-circle">
                <span className="years">15+</span>
                <p>Years of Impact</p>
              </div>
            </div>

            <div className="impact-right">
              <div className="stat">
                <h3>83%</h3>
                <p>First generation students</p>
              </div>

              <div className="stat">
                <h3>10%</h3>
                <p>Orphaned children</p>
              </div>

              <div className="stat">
                <h3>34%</h3>
                <p>From single parent households</p>
              </div>
            </div>
          </div>

        </div>
      </div>
      <section className="success-section">
  <p className="sub-title">SUCCESS STORIES</p>

  <h2 className="main-title">
    Together, We Empower Futures
  </h2>

  <div className="slider-wrapper">
    
    <button className="nav-btn" onClick={prevSlide}>
      ❮
    </button>

    <div className="cards-container">
      {visibleStories.map((story) => (
        <div className="story-card" key={story.id}>
          
          <img
            src={story.image}
            alt={story.name}
            className="story-image"
          />

          <div className="story-content">
            <h3>{story.name}</h3>

            <h5>{story.batch}</h5>

            <p>{story.description}</p>

            <a href="/">Read Story →</a>
          </div>

        </div>
      ))}
    </div>

    <button className="nav-btn" onClick={nextSlide}>
      ❯
    </button>

  </div>

  <div className="dots">
    {[0, 1].map((dot) => (
      <span
        key={dot}
        className={
          dot === current / 2
            ? "dot active"
            : "dot"
        }
      />
    ))}
  </div>
</section>
<section className="footprints-section">
  <div className="footprints-content">

    <div className="left-side">
      <p className="section-tag-foot" style={{fontSize:"20px"}}>OUR FOOTPRINTS</p>

      <h2>Across Tamil Nadu</h2>

      <div className="stats-row">

        <div className="stat-box">
          <div className="icon">📍</div>
          <div>
            <h3>20+</h3>
            <p>Districts</p>
          </div>
        </div>

        <div className="stat-box">
          <div className="icon">🏠</div>
          <div>
            <h3>1000+</h3>
            <p>Villages</p>
          </div>
        </div>

        <div className="stat-box">
          <div className="icon">🏫</div>
          <div>
            <p>Govt. Schools</p>
            <p>Collaboration</p>
          </div>
        </div>

        <div className="stat-box">
          <div className="icon">♣</div>
          <div>
            <p>Community</p>
            <p>Impact</p>
          </div>
        </div>

      </div>

      <button className="location-btn">
        View All Locations →
      </button>
    </div>

    <div className="right-side">
      <img
        src="/assets/images/tamilnadu.png"
        alt="Tamil Nadu Map"
        className="map-image"
      />
    </div>

  </div>
</section>
<section className="support-section">
  <p className="support-tag">SUPPORT VIDHAI</p>

  <h2 className="support-title">
    Your Support Can Change a Life
  </h2>

  <div className="support-grid">
    {supportCards.map((card, index) => (
      <div className="support-card" key={index}>
        <div className="support-icon">{card.icon}</div>

        <h3>{card.amount}</h3>

        <p>{card.text}</p>

        <div className="support-footer">
          {card.footer}
        </div>
      </div>
    ))}
  </div>

  <button className="fund-btn">
    Explore All Funding Options →
  </button>
</section>
    </>
  );
}

export default Home;

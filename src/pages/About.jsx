import { useEffect } from 'react';
import './About.css';

function About() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about">
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content animate-on-scroll">
          <h1>About Dance Academy</h1>
          <p>Inspiring dancers since 2010 💃</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-section animate-on-scroll">
            <div className="section-content">
              <div className="text-content">
                <h2>Our Story 📖</h2>
                <p>
                  Dance Academy was founded in 2010 with a passion for bringing the joy of dance to everyone. 
                  What started as a small studio with just a handful of students has grown into a 
                  thriving community of over 500 dancers of all ages and skill levels.
                </p>
                <p>
                  Our founder, Elena Rodriguez, was a professional dancer who wanted to create a space 
                  where people could discover their love for movement in a welcoming environment.
                </p>
              </div>
              <div className="image-content">
                <div className="about-image story"></div>
              </div>
            </div>
          </div>

          <div className="about-section animate-on-scroll">
            <div className="section-content reverse">
              <div className="image-content">
                <div className="about-image mission"></div>
              </div>
              <div className="text-content">
                <h2>Our Mission 🎯</h2>
                <p>
                  We believe dance is more than just movement—it's a form of expression, a way to 
                  build confidence, and a path to physical and mental wellness. Our mission is to 
                  provide high-quality dance education in a supportive and inclusive environment.
                </p>
                <ul>
                  <li>✨ Foster creativity and self-expression</li>
                  <li>🤝 Build a supportive dance community</li>
                  <li>🏆 Develop technical excellence</li>
                  <li>💪 Promote physical and mental wellness</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="stats-section animate-on-scroll">
            <h2>Our Achievements 🏆</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">Happy Students</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">15</div>
                <div className="stat-label">Expert Instructors</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">25+</div>
                <div className="stat-label">Dance Styles</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50+</div>
                <div className="stat-label">Awards Won</div>
              </div>
            </div>
          </div>

          <div className="about-section animate-on-scroll">
            <h2>Meet Our Instructors 👨🏫👩🏫</h2>
            <div className="instructors-grid">
              <div className="instructor-card">
                <div className="instructor-image sarah"></div>
                <h3>Sarah Martinez</h3>
                <p>Ballet & Contemporary</p>
                <div className="instructor-bio">
                  <p>15+ years experience, Former principal dancer at National Ballet</p>
                </div>
              </div>
              <div className="instructor-card">
                <div className="instructor-image james"></div>
                <h3>James Wilson</h3>
                <p>Hip-Hop & Street Dance</p>
                <div className="instructor-bio">
                  <p>International hip-hop champion, Choreographer for music videos</p>
                </div>
              </div>
              <div className="instructor-card">
                <div className="instructor-image maria"></div>
                <h3>Maria Garcia</h3>
                <p>Salsa & Latin Dance</p>
                <div className="instructor-bio">
                  <p>World Salsa Champion, 20+ years teaching experience</p>
                </div>
              </div>
              <div className="instructor-card">
                <div className="instructor-image alex"></div>
                <h3>Alex Chen</h3>
                <p>Jazz & Musical Theatre</p>
                <div className="instructor-bio">
                  <p>Broadway performer, Specialized in musical theatre dance</p>
                </div>
              </div>
            </div>
          </div>

          <div className="facilities-section animate-on-scroll">
            <h2>Our Facilities 🏢</h2>
            <div className="facilities-grid">
              <div className="facility-card">
                <div className="facility-image studio1"></div>
                <h3>Main Studio</h3>
                <p>Spacious 1000 sq ft studio with professional flooring and mirrors</p>
              </div>
              <div className="facility-card">
                <div className="facility-image studio2"></div>
                <h3>Practice Rooms</h3>
                <p>Private practice spaces available for individual training</p>
              </div>
              <div className="facility-card">
                <div className="facility-image changing"></div>
                <h3>Changing Rooms</h3>
                <p>Clean, modern changing facilities with lockers</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
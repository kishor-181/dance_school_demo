import { useEffect } from 'react';
import './Home.css';

function Home() {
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
    <div className="home">
      <section className="hero">
        <div className="hero-content animate-on-scroll">
          <h1>Welcome to Dance Academy</h1>
          <p>Transform Your Passion Into Performance</p>
          <button className="cta-button">Start Your Journey</button>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💃</div>
              <h3>Expert Instructors</h3>
              <p>Learn from professional dancers with years of experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎵</div>
              <h3>Multiple Styles</h3>
              <p>Ballet, Hip-Hop, Contemporary, Salsa, and more</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Performance Opportunities</h3>
              <p>Showcase your skills in recitals and competitions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Community</h3>
              <p>Join a supportive community of dance enthusiasts</p>
            </div>
          </div>
        </div>
      </section>

      <section className="classes">
        <div className="container">
          <h2 className="animate-on-scroll">Our Dance Classes</h2>
          <div className="classes-grid">
            <div className="class-card animate-on-scroll">
              <div className="class-image ballet"></div>
              <h3>Ballet</h3>
              <p>Classical technique and grace</p>
            </div>
            <div className="class-card animate-on-scroll">
              <div className="class-image hiphop"></div>
              <h3>Hip-Hop</h3>
              <p>Urban street dance styles</p>
            </div>
            <div className="class-card animate-on-scroll">
              <div className="class-image contemporary"></div>
              <h3>Contemporary</h3>
              <p>Modern expressive movement</p>
            </div>
            <div className="class-card animate-on-scroll">
              <div className="class-image salsa"></div>
              <h3>Latin</h3>
              <p>Latin dance and rhythm</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2 className="animate-on-scroll">What Our Students Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial animate-on-scroll">
              <p>"Best dance academy in town! The instructors are amazing and supportive."</p>
              <span>- Sarah Johnson</span>
            </div>
            <div className="testimonial animate-on-scroll">
              <p>"I've improved so much in just 6 months. Highly recommend!"</p>
              <span>- Michael Chen</span>
            </div>
            <div className="testimonial animate-on-scroll">
              <p>"Great atmosphere and wonderful community. Love it here!"</p>
              <span>- Emily Rodriguez</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

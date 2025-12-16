import { useState, useEffect } from 'react';
import './FAQ.css';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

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

  const faqs = [
    {
      question: 'What age groups do you teach? 👶👦👧🧑',
      answer: 'We offer classes for all age groups, from children as young as 4 years old to adults of all ages. Our classes are divided by age and skill level to ensure the best learning experience. We have special programs for toddlers, kids, teens, and adults.'
    },
    {
      question: 'Do I need prior dance experience? 🤔',
      answer: 'Not at all! We welcome dancers of all levels, from complete beginners to advanced dancers. Our instructors will assess your level and place you in the appropriate class. We believe everyone can learn to dance with proper guidance and practice.'
    },
    {
      question: 'What should I wear to class? 👕👖',
      answer: 'Wear comfortable, flexible clothing that allows you to move freely. For ballet classes, we recommend leotards and tights. For hip-hop, comfortable athletic wear works best. Dance shoes are recommended but sneakers are fine for your first class.'
    },
    {
      question: 'How long are the classes? ⏰',
      answer: 'Most classes are 60 minutes long. Some advanced and specialized classes may be 90 minutes. We also offer shorter 45-minute classes for younger children (ages 4-7) and 30-minute classes for toddlers.'
    },
    {
      question: 'Can I try a class before enrolling? 🆓',
      answer: 'Yes! We offer a free trial class for new students. This allows you to experience our teaching style and facility before committing to a full session. Just call us or visit our studio to schedule your trial class.'
    },
    {
      question: 'What is your cancellation policy? 📅',
      answer: 'We require 24 hours notice for class cancellations. You can make up missed classes within the same session at no extra charge. For monthly memberships, you can freeze your account for up to 2 weeks per year.'
    },
    {
      question: 'Do you offer private lessons? 👨‍🏫',
      answer: 'Yes, we offer private and semi-private lessons for students who want more personalized instruction. Private lessons are $75/hour and semi-private (2 students) are $50/hour per person. Contact us to schedule with your preferred instructor.'
    },
    {
      question: 'Are there performance opportunities? 🎭',
      answer: 'Absolutely! We hold annual recitals in spring and winter, participate in local dance competitions, and organize flash mobs. Performance participation is optional but highly encouraged as it builds confidence and performance skills.'
    },
    {
      question: 'What dance styles do you offer? 💃',
      answer: 'We offer Ballet, Hip-Hop, Contemporary, Jazz, Tap, Salsa, Bachata, Ballroom, Lyrical, Musical Theatre, and Breakdancing. We also have fusion classes that combine multiple styles for a unique experience.'
    },
    {
      question: 'How much do classes cost? 💰',
      answer: 'Single drop-in classes are $25. Monthly unlimited is $120. 8-class packages are $180 (valid for 3 months). We offer student discounts (15% off) and family packages. Private lessons start at $75/hour.'
    },
    {
      question: 'Do you have parking available? 🚗',
      answer: 'Yes! We have a free parking lot with 30 spaces right next to our studio. Street parking is also available. The studio is easily accessible by public transportation with a bus stop just 2 blocks away.'
    },
    {
      question: 'What safety measures do you have? 🛡️',
      answer: 'We maintain a clean, safe environment with professional dance floors, proper ventilation, first aid kits, and trained staff. All instructors are background checked and certified. We follow all health guidelines and have safety protocols in place.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq">
      <section className="faq-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content animate-on-scroll">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about Dance Academy 🤔💭</p>
        </div>
      </section>

      <section className="faq-content">
        <div className="container">
          <div className="faq-intro animate-on-scroll">
            <h2>Everything You Need to Know 📚</h2>
            <p>We've compiled the most common questions from our students and their families. 
               If you don't find what you're looking for, don't hesitate to contact us!</p>
          </div>

          <div className="faq-categories animate-on-scroll">
            <div className="category-card">
              <div className="category-icon">🎓</div>
              <h3>Classes & Learning</h3>
              <p>Information about our classes, levels, and teaching methods</p>
            </div>
            <div className="category-card">
              <div className="category-icon">💰</div>
              <h3>Pricing & Policies</h3>
              <p>Details about costs, cancellations, and studio policies</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🏢</div>
              <h3>Facilities & Safety</h3>
              <p>Information about our studio, parking, and safety measures</p>
            </div>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item animate-on-scroll ${openIndex === index ? 'active' : ''}`}>
                <div className="faq-question" onClick={() => toggleFAQ(index)}>
                  <h3>{faq.question}</h3>
                  <span className="toggle-icon">{openIndex === index ? '−' : '+'}</span>
                </div>
                <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="faq-cta animate-on-scroll">
            <div className="cta-content">
              <h2>Still have questions? 🤷‍♀️</h2>
              <p>Our friendly staff is here to help! Contact us for more information or to schedule your free trial class.</p>
              <div className="cta-buttons">
                <a href="/contact" className="cta-button primary">Contact Us</a>
                <a href="tel:+1234567890" className="cta-button secondary">📞 Call Now</a>
              </div>
            </div>
            <div className="cta-image">
              <div className="help-image"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FAQ;
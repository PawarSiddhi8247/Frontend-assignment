import './App.css';

// Images go in public/images/ and are used as /images/<name>
const services = [
  ['icon-seo.svg', 'Automotive SEO', 'Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today'],
  ['icon-ppc.svg', 'PPC Precision', 'Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.'],
  ['icon-social.svg', 'Social Acceleration', "Engage and influence your audience across social media platforms, amplifying your brand's presence and connection."],
  ['icon-content.svg', 'Content Excellence', 'Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.'],
  ['icon-web.svg', 'Web Design', 'Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.'],
  ['icon-data.svg', 'Data-Driven Insights', 'Leverage data to refine your strategies, making informed decisions that drive revenue growth.'],
  ['icon-end.svg', 'End-to-End Solutions', 'From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.'],
  ['icon-video.svg', 'Video marketing', 'Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.'],
];

const landscape = [
  ['Market Trends Analysis', 'Predictive insights to guide real estate strategies.'],
  ['Targeted Buyer Persona', 'Understand and connect with your ideal property buyers.'],
  ['Competitor Insights', 'Stand out in the property market with informed strategies.'],
  ['Visual Content Appeal', 'Captivate buyers with appealing visuals and immersive experiences.'],
];

const conversions = [
  ['cta.png', 'Call-to-Action Optimization', 'Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.'],
  ['landing.png', 'Landing Page Efficiency', 'Tailored landing pages are designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.'],
  ['social-proof.png', 'Social Proof Utilization', 'Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action'],
  ['mobile.png', 'Mobile-Friendly Experience', 'With a responsive design approach, our strategies ensure a seamless browsing experience across all devices. This responsiveness enhances engagement and conversions by accommodating the preferences of on-the-go property seekers.'],
];

const expertise = [
  ['effective-ctas.png', 'Effective CTAs', 'See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.'],
  ['optimized-pages.png', 'Conversion-Optimized Landing Pages', 'Explore a case study where our landing page optimization increased property lead conversion rates by 30%'],
  ['trust.png', 'Trust Building with Social Proof', 'Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates for a property development project'],
  ['mobile-first.png', 'Mobile-First Success:', 'Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users for a real estate agency.'],
];

const faqs = [
  ['1. What services does Osumare offer to real estate brands?', 'We offer SEO, PPC, social media, content, web design, video marketing and data-driven reporting, all tailored to the property market.'],
  ['2. How quickly can I expect to see results?', 'Paid campaigns can generate inquiries within weeks, while SEO and content typically build momentum over a few months.'],
  ['3. How does Osumare measure campaign success?', "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand."],
];

const menu = ['Home', 'About', 'Services', 'Work', 'Blog', 'Career'];
const social = [['X', 'X (Twitter)'], ['f', 'Facebook'], ['▶', 'YouTube'], ['P', 'Pinterest'], ['W', 'WhatsApp'], ['IG', 'Instagram']];

function GetStarted() {
  return <a className="btn" href="#contact">Get started</a>;
}

function App() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! We will get back to you soon.');
    e.target.reset();
  };

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>

      {/* Navbar */}
      <header className="navbar container">
        <a href="#top"><img src="/images/image.png" alt="Osumare" width="140" height="56" /></a>
        <a className="btn btn-outline" href="#contact">Contact us</a>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero container" id="top">
          <h1>Elevate <span className="blue">Real Estate Success</span> with Osumare's Digital Expertise</h1>
          <p>Tailored Solutions for Thriving in the Digital Real Estate Landscape</p>
          <GetStarted />
          <img src="/images/image1.png" alt="Real estate sign reading 'We Need Marketing' in front of a house" width="796" height="538" />
        </section>

        {/* Services */}
        <section className="section grey" id="services">
          <div className="container">
            <h2>Our Service Offerings</h2>
            <p className="sub">Strategies that Drive Property Market Excellence</p>
            <ul className="cards cards-4">
              {services.map(([icon, title, text]) => (
                <li className="card small" key={title}>
                  <img src={`/images/${icon}`} alt="" width="40" height="40" loading="lazy" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <p className="center"><GetStarted /></p>
          </div>
        </section>

        {/* About / Digital Mastery (replaces "Who We Are") */}
        <section className="section container" id="about">
          <h2>Real Estate-Focused Digital Mastery</h2>
          <div className="split">
            <img src="/images/image11.png" alt="Person pushing a growth arrow upward" width="400" height="300" loading="lazy" />
            <div>
              <h3 className="big">Unlock the Potential of Digital Real Estate Excellence</h3>
              <p>At Osumare, we understand that the real estate landscape demands a digital presence that aligns with the intricacies of property marketing. Our range of specialized services is meticulously designed to catapult your brand's success in the ever-evolving digital property market.</p>
              <GetStarted />
            </div>
          </div>
        </section>

        {/* Digital landscape */}
        <section className="section container">
          <h2>Navigating Real Estate's Digital Landscape</h2>
          <p className="sub">Insights for Real Estate Marketing Advantage</p>
          <div className="split">
            <ul className="list">
              {landscape.map(([title, text]) => (
                <li className="card" key={title}><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ul>
            <img src="/images/image12.png" alt="Presenter pointing at a board that reads 'We Are Expert'" width="520" height="440" loading="lazy" />
          </div>
        </section>

        {/* Path to purchase + conversions */}
        <section className="section container">
          <h2>Driving Property Inquiries to Conversions</h2>
          <p className="sub">Streamlined Strategies for Real Estate Success</p>
          <div className="split">
            <img src="/images/image13.png" alt="House under a magnifying glass" width="440" height="320" loading="lazy" />
            <div>
              <h3 className="big">Optimized Path to Property Purchase</h3>
              <p>In the dynamic realm of real estate, the journey from a property inquiry to a successful conversion demands a well-crafted approach. At Osumare, we specialize in guiding potential buyers through this journey seamlessly, maximizing inquiries-turned-conversions with expert strategies.</p>
              <GetStarted />
            </div>
          </div>
        </section>

        <section className="section container">
          <h2>Driving Property Inquiries to Conversions</h2>
          <ul className="cards cards-2">
            {conversions.map(([img, title, text]) => (
              <li className="feature" key={title}>
                <img src={`/images/${img}`} alt="" width="132" height="132" loading="lazy" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Expertise */}
        <section className="section container" id="work">
          <h2>Our Expertise in Action</h2>
          <ul className="cards cards-2">
            {expertise.map(([img, title, text]) => (
              <li className="feature" key={title}>
                <img src={`/images/${img}`} alt="" width="132" height="132" loading="lazy" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Peace of mind */}
        <section className="section gradient">
          <div className="container narrow center">
            <h2>Your Peace of Mind</h2>
            <p>Through our conversion-focused strategies, we ensure that property seekers are not just visitors, but engaged prospects ready to make their next move in the real estate market</p>
            <GetStarted />
          </div>
        </section>

        {/* Testimonial */}
        <section className="section gradient" id="blog">
          <div className="container">
            <h2>What Our Pharma Partners Say</h2>
            <p className="sub">Driving Transformations, One Brand at a Time</p>
            <figure className="testimonial card">
              <img className="video" src="/images/testimonial.jpg" alt="Tabish Khan, client of Osumare" width="420" height="326" loading="lazy" />
              <figcaption>
                <div className="person">
                  <img src="/images/avatar.jpg" alt="" width="56" height="56" loading="lazy" />
                  <strong>Tabish khan</strong>
                  <span className="quote" aria-hidden="true">&rdquo;</span>
                </div>
                <blockquote>Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.</blockquote>
              </figcaption>
            </figure>
            <div className="arrows">
              <button type="button" aria-label="Previous testimonial">&larr;</button>
              <button type="button" aria-label="Next testimonial">&rarr;</button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section container narrow" id="career">
          <h2>Frequently Asked Questions</h2>
          <p className="sub">Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to engage with your brand.</p>
          <div className="faq">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 2}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact form */}
        <section className="section gradient" id="contact">
          <div className="container narrow center">
            <h2>Connect with Our Digital Marketing Experts</h2>
            <p className="sub">Reach Out for Tailored Strategies and Results-Driven Solutions. Let's Elevate Your Online Presence Together</p>
            <form className="form card" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" placeholder="Enter your name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" placeholder="Enter your Number" autoComplete="tel" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="Enter your email" autoComplete="email" required />
              </div>
              <div className="field message">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Enter your Message." />
              </div>
              <button className="btn" type="submit">Get started</button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <img src="/images/logo.png" alt="Osumare" width="140" height="56" loading="lazy" />
            <p>The best digital marketing agency in Pune with a proven track record of consistently delivering quality service.</p>
            <h2>Address</h2>
            <address>Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi, Pune-14, Maharashtra, India.</address>
            <h2>Contacts</h2>
            <p>
              <a href="mailto:hello@osumare.in">hello@osumare.in</a><br />
              <a href="tel:+918459876226">+91 8459 8762 26</a>
            </p>
          </div>
          <nav aria-label="Footer">
            <h2>Menu</h2>
            <ul>
              {menu.map((m) => (
                <li key={m}><a href={m === 'Home' ? '#top' : `#${m.toLowerCase()}`}>{m}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Social</h2>
            <ul className="social">
              {social.map(([label, name]) => (
                <li key={name}><a href="#" aria-label={name}>{label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="copy">&copy; 2023 Osumare. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;

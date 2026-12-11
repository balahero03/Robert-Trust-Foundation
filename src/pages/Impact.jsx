import { Link } from 'react-router-dom'
import CountUp from '../components/CountUp.jsx'
import SmartImage from '../components/SmartImage.jsx'
import eduHelp from '../assets/impact/Edu-help12.webp'
import talent from '../assets/impact/Talent.webp'
import celeb from '../assets/impact/Celeb.webp'
import flowerShop from '../assets/impact/flowershop.webp'
import safeHomeShop from '../assets/impact/safe-home-shop.webp'

const stats = [
  { value: 10, suffix: '+', label: 'Students', sub: 'Education sponsorship' },
  { value: 100, suffix: '+', label: 'Families', sub: 'Reached through love and support' },
  { value: 1, suffix: '', label: 'Founder', sub: 'One woman-led initiative' },
]

const stories = [
  {
    images: [eduHelp],
    title: 'Growing Together, One School Year at a Time',
    text: "For the past three years, she has been a part of our journey. Today, she is in Class 2, and watching her grow, learn, and experience childhood is a joy of its own. For us, education is not just about paying fees or providing essentials; it's about being there, consistently, and reminding a little girl that her dreams matter. We don't want her to see this as help, but simply as people walking alongside her, cheering her on as she grows.",
    tag: 'Education Sponsorship',
  },
  {
    images: [flowerShop],
    title: 'A Small Step Towards a Big Dream',
    text: "A small step towards a big dream! We helped establish a flower shop for a woman battling cancer, creating an opportunity for her to pursue entrepreneurship and build an independent livelihood. Beyond extending support, the initiative was about empowering her to continue pursuing her aspirations, embrace new possibilities, and shape her own future with strength and determination. A reminder that circumstances need not define one's dreams. 🌸",
    tag: 'Livelihood Support',
  },
  {
    images: [talent],
    title: 'Discovering Passion, Nurturing Possibilities',
    text: " We believe everyone deserves the opportunity to discover their strengths, explore their interests, and pursue what brings them joy. Through our support and encouragement, we walk alongside him as he discovers his talents and nurtures his dreams. For us, it is not just about helping someone move forward, but about creating a space where people feel valued, included, and encouraged to become who they truly wish to be.Because everyone deserves to be seen for who they are, believed in, and given the space to flourish.",
    tag: 'Empowerment',
  },
  {
    images: [celeb],
    title: 'Sharing Festivals, Sharing Joy',
    text: "For many people, festivals like Diwali can feel like just another lonely day. We make sure no one celebrates alone — we sit with them, share sweets and laugh together. It doesn't take a fortune to bring happiness; it only takes a little humanity and the willingness to show up.",
    tag: 'Community Support',
  },
  {
    images: [safeHomeShop],
    title: 'A Safe Home and a New Beginning',
    text: 'We helped build a safe new house for a differently-abled child whose fragile bones mean she must be lifted with care, replacing the unsafe thatched-roof home her family once lived in. We also set up a multipurpose shop to help a cancer patient manage her medical expenses.',
    tag: 'Community Support',
  },
]

function Impact() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 96 }}>
        <div className="container">
          <p className="section-label">The Difference We Make</p>
          <h1>Our Impact</h1>
          <p>More than numbers, these are lives and stories.</p>
          <span className="page-hero-accent" />
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>
                <CountUp value={s.value} suffix={s.suffix} format={s.format ?? true} />
              </strong>
              <span className="stat-label">{s.label}</span>
              <span className="stat-sub">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">On the Ground</p>
            <h2 className="section-title">Real Stories, Real Impact</h2>
          </div>

          <div className="story-grid">
            {stories.map((s, idx) => (
              <article
                key={s.title}
                className={`card card-hover story-card${idx % 2 === 1 ? ' story-card-reverse' : ''}`}
              >
                <div className="story-images">
                  {s.images.map((img, i) => (
                    <SmartImage key={i} src={img} alt={s.title} />
                  ))}
                </div>
                <div className="story-body">
                  <div className="tag-row">
                    <span className="tag">{s.tag}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Help us grow our impact</h2>
              <p>Every contribution brings a child closer to a safe, healthy, and educated future.</p>
            </div>
            <div className="cta-actions">
              <a href="#donate" className="btn btn-primary">Donate</a>
              <Link to="/volunteer" className="btn btn-outline">Volunteer</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Impact

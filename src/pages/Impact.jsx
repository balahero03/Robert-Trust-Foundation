import { Link } from 'react-router-dom'
import CountUp from '../components/CountUp.jsx'
import SmartImage from '../components/SmartImage.jsx'
import eduHelp from '../assets/initiatives/Edu-help12.PNG'
import talent from '../assets/initiatives/Talent.PNG'
import celeb from '../assets/initiatives/Celeb.PNG'
import bajjiShop from '../assets/initiatives/bajji-shop.png'
import safeHomeShop from '../assets/initiatives/safe-home-shop.png'

const stats = [
  { value: 10, suffix: '+', label: 'Students', sub: 'Education sponsorship' },
  { value: 100, suffix: '+', label: 'Families', sub: 'Reached through love and support' },
  { value: 1, suffix: '', label: 'Founder', sub: 'One woman-led initiative' },
]

const stories = [
  {
    images: [eduHelp],
    title: 'Keeping a Little Girl in School',
    text: "When her family could no longer afford the cost of schooling, this bright young girl was at risk of dropping out. Our financial aid now covers her school fees, uniforms, books and other essentials, so she can keep going to class with confidence. Today she studies with a smile on her face and big dreams ahead — proof that a little support can keep a child's education, and future, on track.",
    tag: 'Education Sponsorship',
  },
  {
    images: [bajjiShop],
    title: 'A Fresh Start Through a Bajji Shop',
    text: 'We helped a physically challenged woman, who had been abandoned by her family, set up her own bajji stall. Through her hard work, she now earns around ₹700 a day — about ₹20,000 a month — and stands on her own feet.',
    tag: 'Livelihood Support',
  },
  {
    images: [talent],
    title: 'Discovering Talent, Not Limits',
    text: "We chose not to see him through his challenges. Instead, we sat beside a young man with a physical disability and asked a different question: what are you passionate about? By helping him discover his talents and nurture his dreams, we are supporting him to grow into who he truly wants to be — because every person deserves to be seen for their potential, not their limitations.",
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

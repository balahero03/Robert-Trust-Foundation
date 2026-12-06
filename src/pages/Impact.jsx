import { Link } from 'react-router-dom'
import CountUp from '../components/CountUp.jsx'
import SmartImage from '../components/SmartImage.jsx'
import storyImage1 from '../assets/initiatives/education-story-1.png'
import storyImage2 from '../assets/initiatives/education-story-2.png'
import bajjiShop from '../assets/initiatives/bajji-shop.png'
import pettyShopTailoring from '../assets/initiatives/petty-shop-tailoring.png'
import safeHomeShop from '../assets/initiatives/safe-home-shop.png'

const stats = [
  { value: 10, suffix: '+', label: 'Students', sub: 'Education sponsorship' },
  { value: 100, suffix: '+', label: 'Families', sub: 'Reached through love and support' },
  { value: 1, suffix: '', label: 'Founder', sub: 'One woman-led initiative' },
]

const stories = [
  {
    images: [storyImage1, storyImage2],
    title: "A Village Boy's Dream of Becoming a Lawyer",
    text: "Education sits at the heart of everything we do. In one of the villages we support, a young boy lives with his family in a modest thatched-roof home. Despite facing discrimination along the way, he holds firmly to his dream of becoming a lawyer. Through our scholarship programme, we are proud to stand beside him on that journey — because every child deserves the chance to turn their dream into reality.",
    tag: 'Education Sponsorship',
  },
  {
    images: [bajjiShop],
    title: 'A Fresh Start Through a Bajji Shop',
    text: 'We helped a physically challenged woman, who had been abandoned by her family, set up her own bajji stall. Through her hard work, she now earns around ₹700 a day — about ₹20,000 a month — and stands on her own feet.',
    tag: 'Livelihood Support',
  },
  {
    images: [pettyShopTailoring],
    title: 'A Petty Shop and a Tailoring Machine for Independence',
    text: "We set up a petty shop for a physically challenged man, which has become his family's only source of income — he now earns up to ₹30,000 a month. We also provided a tailoring machine to another physically challenged individual, helping him build a livelihood of his own.",
    tag: 'Livelihood Support',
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
            {stories.map((s) => (
              <div key={s.title} className="card card-hover story-card">
                <div className="story-images">
                  {s.images.map((img, i) => (
                    <SmartImage key={i} src={img} alt={s.title} />
                  ))}
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="tag-row">
                  <span className="tag">{s.tag}</span>
                </div>
              </div>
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

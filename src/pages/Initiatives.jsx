import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage.jsx'
import storyImage1 from '../assets/initiatives/education-story-1.png'
import storyImage2 from '../assets/initiatives/education-story-2.png'
import bajjiShop from '../assets/initiatives/bajji-shop.png'
import pettyShopTailoring from '../assets/initiatives/petty-shop-tailoring.png'
import safeHomeShop from '../assets/initiatives/safe-home-shop.png'

const keyAreas = [
  {
    icon: '📚',
    accent: 'var(--butter-yellow)',
    title: 'Education – Building brighter futures',
    paragraphs: [
      'We believe that every child deserves the opportunity to dream, learn and build a future without financial circumstances becoming a barrier.',
      'Through our education sponsorship initiatives, we support students with their fees, educational needs and strive to provide consistent assistance throughout their academic journey.',
      'Currently, we sponsor the education of more than 10 students.',
    ],
  },
  {
    icon: '🤝',
    accent: 'var(--pastel-blue)',
    title: 'Family and individual support',
    paragraphs: [
      'Sometimes, a little financial assistance at the right time can make an enormous difference to a family.',
      'We extend financial and essential support to families going through difficult circumstances. Our aim is to understand individual needs and offer help while preserving their dignity.',
      'So far, we have reached more than 100 families through our initiatives.',
    ],
  },
  {
    icon: '🌸',
    accent: 'var(--golden-brown)',
    title: "Women and girls' welfare",
    paragraphs: [
      'We believe every woman and girl deserves access to basic necessities, opportunities and an environment where she feels respected.',
      "Our efforts include providing essential hygiene products, supporting girls' education and encouraging young women to pursue their aspirations.",
    ],
  },
  {
    icon: '🧵',
    accent: 'var(--pastel-blue)',
    title: 'Supporting small livelihoods',
    paragraphs: [
      'We believe in supporting people who work hard every day to make a living.',
      'From encouraging local vendors to extending support to small businesses, we want to help people continue their livelihoods and recognise the dignity of every profession.',
    ],
  },
  {
    icon: '💛',
    accent: 'var(--butter-yellow)',
    title: 'Care, companionship and human connection',
    paragraphs: [
      'We believe that not everything has to be given in the form of money or material assistance.',
      'Sometimes, what people need most is time, a conversation, a hug or someone who genuinely listens.',
      'Through visits to elderly homes and interactions with individuals from different walks of life, we hope to create meaningful connections and make people feel remembered.',
    ],
  },
  {
    icon: '🏅',
    accent: 'var(--golden-brown)',
    title: 'Sports and young talent',
    paragraphs: [
      'We believe that every dream deserves a chance.',
      'We extend support to young athletes who need assistance with sports essentials and equipment, encouraging them to continue pursuing their passion despite financial challenges.',
    ],
  },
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

function Initiatives() {
  return (
    <>
      <section className="page-hero initiatives-hero">
        <div className="container">
          <p className="section-label">Our initiatives</p>
          <h1>Small actions. Meaningful differences.</h1>
          <p>
            Our initiatives are rooted in understanding what people genuinely need rather than simply
            deciding what we want to give.
          </p>
          <p>We believe in offering support that is thoughtful, respectful and meaningful.</p>
          <span className="page-hero-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Our key areas of work</h2>
          </div>
          <div className="areas-grid">
            {keyAreas.map((area) => (
              <article
                key={area.title}
                className="card card-hover pillar-card area-card"
                style={{ '--accent': area.accent }}
              >
                <div className="card-icon" aria-hidden="true">{area.icon}</div>
                <h3>{area.title}</h3>
                {area.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <p className="section-label">On the Ground</p>
            <h2 className="section-title">Real Stories, Real Impact</h2>
          </div>

          <div className="story-grid">
            {stories.map((s) => (
              <div key={s.title} className="card card-white card-hover story-card">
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
              <h2>Help us write the next story</h2>
              <p>Every contribution brings another family closer to a safe, dignified, and hopeful future.</p>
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

export default Initiatives

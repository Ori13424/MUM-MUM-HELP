import Link from "next/link";
import { Baby, ChevronRight, EyeOff, Globe, Heart, MessageCircle, PiggyBank, Salad, ShieldCheck, HeartHandshake, Hospital, Smartphone, Stethoscope, Users } from "lucide-react";
import { Brand, BRAND } from "@/components/Brand";
import { nusratLog } from "@/lib/data";

const week = nusratLog.slice(-5);

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="shot shot--phone">
      <img src={src} alt={alt} width={780} height={1688} loading="lazy" />
    </figure>
  );
}

function Wide({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="shot shot--wide">
      <img src={src} alt={alt} width={2880} height={1800} loading="lazy" />
    </figure>
  );
}

type Item = { href: string; label: string };

const motherScreens: Item[] = [
  { href: "/mother/onboarding", label: "Set up wizard" },
  { href: "/mother", label: "Home and baby growth" },
  { href: "/mother/kicks", label: "Kick counter" },
  { href: "/mother/care/medicine", label: "Water and medicine" },
  { href: "/mother/health", label: "Health log" },
  { href: "/mother/care/anc", label: "Antenatal visits" },
  { href: "/mother/care/doctors", label: "Find a doctor and book" },
  { href: "/mother/care/checkup", label: "Check up details" },
  { href: "/mother/care/reports", label: "Reports and prescriptions" },
  { href: "/mother/messages", label: "Messages with the doctor" },
  { href: "/mother/chat", label: "Assistant" },
  { href: "/mother/plan", label: "Birth plan" },
  { href: "/mother/learn", label: "Learn, week by week" },
  { href: "/mother/community", label: "Anonymous mothers circle" },
  { href: "/mother/family", label: "Family and sharing" },
  { href: "/mother/sos", label: "SOS" },
  { href: "/mother/profile", label: "Profile and settings" },
];

const familyScreens: Item[] = [
  { href: "/family", label: "Her day, live" },
  { href: "/family/activity", label: "Her week" },
  { href: "/family", label: "Notes and reminders to her" },
  { href: "/family/chat", label: "Chat with her" },
  { href: "/family/care", label: "Visits and medicine" },
  { href: "/family/location", label: "Where she is" },
  { href: "/family/alerts", label: "Alerts and SOS" },
  { href: "/family/plan", label: "Shared birth plan" },
  { href: "/family/learn", label: "How to help this week" },
  { href: "/family/more", label: "Family circle and settings" },
];

const doctorScreens: Item[] = [
  { href: "/doctor", label: "Today and the queue" },
  { href: "/doctor/alerts", label: "Alerts" },
  { href: "/doctor/appointments", label: "Appointments" },
  { href: "/doctor/patients", label: "All mothers" },
  { href: "/doctor/patients/nusrat", label: "Daily record and charts" },
  { href: "/doctor/patients/nusrat", label: "Clinical notes and risk" },
  { href: "/doctor/messages", label: "Messages" },
  { href: "/doctor/reports", label: "Reports and prescriptions" },
  { href: "/doctor/map", label: "Emergency map" },
  { href: "/doctor/analytics", label: "Caseload" },
  { href: "/doctor/settings", label: "Settings and alert rules" },
];

function FeatureList({ items }: { items: Item[] }) {
  return (
    <ul>
      {items.map((i) => (
        <li key={i.label}>
          <Link href={i.href}>
            {i.label}
            <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Landing() {
  return (
    <div className="lp">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="lp-nav">
        <div className="container">
          <div className="lp-nav__in">
            <Link href="/" className="brand" aria-label={`${BRAND}, start page`}>
              <Brand mark={36} />
            </Link>
            <nav className="lp-nav__links" aria-label="On this page">
              <a href="#portals">Portals</a>
              <a href="#features">Features</a>
              <a href="#how">How it works</a>
              <a href="#sos">SOS</a>
              <a href="#circle">Community</a>
              <a href="#next">What comes next</a>
            </nav>
            <a href="#portals" className="btn btn--sm">
              <span>
                Open<span className="lp-nav__more"> the prototype</span>
              </span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="container hero__in">
            <div className="hero__text">
              <h1>Mum, her family and her doctor, together.</h1>
              <p className="lead">She logs her day in a minute. The people who care for her see it as it happens.</p>
              <div className="hero__actions">
                <Link href="/mother" className="btn">
                  <Baby size={18} aria-hidden="true" /> Mother app
                </Link>
                <Link href="/family" className="btn btn--quiet">
                  <Users size={18} aria-hidden="true" /> Family app
                </Link>
                <Link href="/doctor" className="btn btn--quiet">
                  <Stethoscope size={18} aria-hidden="true" /> Doctor dashboard
                </Link>
              </div>
              <p className="hero__note">A clickable prototype with sample data. No sign in, no backend.</p>
            </div>

            <div className="hero__live">
              <figure className="live">
                <div className="device">
                  <div className="live__screen">
                    <iframe src="/mother/" title="The mother app, running live. Tap Kick to count a movement." loading="lazy" />
                  </div>
                </div>
                <figcaption>
                  Nusrat&rsquo;s phone. Tap Kick.
                  <Link href="/mother" className="btn btn--quiet btn--sm">
                    Open the mother app
                  </Link>
                </figcaption>
              </figure>
              <figure className="live">
                <div className="device">
                  <div className="live__screen">
                    <iframe src="/family/" title="The family app, running live. It updates when the mother app changes." loading="lazy" />
                  </div>
                </div>
                <figcaption>
                  Her husband&rsquo;s phone, in Dubai.
                  <Link href="/family" className="btn btn--quiet btn--sm">
                    Open the family app
                  </Link>
                </figcaption>
              </figure>
            </div>

            <figure className="hero__still shot shot--phone">
              <img src="/screens/mother-home.png" alt="The mother app home screen: week 28, kicks and water for today" width={780} height={1688} fetchPriority="high" />
            </figure>
          </div>
        </section>

        <section className="band sec" aria-labelledby="why-h">
          <div className="container">
            <div className="sec__head">
              <h2 id="why-h">Nine months, four clinic visits.</h2>
              <p className="lead">Everything between those visits happens at home, where nobody is watching. {BRAND} keeps those days in view.</p>
            </div>
            <ul className="why">
              <li>
                <i>
                  <Smartphone size={22} aria-hidden="true" />
                </i>
                <h3>Between visits</h3>
                <p>She counts kicks, ticks her medicine and says how she feels. A minute a day builds a record.</p>
              </li>
              <li>
                <i>
                  <Globe size={22} aria-hidden="true" />
                </i>
                <h3>Far from home</h3>
                <p>A husband working abroad or a mother in the village sees the same day, and gets the alert if she needs help.</p>
              </li>
              <li>
                <i>
                  <Hospital size={22} aria-hidden="true" />
                </i>
                <h3>In the clinic</h3>
                <p>Her doctor opens every day since the last visit, ordered by who needs attention first.</p>
              </li>
            </ul>
          </div>
        </section>

        <section className="sec" id="portals" aria-labelledby="portals-h">
          <div className="container">
            <div className="sec__head">
              <h2 id="portals-h">Three portals, one record</h2>
              <p className="lead">Each opens straight into the prototype. What you do in one shows up in the other two.</p>
            </div>
            <div className="portals">
              <article className="portal">
                <div className="portal__pic">
                  <Phone src="/screens/mother-home.png" alt="Mother app home screen with the baby's week, kick count and water" />
                </div>
                <div className="portal__text">
                  <span className="chip portal__kind">Phone app</span>
                  <h3>Mother app</h3>
                  <p>Her pregnancy week by week, daily trackers, visits, medicine, an assistant and one SOS button.</p>
                  <ul className="portal__links" aria-label="Mother app screens">
                    <li>
                      <Link href="/mother/onboarding">Set up</Link>
                    </li>
                    <li>
                      <Link href="/mother/kicks">Kick counter</Link>
                    </li>
                    <li>
                      <Link href="/mother/care">Care centre</Link>
                    </li>
                    <li>
                      <Link href="/mother/sos">SOS</Link>
                    </li>
                  </ul>
                </div>
                <Link href="/mother" className="btn">
                  Open the mother app
                </Link>
              </article>

              <article className="portal portal--family">
                <div className="portal__pic">
                  <Phone src="/screens/family-home.png" alt="Family app showing Nusrat's week, kicks and water today" />
                </div>
                <div className="portal__text">
                  <span className="chip portal__kind">Phone app</span>
                  <h3>Family app</h3>
                  <p>For a husband or parent who is away: her day, notes and reminders to her, her location and the shared birth plan.</p>
                  <ul className="portal__links" aria-label="Family app screens">
                    <li>
                      <Link href="/family/chat">Chat</Link>
                    </li>
                    <li>
                      <Link href="/family/location">Where she is</Link>
                    </li>
                    <li>
                      <Link href="/family/plan">Birth plan</Link>
                    </li>
                    <li>
                      <Link href="/family/alerts">Alerts</Link>
                    </li>
                  </ul>
                </div>
                <Link href="/family" className="btn">
                  Open the family app
                </Link>
              </article>

              <article className="portal portal--doctor">
                <div className="portal__pic">
                  <Wide src="/screens/doctor-today.png" alt="Doctor dashboard: the queue of mothers who need attention and today's visits" />
                </div>
                <div className="portal__text">
                  <span className="chip portal__kind">Website</span>
                  <h3>Doctor dashboard</h3>
                  <p>Who needs her first, each mother&rsquo;s daily record, messages, prescriptions, alerts and the emergency map.</p>
                  <ul className="portal__links" aria-label="Doctor dashboard pages">
                    <li>
                      <Link href="/doctor/alerts">Alerts</Link>
                    </li>
                    <li>
                      <Link href="/doctor/patients/nusrat">A record</Link>
                    </li>
                    <li>
                      <Link href="/doctor/reports">Prescriptions</Link>
                    </li>
                    <li>
                      <Link href="/doctor/map">Map</Link>
                    </li>
                  </ul>
                </div>
                <Link href="/doctor" className="btn btn--lagoon">
                  Open the doctor dashboard
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="sec" id="features" aria-labelledby="features-h">
          <div className="container">
            <div className="sec__head">
              <h2 id="features-h">Everything in each app</h2>
              <p className="lead">The full feature list of the product. Every line opens that screen.</p>
            </div>
            <div className="feats">
              <section className="feat" aria-labelledby="ft-m">
                <div className="feat__head">
                  <i>
                    <Baby size={22} aria-hidden="true" />
                  </i>
                  <div>
                    <h3 id="ft-m">Mother app</h3>
                    <span>{motherScreens.length} features</span>
                  </div>
                </div>
                <FeatureList items={motherScreens} />
              </section>
              <section className="feat" aria-labelledby="ft-f">
                <div className="feat__head">
                  <i style={{ ["--t" as string]: "var(--tint-peach)" }}>
                    <HeartHandshake size={22} aria-hidden="true" />
                  </i>
                  <div>
                    <h3 id="ft-f">Family app</h3>
                    <span>{familyScreens.length} features</span>
                  </div>
                </div>
                <FeatureList items={familyScreens} />
              </section>
              <section className="feat" aria-labelledby="ft-d">
                <div className="feat__head">
                  <i style={{ ["--t" as string]: "var(--tint-lagoon)" }}>
                    <Stethoscope size={22} aria-hidden="true" />
                  </i>
                  <div>
                    <h3 id="ft-d">Doctor dashboard</h3>
                    <span>{doctorScreens.length} features</span>
                  </div>
                </div>
                <FeatureList items={doctorScreens} />
              </section>
            </div>
          </div>
        </section>

        <section className="sec" id="how" aria-labelledby="how-h">
          <div className="container">
            <div className="sec__head">
              <h2 id="how-h">How it works</h2>
              <p className="lead">One record, written by the mother, read by the two groups of people who can act on it.</p>
            </div>
            <ol className="steps">
              <li>
                <h3>She logs her day</h3>
                <p>Kicks, water, medicine, mood and symptoms. Large buttons, a few taps, no typing needed.</p>
              </li>
              <li>
                <h3>Family and doctor see it</h3>
                <p>The family app shows what she chooses to share. The doctor&rsquo;s dashboard turns it into a queue and charts.</p>
              </li>
              <li>
                <h3>They act through the app</h3>
                <p>A note from her husband, a message or a prescription from her doctor, all landing on her phone.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="sec" id="sos" aria-labelledby="sos-h">
          <div className="container">
            <div className="sec__head">
              <h2 id="sos-h">When she presses SOS</h2>
              <p className="lead">One press on her phone reaches two other screens within seconds.</p>
            </div>
            <ol className="seq">
              <li>
                <div className="seq__text">
                  <h3>She presses once</h3>
                  <p>A five second countdown she can cancel, then her location goes out.</p>
                </div>
                <div className="seq__pics">
                  <Phone src="/screens/mother-sos.png" alt="Mother app after SOS: who has been told and her shared location" />
                </div>
              </li>
              <li>
                <div className="seq__text">
                  <h3>Her family&rsquo;s phones show it</h3>
                  <p>Her husband sees where she is, who to call, and tells her he has seen it.</p>
                </div>
                <div className="seq__pics">
                  <Phone src="/screens/family-sos.png" alt="Family app showing the SOS alert with her address and call buttons" />
                </div>
              </li>
              <li>
                <div className="seq__text">
                  <h3>Her doctor finds her on the map</h3>
                  <p>With her record one click away: week 28, B+, mild anaemia.</p>
                </div>
                <div className="seq__pics">
                  <Wide src="/screens/doctor-map-sos.png" alt="Doctor dashboard emergency map with the SOS marker on Nusrat's home" />
                </div>
              </li>
            </ol>
            <div className="seq__try">
              <Link href="/mother/sos" className="btn btn--danger">
                Press SOS in the mother app
              </Link>
              <a href="/family/?demo=sos" className="textlink">
                See the family app during an SOS
              </a>
              <a href="/doctor/map/?demo=sos" className="textlink">
                See the doctor&rsquo;s map during an SOS
              </a>
            </div>
          </div>
        </section>

        <section className="sec" id="record" aria-labelledby="record-h">
          <div className="container week">
            <div className="week__head">
              <h2 id="record-h">Five days her doctor can read</h2>
              <p className="lead">Friday&rsquo;s dip is why Dr. Farhana wrote to her on Saturday morning.</p>
              <Link href="/doctor/patients/nusrat" className="btn btn--lagoon">
                Open her full record
              </Link>
            </div>
            <div className="rec-wrap">
              <table className="rec">
                <caption>Sample data for the prototype&rsquo;s mother, Nusrat Jahan, week 28.</caption>
                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Kicks</th>
                    <th scope="col">Water</th>
                    <th scope="col">Medicine</th>
                    <th scope="col" className="wide">
                      Blood pressure
                    </th>
                    <th scope="col" className="wide">
                      Her note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {week.map((d) => (
                    <tr key={d.day}>
                      <th scope="row">{d.day}</th>
                      <td className={`mono${d.kicks < 10 ? " flag" : ""}`}>{d.kicks}</td>
                      <td className="mono">{d.water} glasses</td>
                      <td className={`mono${d.medsTaken < d.medsDue ? " flag" : ""}`}>
                        {d.medsTaken} of {d.medsDue}
                      </td>
                      <td className="mono wide">{d.bp}</td>
                      <td className="wide">{d.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="sec" id="circle" aria-labelledby="circle-h">
          <div className="container">
            <div className="circle">
              <div className="circle__text">
                <span className="chip chip--plum">In the mother app</span>
                <h2 id="circle-h">A circle where no one knows her name</h2>
                <p className="lead">Mothers ask what they are too shy to ask at home, and answer each other from experience.</p>
                <ul>
                  <li>
                    <EyeOff size={18} aria-hidden="true" /> No name, photo or number is ever shown
                  </li>
                  <li>
                    <ShieldCheck size={18} aria-hidden="true" /> Posts are checked before others see them
                  </li>
                  <li>
                    <Heart size={18} aria-hidden="true" /> &ldquo;Me too&rdquo; tells her she is not the only one
                  </li>
                </ul>
                <Link href="/mother/community" className="btn">
                  Open the mothers&rsquo; circle
                </Link>
              </div>
              <div className="circle__posts" aria-label="Sample posts">
                <article className="lp-post">
                  <div className="lp-post__who">
                    <i aria-hidden="true">
                      <EyeOff size={16} />
                    </i>
                    A mum, week 31
                  </div>
                  <p>My husband works abroad and the nights feel very long. I get scared when the baby is quiet. Does anyone else feel this?</p>
                  <div className="lp-post__meta">
                    <span>
                      <Heart size={16} aria-hidden="true" /> 14 said me too
                    </span>
                    <span>
                      <MessageCircle size={16} aria-hidden="true" /> 2 replies
                    </span>
                  </div>
                </article>
                <article className="lp-post">
                  <div className="lp-post__who">
                    <i aria-hidden="true">
                      <EyeOff size={16} />
                    </i>
                    A mum, week 36
                  </div>
                  <p>Every night for me too. Counting kicks after dinner helped me sleep. You are not alone.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="next" aria-labelledby="next-h">
          <div className="container">
            <div className="sec__head">
              <h2 id="next-h">What comes next</h2>
              <p className="lead">This prototype is the design. The build follows if the team goes through.</p>
            </div>
            <ol className="road">
              <li>
                <span className="chip">Now</span>
                <h3>A clickable prototype</h3>
                <p>Every screen of all three portals, running in the browser on sample data. No server, no accounts.</p>
              </li>
              <li>
                <span className="chip">Next</span>
                <h3>Two phone apps and a website</h3>
                <p>The mother and family apps built for phones, the doctor&rsquo;s dashboard as a website, and a backend that keeps them in step.</p>
              </li>
              <li>
                <span className="chip">Then</span>
                <h3>In her language</h3>
                <p>Bangla text and voice across the mother and family apps, so reading is never a barrier to using it.</p>
              </li>
            </ol>
            <div className="soon__intro" id="soon">
              <h3>Coming soon: food and money</h3>
              <p>Two things mothers told us they worry about most. Both are planned, neither is in the prototype yet.</p>
            </div>
            <div className="soon">
              <article className="soon__card" aria-labelledby="pusti-h">
                <div className="soon__head">
                  <div className="soon__top">
                    <i aria-hidden="true">
                      <Salad size={26} />
                    </i>
                    <span className="chip chip--watch">Coming soon</span>
                  </div>
                  <h3 className="soon__name" id="pusti-h">
                    PustiKotha <span lang="bn">পুষ্টির কথা</span>
                  </h3>
                  <p>A nutrition guide that asks before it advises: how she feels today, what her doctor has found, and what the family can spend. Then it suggests meals she can really cook.</p>
                </div>
                <div className="soon__demo">
                  <h4>It asks three things</h4>
                  <dl className="soon__asks">
                    <div>
                      <dt>Today</dt>
                      <dd>Tired, little appetite</dd>
                    </div>
                    <div>
                      <dt>Health</dt>
                      <dd>Mild anaemia, week 28</dd>
                    </div>
                    <div>
                      <dt>Budget</dt>
                      <dd>About ৳150 a day</dd>
                    </div>
                  </dl>
                  <h4>Then it plans her day</h4>
                  <ul className="soon__meals">
                    <li>
                      <b>Morning</b> Ruti, a boiled egg, a guava
                    </li>
                    <li>
                      <b>Midday</b> Rice, lentils, red spinach, small fish
                    </li>
                    <li>
                      <b>Evening</b> Chickpeas with lemon, a banana
                    </li>
                  </ul>
                </div>
                <p className="soon__fine">A sample of the idea. Meal advice will be reviewed by a nutritionist before launch.</p>
              </article>

              <article className="soon__card soon__card--bank" aria-labelledby="bank-h">
                <div className="soon__head">
                  <div className="soon__top">
                    <i aria-hidden="true">
                      <PiggyBank size={26} />
                    </i>
                    <span className="chip chip--watch">Coming soon</span>
                  </div>
                  <h3 className="soon__name" id="bank-h">
                    MayerBank <span lang="bn">মায়ের ব্যাংক</span>
                  </h3>
                  <p>A savings pot for the birth. She puts a little aside through bKash or Nagad for hospital fees, childcare or an emergency, and sees how close she is.</p>
                </div>
                <div className="soon__demo">
                  <div className="soon__goal">
                    <div>
                      <span>Delivery fund</span>
                      <span>Goal ৳30,000</span>
                    </div>
                    <b>৳12,500</b>
                    <div className="soon__bar" role="img" aria-label="12,500 of 30,000 taka saved in this sample">
                      <i style={{ ["--v" as string]: 12500 / 30000 }} />
                    </div>
                  </div>
                  <div className="soon__pay">
                    <span className="chip">bKash</span>
                    <span className="chip">Nagad</span>
                    <span className="chip">Hospital fees</span>
                    <span className="chip">Childcare</span>
                    <span className="chip">Emergencies</span>
                  </div>
                  <h4>What a birth costs, as a guide</h4>
                  <div className="cost-wrap">
                    <table className="cost">
                      <thead>
                        <tr>
                          <th scope="col">Where</th>
                          <th scope="col">Natural birth</th>
                          <th scope="col">C-section</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">Government hospital</th>
                          <td>৳1,000 to 5,000</td>
                          <td>৳5,000 to 15,000</td>
                        </tr>
                        <tr>
                          <th scope="row">NGO or charity clinic</th>
                          <td>৳5,000 to 15,000</td>
                          <td>৳20,000 to 40,000</td>
                        </tr>
                        <tr>
                          <th scope="row">Private hospital</th>
                          <td>৳15,000 to 40,000</td>
                          <td>৳50,000 to 120,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="soon__fine">Sample savings figures and rough cost estimates for this prototype. Real fees will come from partner hospitals before launch.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="band close" aria-labelledby="close-h">
          <div className="container close__in">
            <h2 id="close-h">Open it and press things</h2>
            <p className="lead">Count a kick, send a prescription, press SOS. Then look at the other two portals.</p>
            <div className="close__links">
              <Link href="/mother" className="btn">
                Mother app
              </Link>
              <Link href="/family" className="btn btn--quiet">
                Family app
              </Link>
              <Link href="/doctor" className="btn btn--quiet">
                Doctor dashboard
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="container foot__in">
          <div className="foot__about">
            <span className="brand">
              <Brand mark={40} />
            </span>
            <p>A hackathon prototype by Team Power Rangers. Every person, reading and date in it is sample data.</p>
            <p>Built toward UN Sustainable Development Goal 3.1: fewer mothers dying in pregnancy and childbirth.</p>
          </div>
          <nav className="foot__col" aria-label="Mother app screens">
            <strong>Mother app</strong>
            <Link href="/mother">Home</Link>
            <Link href="/mother/kicks">Kick counter</Link>
            <Link href="/mother/care">Care centre</Link>
            <Link href="/mother/chat">Assistant</Link>
            <Link href="/mother/sos">SOS</Link>
          </nav>
          <nav className="foot__col" aria-label="Family app screens">
            <strong>Family app</strong>
            <Link href="/family">Today</Link>
            <Link href="/family/chat">Chat</Link>
            <Link href="/family/location">Where she is</Link>
            <Link href="/family/plan">Birth plan</Link>
            <Link href="/family/alerts">Alerts</Link>
          </nav>
          <nav className="foot__col" aria-label="Doctor dashboard pages">
            <strong>Doctor dashboard</strong>
            <Link href="/doctor">Today</Link>
            <Link href="/doctor/alerts">Alerts</Link>
            <Link href="/doctor/patients">Mothers</Link>
            <Link href="/doctor/reports">Reports</Link>
            <Link href="/doctor/map">Emergency map</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

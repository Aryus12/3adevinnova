import Link from 'next/link';
import { Eyebrow, CTA, Card } from '@/components/Blocks';
import { getPublished } from '@/lib/content';

export const dynamic = 'force-dynamic';

const solutions = [
  { n: '01', title: 'Vous perdez du temps avec des processus manuels', result: 'Nous concevons des logiciels métier qui centralisent vos opérations, réduisent les tâches répétitives et donnent une meilleure visibilité à vos équipes.', service: 'Logiciels métier & automatisation' },
  { n: '02', title: 'Votre présence digitale ne génère pas assez d’opportunités', result: 'Nous créons des plateformes et expériences web pensées pour rassurer vos visiteurs, valoriser votre offre et les conduire vers une action concrète.', service: 'Sites web & plateformes digitales' },
  { n: '03', title: 'Votre activité grandit, mais vos outils ne suivent plus', result: 'Nous développons des solutions évolutives, connectées à vos usages et capables d’accompagner votre croissance sans complexifier votre quotidien.', service: 'Applications & intégration' },
  { n: '04', title: 'Vous avez des données, mais elles vous aident peu à décider', result: 'Nous explorons les possibilités de la data et de l’intelligence artificielle pour transformer l’information en outils d’aide à la décision.', service: 'IA, data & conseil' },
];

export default async function Home() {
  let projects: any[] = [], news: any[] = [], testimonials: any[] = [];
  try { [projects, news, testimonials] = await Promise.all([getPublished('projects'), getPublished('news'), getPublished('testimonials')]); } catch {}
  return <main className="home-conversion">
    <section className="hero hero-conversion">
      <div className="hero-gridline" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Eyebrow>PARTENAIRE TECHNOLOGIQUE · BÉNIN & INTERNATIONAL</Eyebrow>
          <h1>Votre entreprise a des défis. <em>Nous créons les solutions.</em></h1>
          <p className="hero-lead">Outils dépassés, processus trop lents, opportunités manquées ? 3ADev Innovation conçoit des logiciels, plateformes et expériences digitales qui répondent à vos enjeux métiers — avec un objectif : faire avancer votre activité.</p>
          <div className="actions hero-actions">
            <Link className="button" href="/contact">Parler de mon besoin <b>↗</b></Link>
            <Link className="hero-secondary" href="/realisations">Voir ce que nous réalisons <span>→</span></Link>
          </div>
          <div className="hero-assurance"><span className="assurance-mark">✓</span><span>Une approche centrée sur vos objectifs, pas sur la technologie pour la technologie.</span></div>
        </div>
        <div className="hero-panel" aria-label="Notre approche de résolution des défis métiers">
          <div className="panel-top"><span>3ADEV / APPROCHE</span><span>01 — 04</span></div>
          <div className="panel-content"><span className="panel-kicker">DU PROBLÈME AU RÉSULTAT</span><div className="panel-flow"><div className="flow-step"><i>01</i><div><b>Comprendre</b><small>Vos enjeux et vos utilisateurs</small></div></div><div className="flow-line"/><div className="flow-step"><i>02</i><div><b>Concevoir</b><small>La bonne réponse à votre besoin</small></div></div><div className="flow-line"/><div className="flow-step"><i>03</i><div><b>Développer</b><small>Une solution fiable et évolutive</small></div></div><div className="flow-line"/><div className="flow-step active"><i>04</i><div><b>Faire avancer</b><small>Mesurer l’impact dans votre activité</small></div></div></div></div>
          <div className="panel-bottom"><span>TECHNOLOGY WITH PURPOSE</span><span className="panel-dot"/> <span>BENIN · WORLDWIDE</span></div>
        </div>
      </div>
      <div className="wrap hero-bottom"><span>TECHNOLOGY. INNOVATION. IMPACT.</span><span>FAISONS DU NUMÉRIQUE UN LEVIER DE CROISSANCE <b>↓</b></span></div>
    </section>

    <section className="trust-strip"><div className="wrap trust-inner"><span>NOUS INTERVENONS SUR TOUT LE CYCLE</span><b>STRATÉGIE</b><i>—</i><b>CONCEPTION</b><i>—</i><b>DÉVELOPPEMENT</b><i>—</i><b>ÉVOLUTION</b></div></section>

    <section className="section wrap problem-section"><div className="problem-heading"><Eyebrow>NOUS PARTONS DE VOS ENJEUX</Eyebrow><h2>La vraie question n’est pas<br/>« quelle technologie ? »<br/><em>Mais « quel problème résoudre ? »</em></h2><p>Chaque organisation a ses contraintes. Notre travail consiste à comprendre ce qui freine la vôtre, puis à construire une réponse utile, simple à utiliser et adaptée à vos ambitions.</p></div><div className="problem-list">{solutions.map(s=><article className="problem-row" key={s.n}><span className="problem-number">{s.n}</span><div><h3>{s.title}</h3><p>{s.result}</p><small>{s.service}</small></div><span className="problem-arrow">↗</span></article>)}</div></section>

    <section className="approach-section"><div className="wrap approach-inner"><div><Eyebrow>NOTRE ENGAGEMENT</Eyebrow><h2>Pas de solution toute faite.<br/><em>Une réponse construite avec vous.</em></h2><p>Nous ne cherchons pas à vous vendre une technologie dont vous n’avez pas besoin. Nous commençons par écouter, clarifier les priorités et définir ce qui apportera réellement de la valeur à votre organisation.</p><Link className="button button-white" href="/about">Comprendre notre approche <b>↗</b></Link></div><div className="approach-points"><div><b>01</b><span><strong>Écoute & diagnostic</strong><small>Nous clarifions le besoin, les utilisateurs et les contraintes.</small></span></div><div><b>02</b><span><strong>Solution & feuille de route</strong><small>Vous savez ce qui sera construit, pourquoi et dans quel ordre.</small></span></div><div><b>03</b><span><strong>Réalisation & suivi</strong><small>Nous développons, testons et faisons évoluer la solution avec vous.</small></span></div></div></div></section>

    <section className="section wrap expertise-conversion"><div className="sectionhead"><div><Eyebrow>CE QUE NOUS POUVONS RÉSOUDRE</Eyebrow><h2>Des compétences au service<br/>de <em>vos résultats.</em></h2></div><Link className="underlink" href="/expertises">Explorer nos expertises ↗</Link></div><div className="service-cards"><article><span>01 / DIGITAL</span><h3>Sites web & plateformes</h3><p>Présentez votre activité avec clarté, gagnez en crédibilité et transformez vos visiteurs en contacts qualifiés.</p><Link href="/expertises">En savoir plus ↗</Link></article><article><span>02 / BUSINESS</span><h3>Logiciels & applications métier</h3><p>Centralisez vos données, fluidifiez le travail de vos équipes et maîtrisez mieux vos opérations.</p><Link href="/expertises">En savoir plus ↗</Link></article><article><span>03 / INTELLIGENCE</span><h3>IA, data & automatisation</h3><p>Réduisez les tâches répétitives et exploitez mieux vos informations pour prendre des décisions éclairées.</p><Link href="/expertises">En savoir plus ↗</Link></article></div></section>

    <section className="section ecosystem-section"><div className="wrap"><div className="sectionhead"><div><Eyebrow>NOTRE ÉCOSYSTÈME</Eyebrow><h2>Nous ne faisons pas que conseiller.<br/><em>Nous construisons aussi.</em></h2></div><Link className="underlink" href="/ecosystem">Découvrir nos initiatives ↗</Link></div><p className="ecosystem-intro">Nos produits et initiatives prennent forme autour de besoins concrets : connecter le commerce, révéler les talents et faciliter la présence digitale des professionnels.</p><div className="ecosystemgrid"><div className="eco-main"><span className="eco-tag">01 / COMMERCE DIGITAL</span><div className="eco-symbol">N<span>↗</span></div><h3>NEXORA</h3><p>Un écosystème de commerce connecté pour rapprocher fournisseurs, vendeurs et clients.</p><span className="status">EN CONSTRUCTION</span></div><div className="eco-side"><span className="eco-tag">02 / TALENTS & OPPORTUNITÉS</span><div className="eco-symbol small">A<span>↗</span></div><h3>AfriTalent</h3><p>Une plateforme pour connecter les compétences aux projets et simplifier la collaboration.</p><span className="status">EN DÉVELOPPEMENT</span></div><div className="eco-side eco-light"><span className="eco-tag">03 / IMMOBILIER</span><div className="eco-symbol small">IA<span>↗</span></div><h3>Immo Atelier</h3><p>Une solution pour renforcer la visibilité digitale des professionnels de l’immobilier.</p><span className="status">INITIATIVE 3ADEV</span></div></div></div></section>

    <section className="section work-section"><div className="wrap"><div className="sectionhead"><div><Eyebrow>DES PROJETS, DES RÉPONSES CONCRÈTES</Eyebrow><h2>Ce que nous construisons<br/><em>prend forme ici.</em></h2></div><Link className="underlink" href="/realisations">Toutes les réalisations ↗</Link></div><div className="cardgrid">{projects.slice(0,3).map(x=><Card key={x.id} item={x} kind="Réalisation"/>)}{projects.length===0&&<div className="work-empty"><b>Votre projet pourrait être le prochain.</b><p>Découvrez notre approche et échangeons sur le résultat que vous souhaitez obtenir.</p><Link href="/contact">Présenter mon projet ↗</Link></div>}</div></div></section>

    {testimonials.length>0&&<section className="section wrap testimonial-section"><div className="sectionhead"><div><Eyebrow>PAROLES DE CLIENTS</Eyebrow><h2>La confiance se construit<br/><em>dans les résultats.</em></h2></div></div><div className="testimonialgrid">{testimonials.slice(0,2).map(t=><blockquote key={t.id}>“{t.quote}”<footer><b>{t.name}</b><span>{t.role} {t.company&&`· ${t.company}`}</span></footer></blockquote>)}</div></section>}

    <section className="section wrap journal-section"><div className="sectionhead"><div><Eyebrow>LE JOURNAL 3ADEV</Eyebrow><h2>Nos idées et actualités<br/><em>en mouvement.</em></h2></div><Link className="underlink" href="/actualites">Toutes les actualités ↗</Link></div><div className="cardgrid">{news.slice(0,3).map(x=><Card key={x.id} item={x} kind="Actualité"/>)}{news.length===0&&<div className="work-empty"><b>Les prochaines actualités arrivent bientôt.</b><p>Suivez les évolutions de nos projets, nos réflexions et nos initiatives.</p></div>}</div></section>

    <section className="final-conversion"><div className="wrap final-inner"><div><Eyebrow>VOTRE PROCHAIN PAS COMMENCE ICI</Eyebrow><h2>Parlons du problème<br/>que vous voulez <em>résoudre.</em></h2><p>Expliquez-nous votre besoin. Nous prendrons le temps de comprendre votre contexte et d’identifier une piste de solution pertinente.</p></div><div className="final-actions"><Link className="button" href="/contact">Échanger avec notre équipe <b>↗</b></Link><span>Sans engagement · Une première discussion pour clarifier votre besoin.</span></div></div></section>
  </main>;
}

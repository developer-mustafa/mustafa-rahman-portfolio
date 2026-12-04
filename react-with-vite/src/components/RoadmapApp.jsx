import { useEffect, useState } from 'react'
import { stages } from '../data/roadmap'
import './roadmap.css'

const filters = ['সবগুলো', 'ভিত্তি', 'মূল দক্ষতা', 'ভবিষ্যৎ']

function Icon({ children, slot }) {
  return <md-icon slot={slot} aria-hidden="true">{children}</md-icon>
}

function StageCard({ stage, active, onSelect }) {
  return (
    <md-outlined-card class="stage-card">
      <div className="stage-top"><span className="stage-number">{stage.number}</span><span className="stage-icon"><Icon>{stage.icon}</Icon></span></div>
      <div className="stage-copy"><span className="eyebrow">{stage.subtitle}</span><h3 className="md-typescale-title-large">{stage.title}</h3><p className="md-typescale-body-medium">{stage.description}</p></div>
      <div className="topic-list">{stage.topics.slice(0, 3).map(topic => <span key={topic}>{topic}</span>)}</div>
      <md-text-button onclick={() => onSelect(stage.id)} trailing-icon>{active ? 'দেখছেন' : 'বিস্তারিত দেখুন'}<Icon slot="icon">arrow_forward</Icon></md-text-button>
    </md-outlined-card>
  )
}

function StageDetail({ stage }) {
  return (
    <section className="detail-panel" id="stage-detail" aria-live="polite">
      <div className="detail-heading"><div><span className="eyebrow">আপনার নির্বাচিত ধাপ · {stage.number}</span><h2 className="md-typescale-headline-small">{stage.title}</h2></div><span className="detail-icon"><Icon>{stage.icon}</Icon></span></div>
      <p className="md-typescale-body-large detail-description">{stage.detail}</p>
      <div className="detail-columns"><div><h3 className="md-typescale-title-small">যা যা শিখবেন</h3><div className="detail-topics">{stage.topics.map(topic => <span key={topic}><Icon>check_circle</Icon>{topic}</span>)}</div></div><div><h3 className="md-typescale-title-small">হাতে-কলমে প্রজেক্ট</h3><p className="md-typescale-body-medium">{stage.project}</p></div></div>
      <div className="resource-row"><span>শেখার রিসোর্স</span>{stage.resources.map(resource => <a key={resource.url} href={resource.url} target="_blank" rel="noreferrer">{resource.name} ↗</a>)}</div>
    </section>
  )
}

function Sidebar({ activeId, onSelect }) {
  return <aside className="sidebar"><a className="brand" href="/roadmap"><span className="brand-mark"><Icon>deployed_code</Icon></span><span>পথচিত্র<small>DEVELOPER ROADMAP</small></span></a><div className="sidebar-label">শেখার যাত্রা</div><nav aria-label="রোডম্যাপের ধাপ"><a className="side-overview" href="#overview"><Icon>space_dashboard</Icon> এক নজরে</a>{stages.map(stage => <a key={stage.id} className={activeId === stage.id ? 'side-link active' : 'side-link'} href="#stage-detail" onClick={() => onSelect(stage.id)}><Icon>{stage.icon}</Icon><span>{stage.title}</span><span className="side-number">{stage.number}</span></a>)}</nav><div className="sidebar-bottom"><Icon>lightbulb</Icon><p>প্রতিদিন একটু একটু করে।<br /><strong>বড় স্বপ্নের শুরু এখানেই।</strong></p></div><a className="portfolio-link" href="/">← পোর্টফোলিওতে ফিরুন</a></aside>
}

export default function RoadmapApp() {
  const [activeId, setActiveId] = useState('foundation')
  const [filter, setFilter] = useState('সবগুলো')
  const [light, setLight] = useState(false)
  const active = stages.find(stage => stage.id === activeId)
  const visible = filter === 'সবগুলো' ? stages : stages.filter(stage => stage.category === filter)

  useEffect(() => {
    import('@material/web/all.js')
    import('@material/web/labs/card/outlined-card.js')
    document.title = 'পথচিত্র | বাংলা ফুল-স্ট্যাক রোডম্যাপ'
    document.documentElement.lang = 'bn'
  }, [])

  const selectStage = id => {
    setActiveId(id)
    document.getElementById('stage-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return <div className={`roadmap ${light ? 'roadmap-light' : ''}`} lang="bn">
    <Sidebar activeId={activeId} onSelect={setActiveId} />
    <div className="roadmap-main">
      <header className="roadmap-header"><div className="header-path"><span>লার্নিং স্পেস</span><Icon>chevron_right</Icon><strong>ফুল-স্ট্যাক রোডম্যাপ</strong></div><div className="header-actions"><span className="language-label">বাংলা / BN</span><md-icon-button onclick={() => setLight(!light)} aria-label={light ? 'ডার্ক থিম চালু করুন' : 'লাইট থিম চালু করুন'}><Icon>{light ? 'dark_mode' : 'light_mode'}</Icon></md-icon-button></div></header>
      <main className="content" id="overview">
        <div className="mobile-brand"><span className="brand-mark"><Icon>deployed_code</Icon></span><span>পথচিত্র <small> / DEVELOPER ROADMAP</small></span></div>
        <section className="hero-panel"><div className="hero-content"><div className="hero-kicker"><span className="kicker-dot" /> আপনার শেখার নতুন শুরু</div><h1 className="md-typescale-display-small">ভাবনা থেকে তৈরি।<br /><span>শেখা থেকে এগিয়ে।</span></h1><p className="md-typescale-body-large">ফুল-স্ট্যাক ইঞ্জিনিয়ার হওয়ার পথে আপনার নিজের মতো করে এগিয়ে যান। শুরু থেকে ভবিষ্যতের প্রযুক্তি—সবকিছু এক জায়গায়, বাংলায়।</p><div className="hero-actions"><md-filled-button onclick={() => selectStage('foundation')} trailing-icon>শেখা শুরু করুন<Icon slot="icon">arrow_forward</Icon></md-filled-button><a href="#roadmap-stages">রোডম্যাপ দেখুন <span>↗</span></a></div></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><span className="hero-art-icon"><Icon>code</Icon></span><span className="orbit-node node-one"><Icon>auto_awesome</Icon></span><span className="orbit-node node-two"><Icon>code_blocks</Icon></span><span className="orbit-node node-three"><Icon>add</Icon></span></div></section>
        <div className="intro-row"><div><span className="eyebrow">YOUR LEARNING PATH</span><h2 className="md-typescale-headline-medium">আপনার রোডম্যাপ</h2><p className="md-typescale-body-medium">একটি ধাপ বেছে নিন, আর নিজের গতিতে এগিয়ে চলুন।</p></div><div className="stage-count"><strong>০৭</strong><span>টি ধাপ<br />একটি লক্ষ্য</span></div></div>
        <section className="roadmap-layout" id="roadmap-stages"><div className="stages-area"><div className="filter-row"><div><span className="filter-title">শেখার ধাপগুলো</span><span className="filter-subtitle"> / {visible.length.toLocaleString('bn-BD')}টি ধাপ</span></div><md-chip-set aria-label="ধাপ ফিল্টার করুন">{filters.map(item => <md-filter-chip key={item} label={item} selected={filter === item || undefined} onclick={() => setFilter(item)} />)}</md-chip-set></div><div className="stage-grid">{visible.map(stage => <StageCard key={stage.id} stage={stage} active={activeId === stage.id} onSelect={selectStage} />)}</div><StageDetail stage={active} /></div>
          <aside className="right-rail"><div className="rail-card"><span className="rail-icon"><Icon>explore</Icon></span><span className="eyebrow">একটু মনে রাখুন</span><h3 className="md-typescale-title-large">পথটা আপনার,<br />গতি আপনার।</h3><p className="md-typescale-body-medium">সব একসাথে শিখতে হবে না। ছোট ছোট পদক্ষেপই আপনাকে অনেক দূর নিয়ে যাবে।</p><div className="rail-divider" /><div className="rail-tip"><Icon>tips_and_updates</Icon><span>শেখার পাশাপাশি তৈরি করুন ছোট ছোট প্রজেক্ট।</span></div></div><div className="future-card"><div className="future-card-top"><Icon>auto_awesome</Icon><span>THINKING AHEAD</span></div><h3 className="md-typescale-title-large">ভবিষ্যতের জন্য<br />প্রস্তুত থাকুন</h3><p className="md-typescale-body-medium">টুল বদলাবে, কিন্তু শেখার অভ্যাস আর মজবুত ভিত্তি সবসময় কাজে আসবে।</p><md-text-button onclick={() => selectStage('future')} trailing-icon>সামনের পথ দেখুন<Icon slot="icon">arrow_forward</Icon></md-text-button></div><div className="session-note"><Icon>info</Icon><span>আপনার নির্বাচন শুধু এই সেশনের জন্য। অগ্রগতি সংরক্ষিত হয় না।</span></div></aside>
        </section>
        <footer className="roadmap-footer"><span>পথচিত্র · শিখুন, তৈরি করুন, এগিয়ে যান।</span><a href="/">পোর্টফোলিওতে ফিরুন ↗</a></footer>
      </main>
    </div>
  </div>
}

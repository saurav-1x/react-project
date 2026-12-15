import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {profiles, projects, skillGroups, education, learning} from './content';
import './styles.css';

const filters = ['All projects', 'Full stack', 'Java', 'Frontend'];
const arrow = <span aria-hidden="true">↗</span>;
const outbound = {target:'_blank', rel:'noopener noreferrer'};

function Brand({home = '/'}) {
  return <a className="brand" href={home} aria-label="Saurav Kumar home"><span className="brand-icon"><img src="/mark.svg" width="35" height="35" alt=""/></span><span>Saurav Kumar<small>Software developer</small></span></a>;
}
function Header() {
  return <header className="top"><div className="shell nav-wrap"><Brand/><nav aria-label="Main navigation"><a href="/#work">Projects</a><a href="/#about">About</a><a href="/#contact">Contact</a><a className="nav-resume" href="/resume">Résumé {arrow}</a></nav></div></header>;
}
function ProjectArt({type}) {
  if(type==='editor') return <div className="art art-editor" aria-hidden="true"><div className="art-top"><i/><i/><i/><span>CODEFORGE / WORKSPACE</span></div><div className="art-inner"><div className="editor-tree"><b>PROBLEMS</b><span>01 · Arrays</span><span>02 · Strings</span><span>03 · Trees</span></div><div className="editor-code"><small>solution.js</small><span>1&nbsp; <em>function</em> solve(input) {'{'}</span><span>2&nbsp; &nbsp; <em>return</em> process(input);</span><span>3&nbsp; {'}'}</span><strong>● Submission results</strong></div></div></div>;
  if(type==='exam') return <div className="art art-exam" aria-hidden="true"><div className="art-top"><i/><i/><i/><span>JAVA / EXAM CONSOLE</span></div><div className="exam-console"><span><b>&gt;</b> Create exam</span><span><b>&gt;</b> Submit attempt</span><span><b>&gt;</b> Calculate score</span><strong>Result stored in MySQL</strong></div></div>;
  if(type==='shop') return <div className="art art-shop" aria-hidden="true"><div className="shop-word">RITZZ<span> / COLLECTION</span></div><div className="shop-items"><i/><i/><i/></div></div>;
  return <div className="art art-portfolio" aria-hidden="true"><div className="mini-nav">SK <span>PROJECTS &nbsp; ABOUT</span></div><div className="mini-site"><b>Selected<br/>work.</b><span/><span/></div></div>;
}
function ProjectGrid() {
  const [filter,setFilter]=useState(filters[0]);
  const [active,setActive]=useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const items = filter===filters[0] ? projects : projects.filter(project=>project.category===filter);
  useEffect(()=>{
    if(active && dialog.current && !dialog.current.open) dialog.current.showModal();
  },[active]);
  function open(e, project){opener.current=e.currentTarget;setActive(project);}
  return <section id="work" className="section shell">
    <div className="section-head"><div><p className="eyebrow"><span>01</span> / PORTFOLIO</p><h2>Selected projects</h2></div><p>Four projects across full-stack development, Java, and the web.</p></div>
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map(label=><button key={label} type="button" aria-pressed={filter===label} onClick={()=>setFilter(label)}>{label}</button>)}
    </div>
    <p className="sr-only" aria-live="polite">{items.length} projects shown</p>
    <div className="project-grid">{items.map(project=><article className="project" key={project.id}>
       <div className="project-visual"><span className="visual-index">{project.number} / {project.category.toUpperCase()}</span><ProjectArt type={project.visual}/></div>
       <div className="project-body"><p className="project-kind">{project.kind}</p><h3>{project.name}</h3><p>{project.description}</p>
       <ul className="tags" aria-label="Technologies">{project.stack.map(skill=><li key={skill}>{skill}</li>)}</ul>
       <div className="project-actions"><button type="button" className="text-action" onClick={e=>open(e,project)} aria-label={`Project details: ${project.name}`}>Project details <span aria-hidden="true">→</span></button><a href={project.repo} {...outbound} aria-label={`GitHub repository: ${project.name}`}>GitHub {arrow}</a>{project.live&&<a href={project.live} {...outbound}>Live demo {arrow}</a>}</div>
       </div>
    </article>)}</div>
    <dialog ref={dialog} className="project-dialog" aria-labelledby="dialog-title" onClose={()=>{setActive(null);opener.current?.focus();}}>
      {active&&<div><form method="dialog"><button className="close" autoFocus aria-label="Close project details">×</button></form><p className="eyebrow">{active.kind}</p><h2 id="dialog-title">{active.name}</h2><p>{active.details}</p><ul className="tags">{active.stack.map(t=><li key={t}>{t}</li>)}</ul><a className="button button-primary" href={active.repo} {...outbound}>View GitHub repository {arrow}</a></div>}
    </dialog>
  </section>;
}
function About() {
  return <section className="section about-section" id="about"><div className="shell about-grid">
     <div><p className="eyebrow"><span>02</span> / BACKGROUND</p><h2>Beyond the code</h2><p className="about-copy">I’m an MCA student at NIET, Greater Noida. I work on software projects that turn classroom concepts into working applications, from Java and databases to React interfaces.</p><p className="about-copy">Alongside development, I’m learning Salesforce administration and Apex through CRM training with Cloud Analogy, and building my skills in functional testing.</p></div>
     <div className="education"><h3>Education</h3>{education.map(e=><article key={e.title}><span>{e.time}</span><h4>{e.title}</h4><p>{e.school}</p><p>{e.detail}</p></article>)}</div>
     <div className="wide"><h3>Technical toolkit</h3><div className="skill-grid">{skillGroups.map(g=><div className="skill" key={g.name}><h4>{g.name}</h4><ul className="tags">{g.items.map(t=><li key={t}>{t}</li>)}</ul></div>)}</div></div>
     <div className="wide learning"><h3>Courses & training</h3><ul>{learning.map(l=><li key={l}>{l}</li>)}</ul></div>
  </div></section>;
}
function Footer() {
  return <><section id="contact" className="contact"><div className="shell contact-inner"><div><p className="eyebrow"><span>03</span> / CONTACT</p><h2>Let’s talk about your project.</h2><p>Open to software development and QA internships and early-career roles.</p></div><div className="contact-links"><a className="button button-primary" href={profiles.linkedin} {...outbound}>Connect on LinkedIn {arrow}</a><a className="button button-outline" href={profiles.github} {...outbound}>GitHub profile {arrow}</a></div></div></section><footer className="shell footer"><span>© {new Date().getFullYear()} Saurav Kumar</span><a href="#top">Back to top ↑</a></footer></>;
}
function Home(){
  return <><Header/><main id="main" tabIndex="-1"><section className="shell hero"><div className="hero-copy"><p className="eyebrow hero-kicker"><span className="dot"/> MCA STUDENT · GREATER NOIDA</p><h1>Saurav Kumar<span>.</span></h1><p className="hero-role">Software developer</p><p className="intro">I build web and Java applications, with an interest in clean interfaces, reliable backend code, and software testing.</p><div className="hero-buttons"><a className="button button-primary" href="#work">Explore my projects <span aria-hidden="true">↓</span></a><a className="button button-outline" href="/resume">View résumé {arrow}</a></div><div className="hero-social"><a href={profiles.github} {...outbound}>GitHub {arrow}</a><a href={profiles.linkedin} {...outbound}>LinkedIn {arrow}</a></div></div><div className="portrait-frame"><div className="portrait-top"><span>PERSONAL PORTFOLIO</span><span>01 / 01</span></div><img width="512" height="512" src="/profile.webp" alt="Saurav Kumar’s GitHub profile photo" fetchPriority="high"/><div className="portrait-caption"><span>Saurav Kumar</span><span>SOFTWARE DEVELOPMENT</span></div></div></section>
      <div className="focus-strip"><div className="shell"><span>CORE INTERESTS</span><ul><li>Full-stack web</li><li>Java & SQL</li><li>Software testing</li><li>Salesforce</li></ul></div></div>
      <ProjectGrid/><About/><Footer/></main></>;
}
function Resume(){
  return <><Header/><main className="shell resume" id="main" tabIndex="-1"><a className="back" href="/">← Back to portfolio</a><p className="eyebrow">PUBLIC RÉSUMÉ</p><h1>Saurav Kumar</h1><p className="hero-role">Software developer · MCA student</p><p>Greater Noida · <a href={profiles.github}>GitHub</a> · <a href={profiles.linkedin}>LinkedIn</a></p><button className="button button-primary print" type="button" onClick={()=>window.print()}>Print / save as PDF</button><section><h2>Education</h2>{education.map(e=><div key={e.title}><h3>{e.title}</h3><p>{e.school} · {e.time} · {e.detail}</p></div>)}</section><section><h2>Selected projects</h2>{projects.slice(0,3).map(p=><div key={p.id}><h3><a href={p.repo}>{p.name}</a></h3><p>{p.description}</p></div>)}</section><section><h2>Skills</h2>{skillGroups.map(g=><p key={g.name}><strong>{g.name}:</strong> {g.items.join(', ')}</p>)}</section><section><h2>Courses & training</h2><p>Salesforce CRM training · Cloud Analogy</p><ul>{learning.map(l=><li key={l}>{l}</li>)}</ul></section></main></>;
}
const resumeRoute = /^\/resume\/?$/.test(window.location.pathname);
document.title = resumeRoute ? 'Résumé · Saurav Kumar' : 'Saurav Kumar · Software Developer';
createRoot(document.getElementById('root')).render(<React.StrictMode><div id="top"><a className="skip" href="#main">Skip to content</a>{resumeRoute?<Resume/>:<Home/>}</div></React.StrictMode>);

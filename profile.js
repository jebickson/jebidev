import { profile, biography, education, certifications, resumeSkills, softSkills } from './dist/content.js';

const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const toolsets = [
  ['Interfaces', ['React','Next.js','TypeScript','JavaScript','Streamlit']],
  ['Services', ['Node.js','Express','Python','FastAPI','REST APIs','WebSocket','Inngest']],
  ['Data & cloud', ['AWS Lambda','API Gateway','DynamoDB','MongoDB','PostgreSQL','SQL','Redis','Docker']],
  ['Developer tools', ['Git','GitHub','VS Code','Postman','Vercel']]
];
const known = new Set([...profile.toolkit,...resumeSkills,...profile.projects.flatMap(project=>project.tags)]);
const toolRows = toolsets.map(([category, tools]) =>
  `<div class="pf-tool-row"><dt>${escape(category)}</dt><dd>${tools.filter(tool=>known.has(tool)).map(escape).join(' · ')}</dd></div>`
).join('');

export function profileMarkup(){
  const educationList = education.map(({title,institution}) =>
    `<li><span>${escape(title)}</span><small>${escape(institution)}</small></li>`
  ).join('');
  const certificateList = certifications.map(({title,provider,file}) =>
    `<li><a href="${escape(file)}">${escape(title)}</a><small>${escape(provider)}</small></li>`
  ).join('');
  return `<section class="pf-section" id="profile" aria-labelledby="pf-heading"><div class="pf-shell">
    <div class="pf-layout"><div class="pf-intro">
      <h2 class="pf-title" id="pf-heading">Developer<br><span>profile.</span></h2>
      <p>${escape(biography[0])}</p>
      <a class="pf-action" href="assets/resume.pdf" download="Jebickson-Samuel-Resume.pdf">Download résumé</a>
    </div><div class="pf-index">
      <details open><summary>Technical skills</summary><dl class="pf-tools">${toolRows}</dl></details>
      <details><summary>Education</summary><ul class="pf-records">${educationList}</ul></details>
      <details><summary>Certificates</summary><ul class="pf-records">${certificateList}</ul></details>
      <details><summary>Working style</summary><p class="pf-soft">${softSkills.map(escape).join(' · ')}</p></details>
    </div></div></div></section>
    <footer class="pf-footer" id="contact" aria-labelledby="pf-contact-heading"><div class="pf-shell">
      <div class="pf-contact"><h2 class="pf-title" id="pf-contact-heading">Get in <span>touch.</span></h2>
      <a class="pf-email" href="mailto:${escape(profile.email)}">${escape(profile.email)}</a></div>
      <div class="pf-footline"><span>${escape(profile.name)}</span><nav aria-label="Professional profiles"><a href="${escape(profile.github)}">GitHub</a><a href="${escape(profile.linkedin)}">LinkedIn</a></nav></div>
    </div></footer>`;
}

export function heroMarkup(){
  return `<section class="chain-hero" id="home" aria-labelledby="chain-hero-title">
    <div class="chain-hero__grid">
      <div class="chain-hero__intro">
        <p class="chain-hero__occupation"><span aria-hidden="true"></span> Full-stack developer</p>
        <h1 id="chain-hero-title">Jebickson<br><span>Samuel</span><i aria-hidden="true">.</i></h1>
        <p class="chain-hero__summary">I build web applications, real-time services, and cloud infrastructure.</p>
        <div class="chain-hero__links"><a class="chain-hero__primary" href="#work">Explore my work</a><a class="chain-hero__secondary" href="#contact">Get in touch</a></div>
      </div>
      <figure class="chain-hero__visual">
        <div class="chain-hero__image">
          <img width="1254" height="1254" src="assets/hero-portrait.webp" fetchpriority="high" alt="Jebickson Samuel in his blue blazer, framed by a luminous glass sculpture.">
        </div>
        <span class="chain-hero__corner chain-hero__corner--lt" aria-hidden="true"></span>
        <span class="chain-hero__corner chain-hero__corner--rb" aria-hidden="true"></span>
      </figure>
    </div>
    <div class="chain-hero__footer"><a href="#robot">Scroll to explore</a><span>Web applications</span><span>Real-time services</span><span>Cloud infrastructure</span></div>
  </section>`;
}


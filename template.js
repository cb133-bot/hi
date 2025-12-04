const htmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <style>
    body {
      font-family: 'Helvetica Neue', sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    h1 {
      font-size: 2.5rem;
      letter-spacing: -1px;
      margin-bottom: 0.5rem;
      line-height: 1.1;
    }
    h2 {
      font-size: 1.1rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #555;
      margin-bottom: 3rem;
      border-bottom: 1px solid #ddd;
      padding-bottom: 1rem;
    }
    h3 {
      font-size: 1.5rem;
      margin-top: 3rem;
      margin-bottom: 1rem;
      font-weight: 600;
    }
    p {
      margin-bottom: 1.5rem;
      font-size: 1.1rem;
      max-width: 65ch;
    }
    .highlight {
      color: #000;
      font-weight: 700;
    }
    /* NEW STYLES FOR STUDIO LINK */
    .studio-link-container {
      margin-top: 5rem;
      border-top: 4px solid #000;
      padding-top: 2rem;
    }
    .studio-cta {
      display: inline-flex;
      align-items: center;
      font-size: 2rem;
      font-weight: 700;
      text-decoration: none;
      color: #000;
      transition: letter-spacing 0.3s ease;
    }
    .studio-cta:hover {
      letter-spacing: 2px;
    }
    .arrow {
      margin-left: 15px;
      font-size: 1.5rem;
    }
  </style>
</head>
<body>
  <header>
    <h1>Carter Benoît-Myer</h1>
    <h2>Visual Freedom Fighter | Designer | Storyteller</h2>
  </header>

  <section>
    <p>
      I am a designer operating at the convergence of <strong>high-performance discipline and cultural reclamation</strong>. My practice is forged by the dual rigors of the Westphal College of Media Arts & Design and the tenacity of NCAA Division I Rowing.
    </p>
  </section>

  <section>
    <h3>Mothering Our Nature</h3>
    <p>
      My work explores the nuanced relationship between nature, identity, and the <strong>African-American experience in New England</strong>. I believe in the philosophy of "mothering our nature"—nurturing both the land and the stories tied to it.
    </p>
  </section>

  <section>
    <h3>Build. Inform. Inspire.</h3>
    <p>
      I do not just create visuals; I dismantle outdated perceptions. Rooted in research and driven by storytelling, I aim to create work that is not just seen, but <span class="highlight">felt, remembered, and carried forward.</span>
    </p>
  </section>

  <footer class="studio-link-container">
    <p style="font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; color: #666; margin-bottom: 0.5rem;">The Work</p>
    <a href="/studio" class="studio-cta">
      Enter The Studio
      <span class="arrow">→</span>
    </a>
  </footer>
</body>
</html>`;

console.log(htmlCode);

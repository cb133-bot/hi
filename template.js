const htmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      font-size: 16px;
    }

    body {
      font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
      font-weight: 400;
      line-height: 1.5;
      color: #000;
      background: #fff;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 80px 60px;
    }

    header {
      margin-bottom: 120px;
    }

    h1 {
      font-size: clamp(3rem, 8vw, 6rem);
      font-weight: 700;
      letter-spacing: -0.03em;
      line-height: 0.95;
      margin-bottom: 24px;
    }

    .subtitle {
      font-size: clamp(0.875rem, 1.5vw, 1rem);
      font-weight: 400;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      color: #000;
      opacity: 0.6;
    }

    section {
      margin-bottom: 100px;
    }

    h3 {
      font-size: clamp(1.5rem, 3vw, 2.5rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      margin-bottom: 24px;
      line-height: 1.1;
    }

    p {
      font-size: clamp(1rem, 1.5vw, 1.25rem);
      line-height: 1.6;
      max-width: 680px;
      color: #000;
      opacity: 0.8;
    }

    p strong {
      font-weight: 600;
      opacity: 1;
      color: #000;
    }

    .highlight {
      font-weight: 600;
      opacity: 1;
      position: relative;
    }

    .intro-text {
      font-size: clamp(1.25rem, 2.5vw, 1.75rem);
      line-height: 1.5;
      max-width: 800px;
      opacity: 0.9;
    }

    .intro-text strong {
      font-weight: 700;
    }

    footer {
      margin-top: 160px;
      padding-top: 60px;
      border-top: 1px solid #000;
    }

    .footer-label {
      font-size: 0.75rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: #000;
      opacity: 0.5;
      margin-bottom: 16px;
    }

    .studio-cta {
      display: inline-flex;
      align-items: center;
      gap: 20px;
      font-size: clamp(1.5rem, 4vw, 3rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      text-decoration: none;
      color: #000;
      transition: opacity 0.3s ease;
    }

    .studio-cta:hover {
      opacity: 0.6;
    }

    .studio-cta .arrow {
      font-size: 0.8em;
      transition: transform 0.3s ease;
    }

    .studio-cta:hover .arrow {
      transform: translateX(8px);
    }

    @media (max-width: 768px) {
      .container {
        padding: 60px 24px;
      }

      header {
        margin-bottom: 80px;
      }

      section {
        margin-bottom: 80px;
      }

      footer {
        margin-top: 100px;
        padding-top: 40px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Carter Benoît-Myer</h1>
      <p class="subtitle">Visual Freedom Fighter — Designer — Storyteller</p>
    </header>

    <section>
      <p class="intro-text">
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

    <footer>
      <p class="footer-label">The Work</p>
      <a href="/studio" class="studio-cta">
        Enter The Studio
        <span class="arrow">→</span>
      </a>
    </footer>
  </div>
</body>
</html>`;

console.log(htmlCode);

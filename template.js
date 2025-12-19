// RESPONSIVE PORTFOLIO SYSTEM
// This template now uses an external CSS file for better maintainability
// See: responsive-portfolio.css for the complete responsive system

const htmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Carter Benoît-Myer - Visual Freedom Fighter, Designer, and Storyteller exploring the intersection of high-performance discipline and cultural reclamation.">
  <meta name="author" content="Carter Benoît-Myer">
  <meta name="theme-color" content="#ffffff">

  <!-- Open Graph / Social Media -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="Carter Benoît-Myer - Designer & Storyteller">
  <meta property="og:description" content="Visual Freedom Fighter operating at the convergence of high-performance discipline and cultural reclamation.">
  <meta property="og:url" content="https://carterbenoitmyer.com">

  <title>Carter Benoît-Myer - Designer & Storyteller</title>

  <!-- Responsive CSS System -->
  <link rel="stylesheet" href="responsive-portfolio.css">
</head>
<body>

  <!-- Main Header -->
  <header role="banner">
    <h1>Carter Benoît-Myer</h1>
    <h2>Visual Freedom Fighter | Designer | Storyteller</h2>
  </header>

  <!-- Main Content -->
  <main role="main">

    <!-- Introduction Section -->
    <section aria-label="Introduction">
      <p>
        I am a designer operating at the convergence of <strong>high-performance discipline and cultural reclamation</strong>. My practice is forged by the dual rigors of the Westphal College of Media Arts & Design and the tenacity of NCAA Division I Rowing.
      </p>
    </section>

    <!-- Philosophy: Mothering Our Nature -->
    <section aria-labelledby="philosophy-heading">
      <h3 id="philosophy-heading">Mothering Our Nature</h3>
      <p>
        My work explores the nuanced relationship between nature, identity, and the <strong>African-American experience in New England</strong>. I believe in the philosophy of "mothering our nature"—nurturing both the land and the stories tied to it.
      </p>
    </section>

    <!-- Approach: Build. Inform. Inspire. -->
    <section aria-labelledby="approach-heading">
      <h3 id="approach-heading">Build. Inform. Inspire.</h3>
      <p>
        I do not just create visuals; I dismantle outdated perceptions. Rooted in research and driven by storytelling, I aim to create work that is not just seen, but <span class="highlight">felt, remembered, and carried forward.</span>
      </p>
    </section>

  </main>

  <!-- Footer with Studio CTA -->
  <footer role="contentinfo" class="studio-link-container">
    <p>The Work</p>
    <a href="/studio" class="studio-cta" aria-label="Enter The Studio - View portfolio work">
      Enter The Studio
      <span class="arrow" aria-hidden="true">→</span>
    </a>
  </footer>

</body>
</html>`;

console.log(htmlCode);

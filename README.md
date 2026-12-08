[index.html](https://github.com/user-attachments/files/36057810/index.html)
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Personal webpage of Yushan Dai — CSI205TC student portfolio." />
  <title>Yushan Dai · Personal Page</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="navbar">
    <a class="logo" href="#home">Yushan&nbsp;Dai</a>
    <nav>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
    <button id="theme-toggle" aria-label="Toggle dark mode">🌙</button>
  </header>

  <section id="home" class="hero">
    <h1>Hi, I'm <span class="highlight" id="typed"></span></h1>
    <p class="subtitle">Computer Science student · Networking &amp; Distributed Computing</p>
    <a class="btn" href="#projects">View my work</a>
  </section>

  <main>
    <section id="about" class="section">
      <h2>About</h2>
      <p>
        I am a student at Xi'an Jiaotong-Liverpool University (Entrepreneur College,
        Taicang) studying <strong>CSI205TC Networking and Distributed Computing</strong>.
        I am interested in how systems communicate: sockets, protocols, distributed
        data processing and machine learning at scale.
      </p>
    </section>

    <section id="skills" class="section">
      <h2>Skills</h2>
      <div class="grid">
        <div class="card"><h3>Networking</h3><p>TCP/UDP sockets, DNS, HTTP/HTTPS, Wireshark</p></div>
        <div class="card"><h3>Distributed Systems</h3><p>MapReduce, Hadoop, Apache Spark</p></div>
        <div class="card"><h3>Programming</h3><p>Python, Java, JavaScript, HTML/CSS</p></div>
        <div class="card"><h3>Data &amp; ML</h3><p>Spark MLlib, pandas, scikit-learn</p></div>
      </div>
    </section>

    <section id="projects" class="section">
      <h2>Projects</h2>
      <div class="grid">
        <article class="card">
          <h3>Video streaming over sockets</h3>
          <p>TCP and UDP streaming implementations with a performance comparison.</p>
        </article>
        <article class="card">
          <h3>MapReduce word count</h3>
          <p>A pure-Python MapReduce framework, plus Hadoop and Spark versions.</p>
        </article>
        <article class="card">
          <h3>ML with Spark MLlib</h3>
          <p>End-to-end classification workflow on the Titanic dataset.</p>
        </article>
      </div>
    </section>

    <section id="contact" class="section">
      <h2>Contact</h2>
      <p>Email: <a href="mailto:Yushan.Dai24@student.xjtlu.edu.cn">Yushan.Dai24@student.xjtlu.edu.cn</a></p>
      <p>GitHub Pages: <a href="https://eg-mashiro.github.io">eg-mashiro.github.io</a></p>
    </section>
  </main>

  <footer>
    <p>© <span id="year"></span> Yushan Dai · Built for CSI205TC</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>

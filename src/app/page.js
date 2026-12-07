
import PortfolioEffects from "./components/PortfolioEffects";
import AITerminal from "./components/AITerminal";
import RobotAssistant from "./components/RobotAssistant";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b14] text-white">
      <PortfolioEffects />
      <RobotAssistant />

      {/* Animated background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="glow-one absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="glow-two absolute -right-40 top-96 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-6 md:px-16">
        <h1 className="text-2xl font-bold tracking-wide">
          SG<span className="text-cyan-400">.</span>
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="#home" className="transition hover:text-cyan-400">Home</a>
          <a href="#about" className="transition hover:text-cyan-400">About</a>
          <a href="#skills" className="transition hover:text-cyan-400">Skills</a>
          <a href="#projects" className="transition hover:text-cyan-400">Projects</a>
          <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
        </div>

        {/* Mobile Navigation */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-cyan-400/40 px-5 py-2 text-sm font-semibold text-cyan-400">
            Menu ☰
          </summary>

          <div className="absolute right-0 top-12 z-50 flex w-44 flex-col gap-4 rounded-xl border border-white/10 bg-[#111827] p-5 shadow-xl">
            <a href="#home" className="text-gray-300 hover:text-cyan-400">Home</a>
            <a href="#about" className="text-gray-300 hover:text-cyan-400">About</a>
            <a href="#skills" className="text-gray-300 hover:text-cyan-400">Skills</a>
            <a href="#projects" className="text-gray-300 hover:text-cyan-400">Projects</a>
            <a href="#contact" className="text-gray-300 hover:text-cyan-400">Contact</a>
          </div>
        </details>

        <a
          href="#contact"
          className="hidden rounded-full border border-cyan-400/50 px-5 py-2 text-sm text-cyan-400 transition hover:bg-cyan-400 hover:text-black sm:inline-flex"
        >
          Let's Connect
        </a>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center px-6 py-16 text-center"
      >
        <div className="mb-6 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
          AI & Machine Learning Developer
        </div>

        <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Hi, I'm <span className="text-cyan-400">Siddharth.</span>
          <br />
          I Build Intelligent
          <br />
          <span className="text-gray-400">Digital Solutions.</span>
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
          An AI & ML enthusiast passionate about building
          intelligent applications, exploring data, and turning
          complex problems into practical solutions.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="interactive-button rounded-full bg-cyan-400 px-8 py-3 font-semibold text-black"
          >
            Explore My Work ↗
          </a>

          <a
            href="#contact"
            className="interactive-button rounded-full border border-gray-600 px-8 py-3 font-semibold hover:border-cyan-400 hover:text-cyan-400"
          >
            Contact Me
          </a>

          <a
            href="/Siddharth_Gadapkar_Resume.pdf"
            download="Siddharth_Gadapkar_Resume.pdf"
            className="interactive-button inline-flex rounded-full border border-cyan-400 px-7 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
          >
            Download Resume ↓
          </a>
        </div>

        <div className="mt-16 text-sm text-gray-500">
          PYTHON · MACHINE LEARNING · DEEP LEARNING · NLP
        </div>

        {/* Animated AI Coding Terminal */}
        <div className="mt-12 w-full max-w-md">
          <AITerminal />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="relative z-10 px-6 py-24 md:px-16"
      >
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-400">
              GET TO KNOW ME
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              About <span className="text-cyan-400">Me.</span>
            </h2>
          </div>

          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Introduction */}
            <div>
              <h3 className="mb-6 text-2xl font-semibold">
                Turning Ideas Into
                <span className="text-cyan-400"> Intelligent Solutions.</span>
              </h3>

              <p className="mb-5 leading-8 text-gray-400">
                I'm Siddharth Gadapkar, a B.Tech graduate in
                Artificial Intelligence and Machine Learning.
                I'm passionate about developing intelligent
                applications and solving real-world problems
                through technology.
              </p>

              <p className="mb-5 leading-8 text-gray-400">
                My interests include Machine Learning,
                Deep Learning, Natural Language Processing,
                Python development and Data Science.
              </p>

              <p className="leading-8 text-gray-400">
                Currently, I'm working on TRACE AI,
                a personal knowledge assistant designed
                to make information more accessible and useful.
              </p>
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-6 transition hover:border-cyan-400/50">
                <h4 className="mb-3 text-cyan-400">Education</h4>
                <p className="text-lg font-semibold">B.Tech</p>
                <p className="mt-2 text-sm text-gray-400">
                  Artificial Intelligence & Machine Learning
                </p>
              </div>

              <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-6 transition hover:border-cyan-400/50">
                <h4 className="mb-3 text-cyan-400">Focus</h4>
                <p className="text-lg font-semibold">AI & ML</p>
                <p className="mt-2 text-sm text-gray-400">
                  Intelligent Applications
                </p>
              </div>

              <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-6 transition hover:border-cyan-400/50">
                <h4 className="mb-3 text-cyan-400">Development</h4>
                <p className="text-lg font-semibold">Python</p>
                <p className="mt-2 text-sm text-gray-400">
                  Data & Software Development
                </p>
              </div>

              <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-6 transition hover:border-cyan-400/50">
                <h4 className="mb-3 text-cyan-400">Currently Building</h4>
                <p className="text-lg font-semibold">TRACE AI</p>
                <p className="mt-2 text-sm text-gray-400">
                  Personal Knowledge Assistant
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section
        id="skills"
        className="relative z-10 px-6 py-24 md:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-400">
              MY EXPERTISE
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Technical <span className="text-cyan-400">Skills.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Technologies and tools I use to explore data,
              develop intelligent applications and solve problems.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Programming */}
            <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60">
              <div className="mb-5 text-3xl">💻</div>
              <h3 className="mb-4 text-xl font-semibold">Programming</h3>
              <div className="flex flex-wrap gap-2">
                {["Python", "SQL", "OOP", "NumPy", "Pandas"].map(skill => (
                  <span key={skill} className="rounded-full border border-gray-700 px-3 py-2 text-sm text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Machine Learning */}
            <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60">
              <div className="mb-5 text-3xl">🤖</div>
              <h3 className="mb-4 text-xl font-semibold">Machine Learning</h3>
              <div className="flex flex-wrap gap-2">
                {["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Scikit-learn", "Regression", "Classification", "Clustering", "PCA"].map(skill => (
                  <span key={skill} className="rounded-full border border-gray-700 px-3 py-2 text-sm text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Deep Learning */}
            <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60">
              <div className="mb-5 text-3xl">🧠</div>
              <h3 className="mb-4 text-xl font-semibold">Deep Learning</h3>
              <div className="flex flex-wrap gap-2">
                {["Neural Networks", "CNN", "RNN", "LSTM", "GRU", "PyTorch"].map(skill => (
                  <span key={skill} className="rounded-full border border-gray-700 px-3 py-2 text-sm text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* NLP */}
            <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60">
              <div className="mb-5 text-3xl">💬</div>
              <h3 className="mb-4 text-xl font-semibold">NLP</h3>
              <div className="flex flex-wrap gap-2">
                {["Text Preprocessing", "Tokenization", "Embeddings", "Text Analysis"].map(skill => (
                  <span key={skill} className="rounded-full border border-gray-700 px-3 py-2 text-sm text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Data Analytics */}
            <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60">
              <div className="mb-5 text-3xl">📊</div>
              <h3 className="mb-4 text-xl font-semibold">Data Analytics</h3>
              <div className="flex flex-wrap gap-2">
                {["Power BI", "Tableau", "Advanced Excel", "Power Query", "EDA", "Matplotlib", "Seaborn"].map(skill => (
                  <span key={skill} className="rounded-full border border-gray-700 px-3 py-2 text-sm text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="rounded-2xl border border-gray-800 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60">
              <div className="mb-5 text-3xl">⚙️</div>
              <h3 className="mb-4 text-xl font-semibold">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {["Git", "GitHub", "Jupyter", "VS Code", "PostgreSQL", "Ollama"].map(skill => (
                  <span key={skill} className="rounded-full border border-gray-700 px-3 py-2 text-sm text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              My Work
            </p>
            <h2 className="text-4xl font-bold md:text-5xl">
              Featured <span className="text-cyan-400">Projects</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              A selection of projects where I apply AI, machine learning and data
              analytics to solve practical problems.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {/* TRACE AI */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-white/[0.06]">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full border border-cyan-400/30 px-3 py-1 text-xs text-cyan-300">
                  AI / NLP
                </span>
                <span className="text-xs text-yellow-400">In Development</span>
              </div>

              <h3 className="mb-3 text-2xl font-bold group-hover:text-cyan-400">
                TRACE AI
              </h3>
              <p className="mb-6 text-sm leading-7 text-gray-400">
                A personal knowledge assistant designed to process PDFs, websites
                and YouTube content, enabling semantic search and AI-powered
                answers with supporting context.
              </p>

              <div className="mb-7 flex flex-wrap gap-2">
                {["Python", "PostgreSQL", "Sentence Transformers", "Ollama", "RAG"].map((skill) => (
                  <span key={skill} className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>

              <a href="#contact" className="text-sm font-semibold text-cyan-400 hover:text-white">
                Discuss Project →
              </a>
            </div>

            {/* CUSTOMER CHURN */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-white/[0.06]">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full border border-purple-400/30 px-3 py-1 text-xs text-purple-300">
                  Machine Learning
                </span>
                <span className="text-xs text-green-400">Completed</span>
              </div>

              <h3 className="mb-3 text-2xl font-bold group-hover:text-cyan-400">
                Customer Churn Prediction
              </h3>
              <p className="mb-6 text-sm leading-7 text-gray-400">
                Built a machine learning classification model to identify customers
                at risk of leaving, using data preprocessing, feature scaling and
                hyperparameter tuning.
              </p>

              <div className="mb-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-xl font-bold text-cyan-400">82.62%</p>
                  <p className="text-xs text-gray-500">ROC-AUC Score</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-xl font-bold text-cyan-400">78.85%</p>
                  <p className="text-xs text-gray-500">Accuracy</p>
                </div>
              </div>

              <div className="mb-7 flex flex-wrap gap-2">
                {["Python", "Pandas", "Scikit-learn", "SVM", "GridSearchCV"].map((skill) => (
                  <span key={skill} className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>

              <a href="#contact" className="text-sm font-semibold text-cyan-400 hover:text-white">
                Discuss Project →
              </a>
            </div>

            {/* E-COMMERCE */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-white/[0.06]">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full border border-blue-400/30 px-3 py-1 text-xs text-blue-300">
                  Data Analytics
                </span>
                <span className="text-xs text-green-400">Completed</span>
              </div>

              <h3 className="mb-3 text-2xl font-bold group-hover:text-cyan-400">
                E-Commerce Sales Dashboard
              </h3>
              <p className="mb-6 text-sm leading-7 text-gray-400">
                Developed an interactive sales dashboard using more than 9,500
                records to analyze revenue, profit, orders and year-over-year
                business performance.
              </p>

              <div className="mb-7 flex flex-wrap gap-2">
                {["Power BI", "SQL", "Advanced Excel", "Power Query", "Data Visualization"].map((skill) => (
                  <span key={skill} className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href="https://github.com/siddharthgadapkar-wq/Ecommerce-Sales-Dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-cyan-400 hover:text-white"
              >
                View GitHub →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Get In Touch
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Let's <span className="text-cyan-400">Connect</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-gray-400">
              I'm open to opportunities in AI, Machine Learning, Data Science
              and Python development. Let's discuss how I can contribute to your team.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="mb-4 text-2xl font-bold">
                  Have an opportunity?
                </h3>

                <p className="mb-8 leading-7 text-gray-400">
                  Whether it's a full-time role, internship or an interesting
                  collaboration, I'd be happy to hear from you.
                </p>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=siddharthgadapkar3676@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-cyan-400 px-7 py-3 font-semibold text-black transition hover:-translate-y-1 hover:bg-cyan-300"
                >
                  Send Me an Email ↗
                </a>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="mb-1 text-sm text-gray-500">Email</p>
                  <a
                    href="mailto:siddharthgadapkar3676@gmail.com"
                    className="break-all text-gray-200 transition hover:text-cyan-400"
                  >
                    siddharthgadapkar3676@gmail.com
                  </a>
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-500">GitHub</p>
                  <a
                    href="https://github.com/siddharthgadapkar-wq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-200 transition hover:text-cyan-400"
                  >
                    github.com/siddharthgadapkar-wq ↗
                  </a>
                </div>

                <div>
                  <p className="mb-1 text-sm text-gray-500">LinkedIn</p>
                  <a
                    href="https://www.linkedin.com/in/siddharth-gadapkar-8a8b25294/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-200 transition hover:text-cyan-400"
                  >
                    Connect on LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#home" className="text-xl font-bold tracking-wide">
              Siddharth<span className="text-cyan-400">.</span>
            </a>
            <p className="mt-2 text-sm text-gray-500">
              Building intelligent solutions with technology.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href="#home" className="transition hover:text-cyan-400">Home</a>
            <a href="#about" className="transition hover:text-cyan-400">About</a>
            <a href="#skills" className="transition hover:text-cyan-400">Skills</a>
            <a href="#projects" className="transition hover:text-cyan-400">Projects</a>
            <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
          </div>

          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Siddharth Gadapkar. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

import React from "react";

// Site properties object to store developer information
const siteProps = {
  name: "Deepak Kumar Behera",
  title: "Software Developer",
  email: "deepak.k.behera@example.com",
  phone: "+91-9876543210",
  location: "Bhubaneswar, India",
  bio: "I build accessible, responsive front-end interfaces using React.",
  socialMedia: [
    { platform: "LinkedIn", url: "https://www.linkedin.com" },
    { platform: "GitHub", url: "https://github.com" },
  ],
};

function App() {
  // split name for three-line display
  const parts = siteProps.name.split(" ");
  const first = parts[0] || "";
  const second = parts[1] || "";
  const third = parts[2] || "";

  return (
    <div className="hero-root">
      <header className="site-header">
        <nav className="top-nav">
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Portfolio</li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <h1 className="hero-name">
            <span className="first">{first}</span>
            <span className="second">{second}</span>
            <span className="third">{third}</span>
          </h1>
          <h2 className="hero-title">{siteProps.title}</h2>
        </div>

        <button className="scroll-down" aria-label="scroll down">
          <span className="chev">▾</span>
        </button>
      </section>

      <main className="content">
        <section className="intro">
          <p className="bio">{siteProps.bio}</p>
          <p className="location">Location: {siteProps.location}</p>
        </section>

        <footer>
          <ul>
            {siteProps.socialMedia.map((media, idx) => (
              <li key={media.platform}>
                <a
                  href={media.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={media.platform}
                  className="social-link"
                  data-index={idx}
                >
                  {media.platform}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </main>
    </div>
  );
}

export default App;

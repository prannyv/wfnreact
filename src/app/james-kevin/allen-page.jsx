import "./allen-page.css";

export default function AllenPage() {
  return (
    <div className="allen-page">
      <div className="section">

        {/*bio*/}
        <div className="row row-1">
          <div className="allen-collage">
            <div className="polaroid"><img src="/pk-media/allen3.jpeg" /></div>
            <div className="polaroid"><img src="/pk-media/allen2.jpeg" /></div>
            <div className="polaroid"><img src="/pk-media/allen1.jpeg" /></div>
          </div>

          <div className="bio-block">
            <h1>Allen Liu</h1>
            <p>
              Hi, I'm Allen! In my free time, you can find me stuffing my face, at poker club,
              playing badminton, or getting done dirty by my barber.
            </p>
          </div>
        </div>

       
        {/* spotify card */}
        <div className="row row-3">
          <div className="song-card">

        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px", marginTop: "15px" }}
          src="https://open.spotify.com/embed/playlist/37i9dQZF1DX0Yxoavh5qJV?utm_source=generator"
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>


          </div>

          <div className="now-listening-block">
            <h2>Now Listening...</h2>
            <p>During the winter time, I'm super into Christmas music!</p>
          </div>
        </div>

        <a href="/james-kevin" className="back-link">← Back to Home</a>
      </div>
    </div>
  );
}

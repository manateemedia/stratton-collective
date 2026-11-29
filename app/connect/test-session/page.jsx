export const metadata = { title: "Practice session", robots: { index: false, follow: false } };

// Where clients land while BlueNotary is not connected yet (test mode only).
export default function Page() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <p className="kicker">Test mode</p>
        <h1>This is a practice session</h1>
        <p className="lead">The form worked and your notary's portal now shows this client waiting. Once BlueNotary is connected, this step becomes the real ID check and live video session.</p>
      </div>
    </section>
  );
}

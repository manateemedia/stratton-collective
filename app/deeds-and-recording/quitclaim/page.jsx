import QuitclaimForm from "./QuitclaimForm";
import "../dp.css";

export const metadata = { title: "Start Your Florida Quitclaim Deed", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <h1>Start your quitclaim deed</h1>
        <p className="lead">Answer in your own words. We type your answers into Florida's statutory quitclaim deed form exactly as you write them, then email you a draft to check.</p>
        <QuitclaimForm />
      </div>
    </section>
  );
}

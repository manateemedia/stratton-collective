import QuitclaimForm from "./QuitclaimForm";
import "../dp.css";

export const metadata = { title: "Start Your Florida Quitclaim Deed", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <h1>Start your quitclaim deed</h1>
        <p className="lead">One question at a time. It takes about five minutes.</p>
        <QuitclaimForm />
      </div>
    </section>
  );
}

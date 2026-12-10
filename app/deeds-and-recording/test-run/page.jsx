import TestRun from "./TestRun";
import "../dp.css";

export const metadata = { title: "Test run: quitclaim deed workflow", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <TestRun />
      </div>
    </section>
  );
}

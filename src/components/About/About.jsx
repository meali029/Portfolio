import { m } from "framer-motion";
import {
  Briefcase, CalendarDays, MapPin, GraduationCap,
  ShieldCheck, Activity, Timer,
} from "lucide-react";

const facts = [
  { icon: Briefcase, label: "Currently", value: "Associate Software Engineer", note: "Futurenostics" },
  { icon: CalendarDays, label: "Experience", value: "1+ year", note: "Building production software" },
  { icon: MapPin, label: "Based in", value: "Islamabad", note: "Pakistan" },
  { icon: GraduationCap, label: "Education", value: "BS Software Engineering", note: "Air University, 2022 – 2026" },
];

// What matters beyond writing code, each backed by real work.
const proofs = [
  { icon: ShieldCheck, title: "Secure", text: "Role-based access and verified payments, so only the right people get in." },
  { icon: Activity, title: "Reliable", text: "Fixes backed by tests, and failures contained before they spread." },
  { icon: Timer, title: "Worth it", text: "Turned 14–15 hours of manual work into a few minutes." },
];

const tile =
  "rounded-2xl border p-6 bg-zinc-50 border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800";

// A "bento" grid: one large introduction tile and four small fact tiles.
const About = () => (
  <section className="bg-white dark:bg-black text-zinc-900 dark:text-white px-6 md:px-24 py-20">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-8">About Me</h2>

      <m.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className={`${tile} sm:col-span-2 lg:row-span-2 flex flex-col justify-center`}>
          <p className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight mb-3">
            Anyone can vibe-code an app.
            <br />
            I build the one that survives real users.
          </p>
          <p className="leading-relaxed mb-6 text-zinc-600 dark:text-zinc-400">
            AI makes the first version easy. What comes after is the real job:
            keeping data safe and keeping things running.
          </p>
          <ul className="space-y-4">
            {proofs.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <Icon size={20} className="shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <span className="font-bold text-zinc-900 dark:text-white">{title}. </span>
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {facts.map(({ icon: Icon, label, value, note }) => (
          <div key={label} className={tile}>
            <Icon size={20} className="mb-4 text-zinc-500" />
            <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1">{label}</p>
            <p className="text-lg font-bold leading-snug">{value}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{note}</p>
          </div>
        ))}
      </m.div>
    </div>
  </section>
);

export default About;

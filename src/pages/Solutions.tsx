import { motion } from "framer-motion";
import { Crosshair, FlaskConical, Eye, HeartHandshake, Search, Users2, ShieldCheck, TrendingUp, Lock, KeyRound, ShieldAlert, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const therapistPoints = [
  { icon: Crosshair, title: "Precision from Day One", desc: "Get an accurate snapshot of the client's personality during the very first intake." },
  { icon: FlaskConical, title: "Scientific Validation", desc: "Provide an objective anchor for your professional 'gut feelings.'" },
  { icon: Eye, title: "Detecting Blind Spots", desc: "Identify emotional patterns and micro-expressions that are difficult to catch in standard conversation." },
  { icon: HeartHandshake, title: "Empowerment, Not Replacement", desc: "This tool is designed to enhance the therapist's capability, not replace it." },
];

const hrPoints = [
  { icon: Search, title: "Uncovering Real Potential", desc: "Identify hidden strengths and performance capabilities that don't always show up in an interview." },
  { icon: Users2, title: "Precise Organizational Fit", desc: "Deeply understand a candidate's core motivations to ensure alignment with team dynamics." },
  { icon: TrendingUp, title: "Reducing Hiring Risks", desc: "Make data-driven decisions based on 158 parameters, moving beyond first-impression bias." },
  { icon: ShieldCheck, title: "Accelerated Workflow", desc: "Reach deep insights in minutes, significantly shortening the recruitment cycle without compromising quality." },
];

const trustPoints = [
  { icon: KeyRound, title: "Full User Control", desc: "Videos are stored only if the client chooses and can be deleted at any time." },
  { icon: Lock, title: "Exclusive Access", desc: "The client is the only person with access to the raw video. No human at Persoly can view the diagnostic footage." },
  { icon: ShieldAlert, title: "Encryption", desc: "Industry-leading cyber-security protocols to ensure total confidentiality." },
];

const Solutions = () => {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[50vh] flex items-center justify-center">
        <div className="circle-decoration w-[500px] h-[500px] bg-persoly-green top-[-120px] left-[-100px]" />
        <div className="circle-decoration w-[400px] h-[400px] bg-persoly-blue bottom-[-80px] right-[-80px]" />

        <div className="container mx-auto px-4 md:px-8 text-center relative z-10 max-w-3xl py-20">
          <motion.div initial="hidden" animate="visible">
            <motion.h1 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight">
              The Power of Science at the Service of{" "}
              <span className="text-gradient">Your Expertise</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={1} className="text-lg text-muted-foreground mt-6 leading-relaxed">
              Persoly's AI technology provides therapists, consultants, and HR managers with a new layer of objective, deep, and accurate insights that integrate naturally into existing professional workflows.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* THERAPISTS */}
      <section className="py-20 md:py-28 bg-gradient-subtle">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
            <motion.div variants={fadeUp} className="inline-block px-4 py-1.5 rounded-full bg-persoly-green/10 text-persoly-green text-xs font-semibold uppercase tracking-wider mb-4">
              For Therapists & Counselors
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              An Assessment Compass that Complements Clinical Intuition
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mt-3 max-w-2xl">
              Position the tool as an objective "Diagnostic Assistant" — a "Lab Test" for personality.
            </motion.p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {therapistPoints.map((p, i) => (
              <motion.div
                key={p.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="flex gap-4 p-6 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-shadow"
              >
                <div className="shrink-0 w-11 h-11 rounded-xl bg-persoly-green/10 flex items-center justify-center">
                  <p.icon className="text-persoly-green" size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HR */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
            <motion.div variants={fadeUp} className="inline-block px-4 py-1.5 rounded-full bg-persoly-blue/10 text-persoly-blue text-xs font-semibold uppercase tracking-wider mb-4">
              For HR & Recruitment
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              See Beyond the CV: Understand the Person Behind the Candidate
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mt-3 max-w-2xl">
              Efficiency, ROI, and cultural fit — powered by deep AI personality insights.
            </motion.p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {hrPoints.map((p, i) => (
              <motion.div
                key={p.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="flex gap-4 p-6 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-shadow"
              >
                <div className="shrink-0 w-11 h-11 rounded-xl bg-persoly-blue/10 flex items-center justify-center">
                  <p.icon className="text-persoly-blue" size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-20 md:py-28 bg-gradient-subtle">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Ethical AI. Absolute Privacy.
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground mt-3">
              We adhere to the highest standards of data security.
            </motion.p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustPoints.map((p, i) => (
              <motion.div
                key={p.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="text-center p-6 rounded-2xl bg-card border border-border/50"
              >
                <div className="mx-auto w-12 h-12 rounded-full bg-persoly-green/10 flex items-center justify-center mb-4">
                  <p.icon className="text-persoly-green" size={22} />
                </div>
                <h3 className="font-heading font-semibold text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cta opacity-[0.06]" />
        <div className="circle-decoration w-[500px] h-[500px] bg-persoly-magenta top-[-200px] right-[-150px]" />

        <div className="container mx-auto px-4 md:px-8 text-center relative z-10 max-w-2xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Ready to Lead the Future of Personality Diagnostics?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground mt-4">
              Join our network of professional partners and start using Persoly in your practice or organization.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-persoly-magenta text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity shadow-xl shadow-persoly-magenta/20"
              >
                Contact for Partnership <ArrowRight size={20} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;

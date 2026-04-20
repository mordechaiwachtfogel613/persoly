import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Cpu, FileText, Lock, Sparkles, Heart, Users, Baby, Target, ArrowRight, Quote, FlaskConical, UserCheck, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import FaceMeshCanvas from "@/components/FaceMeshCanvas";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const }
  })
};

const stats = [
{ value: "93%", label: "Accuracy", desc: "Average accuracy in scientific studies on detecting emotional states from micro-expressions.", color: "text-persoly-blue" },
{ value: "478", label: "Facial Points", desc: "Deep real-time analysis of facial features.", color: "text-persoly-magenta" },
{ value: "36", label: "Studies", desc: "The number of quality studies that have proven the ability of algorithms to detect mental states.", color: "text-persoly-amber" },
{ value: "150", label: "Pages", desc: "The size of the premium personality report about your unique personality.", color: "text-persoly-green" }];

const testimonials = [
  { quote: "This assessment is extraordinary on an almost unbelievable scale. Suddenly, something comes along and tells you what your abilities are... It's both delightful and deeply shaking. But it is absolutely worth it.", name: "Rabbi Yosef Duar", role: "Responder at Akshiva" },
  { quote: "Even if someone were to spend ten years in therapy, they would not uncover what the assessment is able to reveal.", name: "Michael Wint", role: "Career Consultant (30 years exp)" },
  { quote: "The assessment is 101% accurate.", name: "Rabbi Aviel Neria", role: "Senior Marriage Counselor" },
  { quote: "The assessment is deeply impressive.", name: "Rabbi Eliyahu Meir Feivelson", role: "Rosh Yeshiva" },
  { quote: "Unbelievable! It almost feels as if it was written with Ruach HaKodesh.", name: "Rabbi Yechiel Pleskin", role: "Chairman of Shtulim" },
];

const steps = [
{ icon: Camera, title: "Open Your Camera", desc: "Open the camera on your computer or phone and answer the questions on the screen." },
{ icon: Cpu, title: "Our algorithm scans", desc: "Our system scans your micro-expressions and performs thousands of calculations to identify deep personality patterns." },
{ icon: FileText, title: "Get Your Results", desc: "You receive a detailed personality analysis that will surprise you." }];


const areas = [
{ icon: Target, title: "Potential Analysis", desc: "Understand your abilities and talents more deeply and discover what may be preventing you from reaching your full potential.", color: "border-persoly-amber", iconColor: "text-persoly-amber", bg: "bg-persoly-amber/5" },
{ icon: Heart, title: "Fulfillment Analysis", desc: "Understand your deepest desires and what will truly give you a sense of fulfillment.", color: "border-persoly-magenta", iconColor: "text-persoly-magenta", bg: "bg-persoly-magenta/5" },
{ icon: Users, title: "Relationship Analysis", desc: "Gain deeper insight into your relationships and learn how to navigate their challenges.", color: "border-persoly-blue", iconColor: "text-persoly-blue", bg: "bg-persoly-blue/5" },
{ icon: Baby, title: "Children Analysis", desc: "Assessments designed to uncover emotional, educational, and learning challenges in children — along with tailored strategies to address them.", color: "border-persoly-green", iconColor: "text-persoly-green", bg: "bg-persoly-green/5" },
{ icon: UserCheck, title: "Recruitment Accuracy", desc: "Gain deep insight into candidates to determine whether they are the right fit for the role and your organization.", color: "border-persoly-blue", iconColor: "text-persoly-blue", bg: "bg-persoly-blue/5" },
{ icon: Handshake, title: "Partnership Assessment", desc: "Evaluate the reliability and compatibility of potential partners, investors, and key business collaborators.", color: "border-persoly-amber", iconColor: "text-persoly-amber", bg: "bg-persoly-amber/5" }];


const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-hero">
        {/* Decorative circles */}
        <div className="circle-decoration w-[500px] h-[500px] bg-persoly-blue top-[-100px] right-[-100px]" />
        <div className="circle-decoration w-[400px] h-[400px] bg-persoly-magenta bottom-[-50px] left-[-80px]" />
        <div className="circle-decoration w-[300px] h-[300px] bg-persoly-amber top-[30%] right-[20%]" />

        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="space-y-6 max-w-xl">
            
            <motion.p variants={fadeUp} custom={0} className="text-base md:text-lg font-semibold uppercase tracking-widest text-persoly-blue">OBJECTIVE PERSONALITY DIAGNOSTICS
            </motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              "It's so incredible to finally be{" "}
              <span className="text-gradient">understood.</span>"
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-lg text-muted-foreground leading-relaxed">
              The next generation of personality diagnostics powered by AI algorithms that give you an "astonishingly accurate" description of who you are and why you do the things you do.
            </motion.p>
            <motion.div variants={fadeUp} custom={3}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
                
                Take the Assessment <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex justify-center items-center">
            <FaceMeshCanvas />
          </motion.div>
        </div>
      </section>

      {/* PRECISION STATS */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="text-center mb-14">
            
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              The Numbers Behind the Revolution
            </motion.h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto">
            {stats.map((stat, i) =>
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="text-center p-6 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-shadow">
              
                <div className={`font-heading text-4xl md:text-5xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="font-heading font-semibold mt-2 text-foreground">{stat.label}</div>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{stat.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-10 md:py-16 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="relative min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 30, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.92 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative p-12 md:p-20 rounded-3xl bg-card border border-border/40 shadow-2xl text-center w-full"
              >
                {/* Large decorative quote marks */}
                <div className="absolute top-6 left-8 text-8xl md:text-9xl font-serif text-persoly-amber/10 leading-none select-none">"</div>
                <div className="absolute bottom-6 right-8 text-8xl md:text-9xl font-serif text-persoly-amber/10 leading-none select-none rotate-180">"</div>
                
                <Quote className="mx-auto text-persoly-amber/50 mb-8" size={56} />
                <p className="text-xl md:text-3xl lg:text-4xl text-foreground italic leading-relaxed font-medium max-w-3xl mx-auto">
                  "{testimonials[currentTestimonial].quote}"
                </p>
                <div className="mt-10 pt-6 border-t border-border/40 inline-flex flex-col items-center">
                  <div className="font-heading font-bold text-xl md:text-2xl text-foreground">{testimonials[currentTestimonial].name}</div>
                  <div className="text-base text-muted-foreground mt-2">{testimonials[currentTestimonial].role}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentTestimonial(i)}
                className={`rounded-full transition-all duration-400 ${i === currentTestimonial ? "w-10 h-3 bg-persoly-amber" : "w-3 h-3 bg-border hover:bg-muted-foreground/40"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 md:py-28 bg-gradient-subtle">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14">
            
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              How It Works
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground mt-3 max-w-lg mx-auto">
              Three simple steps to a deep understanding of yourself.
            </motion.p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) =>
            <motion.div
              key={step.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="text-center space-y-4">
              
                <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <step.icon className="text-primary" size={28} />
                </div>
                <div className="font-heading text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Step {i + 1}
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* SCIENTIFIC RESEARCH */}
      <section className="py-20 md:py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-persoly-green/5 via-transparent to-transparent" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div variants={fadeUp} className="mx-auto w-16 h-16 rounded-2xl bg-persoly-green/10 flex items-center justify-center mb-8">
              <FlaskConical className="text-persoly-green" size={32} />
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-5xl font-bold text-foreground">
              Scientific Research — <span className="text-persoly-green">93% Accuracy</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mt-6 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              "36 studies conducted between 2021–2025 demonstrate that machine learning algorithms can diagnose mental health conditions and personality traits through facial micro-expressions with an average accuracy rate of 93%."
            </motion.p>
            <motion.p variants={fadeUp} custom={3} className="text-sm text-muted-foreground/70 mt-6">
              Source: BMC Psychiatry — A leading international journal in the field of psychiatry.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* AREAS OF ANALYSIS */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Areas of Analysis
            </motion.h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {areas.map((area, i) =>
            <motion.div
              key={area.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className={`p-8 md:p-10 rounded-2xl border ${area.color} ${area.bg} hover:shadow-lg transition-shadow min-h-[200px] flex flex-col justify-center`}>
                <area.icon className={area.iconColor} size={36} />
                <h3 className="font-heading text-xl font-semibold mt-4 text-foreground">{area.title}</h3>
                <p className="text-base text-muted-foreground mt-3 leading-relaxed">{area.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* PRIVACY */}
      <section className="py-20 md:py-28 bg-gradient-subtle">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-2xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeUp} className="mx-auto w-16 h-16 rounded-full bg-persoly-green/10 flex items-center justify-center mb-6">
              <Lock className="text-persoly-green" size={28} />
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Your Privacy is Our Priority
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mt-4 leading-relaxed">
              We use advanced encryption to protect your data. Your video is owned exclusively by you and is never accessed by any human in our team. You can delete your data at any time.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cta opacity-[0.06]" />
        <div className="circle-decoration w-[600px] h-[600px] bg-persoly-blue top-[-200px] left-[-200px]" />
        <div className="circle-decoration w-[400px] h-[400px] bg-persoly-magenta bottom-[-150px] right-[-100px]" />

        <div className="container mx-auto px-4 md:px-8 text-center relative z-10 max-w-2xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Curious to see how accurate we are about you?
            </motion.h2>
            <motion.div variants={fadeUp} custom={1} className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-gradient-cta text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity shadow-xl">
                
                Take the Test <Sparkles size={20} />
              </Link>
            </motion.div>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mt-6 text-sm">
              Are you ready to discover yourself more deeply than ever before?
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>);

};

export default Index;
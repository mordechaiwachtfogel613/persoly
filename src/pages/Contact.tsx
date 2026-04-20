import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const Contact = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }

    const existing = JSON.parse(localStorage.getItem("persoly_submissions") || "[]");
    existing.push({ email: email.trim(), message: message.trim(), date: new Date().toISOString() });
    localStorage.setItem("persoly_submissions", JSON.stringify(existing));

    setSubmitted(true);
    setEmail("");
    setMessage("");
  };

  return (
    <div className="overflow-hidden">
      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div className="circle-decoration w-[500px] h-[500px] bg-persoly-blue top-[-120px] right-[-100px]" />
        <div className="circle-decoration w-[400px] h-[400px] bg-persoly-magenta bottom-[-80px] left-[-80px]" />

        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-lg py-20">
          <motion.div initial="hidden" animate="visible">
            <motion.h1 variants={fadeUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center">
              Get in Touch
            </motion.h1>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground mt-3 text-center">
              Have a question or interested in a partnership? We'd love to hear from you.
            </motion.p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 text-center space-y-4"
              >
                <CheckCircle className="mx-auto text-persoly-green" size={48} />
                <h2 className="font-heading text-xl font-semibold text-foreground">Message Sent!</h2>
                <p className="text-muted-foreground text-sm">Thank you for reaching out. We'll get back to you soon.</p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <motion.form
                variants={fadeUp}
                custom={2}
                onSubmit={handleSubmit}
                className="mt-10 space-y-5"
              >
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="w-full gap-2">
                  Send Message <Send size={16} />
                </Button>
              </motion.form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

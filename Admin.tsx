import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trash2, Inbox, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const ADMIN_PASSWORD = "persoly2024";

interface Submission {
  email: string;
  message: string;
  date: string;
}

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (authenticated) {
      setSubmissions(JSON.parse(localStorage.getItem("persoly_submissions") || "[]"));
    }
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
    } else {
      toast({ title: "Incorrect password", variant: "destructive" });
    }
  };

  const handleDeleteSubmission = (index: number) => {
    const updated = submissions.filter((_, i) => i !== index);
    setSubmissions(updated);
    localStorage.setItem("persoly_submissions", JSON.stringify(updated));
  };

  const handleClearAll = () => {
    setSubmissions([]);
    localStorage.removeItem("persoly_submissions");
    toast({ title: "All submissions cleared" });
  };

  if (!authenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm space-y-6"
        >
          <div className="text-center">
            <h1 className="font-heading text-2xl font-bold text-foreground">Admin Access</h1>
            <p className="text-sm text-muted-foreground mt-1">Enter the admin password.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">Sign In</Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="flex items-center gap-2 mb-8 border-b border-border pb-4">
          <MessageSquare size={16} />
          <h2 className="font-heading text-xl font-bold text-foreground">Submissions ({submissions.length})</h2>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-xl font-bold text-foreground">Contact Submissions</h2>
          {submissions.length > 0 && (
            <Button variant="destructive" size="sm" onClick={handleClearAll}>Clear All</Button>
          )}
        </div>
        {submissions.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Inbox className="mx-auto mb-4" size={48} />
            <p>No submissions yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl bg-card border border-border/50 flex gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-semibold text-foreground text-sm truncate">{s.email}</span>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {new Date(s.date).toLocaleDateString()} {new Date(s.date).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{s.message}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleDeleteSubmission(i)} className="shrink-0 text-muted-foreground hover:text-destructive">
                  <Trash2 size={16} />
                </Button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;

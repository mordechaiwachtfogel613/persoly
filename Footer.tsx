import { Link } from "react-router-dom";
import persolyLogo from "@/assets/persoly-logo.png";

const Footer = () => (
  <footer className="border-t border-border bg-muted/30 py-12">
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img src={persolyLogo} alt="Persoly" className="h-8 w-8 object-contain" />
            <span className="font-heading text-lg font-bold">Persoly</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Advanced Personality Assessments powered by AI micro-expression analysis.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3 text-sm">Navigation</h4>
          <div className="space-y-2">
            <Link to="/" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
            
            <Link to="/solutions" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Business Solutions</Link>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3 text-sm">Assessments</h4>
          <div className="space-y-2">
            <span className="block text-sm text-muted-foreground">Potential Analysis</span>
            <span className="block text-sm text-muted-foreground">Fulfillment Analysis</span>
            <span className="block text-sm text-muted-foreground">Relationship Analysis</span>
            <span className="block text-sm text-muted-foreground">Children Analysis</span>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-3 text-sm">Trust & Ethics</h4>
          <div className="space-y-2">
            <span className="block text-sm text-muted-foreground">Data Privacy</span>
            <span className="block text-sm text-muted-foreground">Scientific Validation</span>
            <span className="block text-sm text-muted-foreground">Ethical AI</span>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Persoly. All rights reserved.</span>
        <Link to="/admin" className="text-muted-foreground/50 hover:text-muted-foreground transition-colors">
          Admin
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;

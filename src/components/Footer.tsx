import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Mohammed Yaseen Ron</span>
      <a href="https://github.com/MohammedYaseenRon">GitHub</a>
      <a href="https://www.linkedin.com/in/yaseen-ron/">LinkedIn</a>
      <a href="https://x.com/YaseenRon">X</a>
      <a href="#home" aria-label="Back to top"><ArrowUp size={20}/></a>
    </footer>
  );
}

import { ExternalLink } from "lucide-react";

export const LinkExternal = ({ link, text, className = "", ...props }) => (
  <a href={link} target="_blank" className={`text-primary hover:underline ${className ?? ""}`} {...props}>
    <span className="mr-0.5">{text}</span>
    <ExternalLink className="size-4 inline" />
  </a>
);

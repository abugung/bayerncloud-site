export const LinkMail = ({ text = "bayerncloud@bayern.info" }) => {
  return (
    <a href={`mailto:${text}`} className="text-primary hover:underline">
      {text}
    </a>
  );
};

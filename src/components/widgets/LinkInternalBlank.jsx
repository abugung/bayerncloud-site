export const LinkInternalBlank = ({ link, text }) => (
  <>
    <a href={link} className="mr-0.5 text-primary hover:underline" target="_blank">
      {text}
    </a>
  </>
);

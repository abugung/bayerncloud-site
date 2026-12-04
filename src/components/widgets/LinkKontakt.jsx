export const LinkKontakt = ({  text }) => {
  return (
    <a href={`/kontakt`} className="text-primary hover:underline">
      {text}
    </a>
  );
};

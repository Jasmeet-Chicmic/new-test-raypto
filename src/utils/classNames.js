const classNames = (...tokens) =>
  tokens
    .flat()
    .filter(Boolean)
    .join(" ");

export default classNames;



type BrandMarkProps = {
  className?: string;
};

/** The LA monogram. Same geometry as `src/app/icon.svg`. */
const BrandMark = ({ className }: BrandMarkProps) => {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" className="fill-brand" />
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        d="M6 12H15V43H22V52H6ZM38.35 12H47.65L58 52H48.7L47.15 46H38.85L37.3 52H28ZM43 29.96L40.4 40H45.6Z"
      />
    </svg>
  );
};

export default BrandMark;

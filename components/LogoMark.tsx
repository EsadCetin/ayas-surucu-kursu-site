import Link from "next/link";

export default function LogoMark() {
  return (
    <Link
      href="/"
      aria-label="Ayaş Sürücü Kursu ana sayfası"
      className="ayas-brand"
    >
      <svg viewBox="0 0 178 52" width="178" height="52" aria-hidden="true">
        <g fill="#102844">
          <path d="M1 49 24 5Q25 3 28 3H39L18 49Z" />
          <path fill="#334e68" d="M28 3H39L49 49H36Z" />
          <path fill="#c4984a" d="M2 49C12 26 28 23 56 18 41 31 24 26 2 49Z" />
        </g>
        <g
          transform="translate(64 5) skewX(-11)"
          fill="#102844"
          fillRule="evenodd"
        >
          <path d="M0 26 10 0H21L31 26H22L20.5 21H10L8 26ZM12 15H18.5L15.3 5.5Z" />
          <path d="M24 0H33L39 10 45 0H54L43 17V26H35V17Z" />
          <path
            transform="translate(47)"
            d="M0 26 10 0H21L31 26H22L20.5 21H10L8 26ZM12 15H18.5L15.3 5.5Z"
          />
          <path d="M106 0 104 6H89Q86 6 86 8T89 10H98Q106 10 106 17.5T97 26H79L81 20H95Q98 20 98 18T95 16H87Q78 16 78 8T88 0Z" />
          <path d="M89 27H96L92 31H86Z" />
        </g>
        <text
          x="59"
          y="48"
          textLength="109"
          lengthAdjust="spacingAndGlyphs"
          fontFamily="Manrope Variable,Arial,sans-serif"
          fontWeight="800"
          fontSize="11"
          letterSpacing="1.15"
          fill="#223d55"
        >
          SÜRÜCÜ KURSU
        </text>
      </svg>
    </Link>
  );
}

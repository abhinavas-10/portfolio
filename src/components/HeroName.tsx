// Scalable lettering keeps the spacing around the silhouette independent of font loading.
const capitalA =
  "M0 100V97Q11 96 17 83L57 0H66L108 86Q113 97 123 97V100H66V97Q85 97 79 84L71 67H31L24 83Q18 97 39 97V100ZM34 61H68L51 25Z";
export function HeroName() {
  return (
    <h1 className="hero-name">
      <span className="sr-only">Abhinav A S</span>
      <svg
        className="hero-first"
        aria-hidden="true"
        viewBox="0 0 740 102"
        fill="currentColor"
        fillRule="evenodd"
        preserveAspectRatio="none"
      >
        <g className="hero-leading">
          <path d={capitalA} />
          <path
            transform="translate(107)"
            d="M0 0H59C92 0 104 10 104 24C104 37 91 44 72 47C95 49 110 57 110 73C110 91 92 100 62 100H0V97C13 97 16 94 16 84V16C16 6 13 3 0 3ZM43 6V45H53C69 45 76 38 76 24C76 11 69 5 54 5ZM43 50V84Q43 95 55 95C73 95 81 88 81 73C81 56 71 50 53 50Z"
          />
          <path
            transform="translate(213)"
            d="M0 0H57V3Q43 3 43 16V45H81V16Q81 3 67 3V0H124V3Q108 3 108 16V84Q108 97 124 97V100H67V97Q81 97 81 84V51H43V84Q43 97 57 97V100H0V97Q16 97 16 84V16Q16 3 0 3Z"
          />
          <path
            transform="translate(333)"
            d="M0 0H59V3Q43 3 43 16V84Q43 97 59 97V100H0V97Q16 97 16 84V16Q16 3 0 3Z"
          />
        </g>
        <path
          transform="translate(388)"
          d="M0 0H41L99 62V21Q99 3 80 3V0H123V3Q106 3 106 21V101H98L24 22V80Q24 97 44 97V100H0V97Q17 97 17 80V15Q10 4 0 3Z"
        />
        <path transform="translate(498)" d={capitalA} />
        <path
          transform="translate(614)"
          d="M0 0H62V3Q43 3 49 16L76 73L102 17Q108 3 86 3V0H126V3Q116 4 109 18L69 101H60L18 15Q13 3 0 3Z"
        />
      </svg>
      <svg
        className="hero-initials"
        aria-hidden="true"
        viewBox="0 0 331 106"
        fill="currentColor"
        fillRule="evenodd"
        preserveAspectRatio="none"
      >
        <path transform="translate(0 3)" d={capitalA} />
        <path
          transform="translate(242 3)"
          d="M79 0V32H75C71 15 59 3 40 3C26 3 19 9 19 17C19 27 31 31 51 37C76 45 89 53 89 70C89 90 72 102 46 102C29 102 18 96 12 96Q6 96 5 101H1V64H5C10 87 26 97 46 97C60 97 69 91 69 81C69 72 62 68 37 60C12 52 1 44 1 28C1 9 18 -2 40 -2C54 -2 64 3 70 3Q74 3 75 0Z"
        />
      </svg>
    </h1>
  );
}

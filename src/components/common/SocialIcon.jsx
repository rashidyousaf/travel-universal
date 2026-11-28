const paths = {
  facebook:
    "M14 21v-8h3l.5-4H14V7c0-1 .4-2 2-2h2V1.5A23 23 0 0 0 15 1c-3 0-5 2-5 5v3H7v4h3v8z",
  instagram:
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z",
  youtube:
    "M21.5 6.5a3 3 0 0 0-2-2C17.5 4 12 4 12 4s-5.5 0-7.5.5a3 3 0 0 0-2 2A31 31 0 0 0 2 12a31 31 0 0 0 .5 5.5 3 3 0 0 0 2 2C6.5 20 12 20 12 20s5.5 0 7.5-.5a3 3 0 0 0 2-2A31 31 0 0 0 22 12a31 31 0 0 0-.5-5.5zM10 16V8l7 4z",
  linkedin:
    "M3 3h4v4H3zm0 6h4v12H3zm6 0h4v2c1-2 7-4 8 3v7h-4v-6c0-3-4-3-4 0v6H9z",
  tiktok: "M14 2h4c0 3 2 5 5 5v4c-2 0-4-1-5-2v8a6 6 0 1 1-6-6v4a2 2 0 1 0 2 2z",
};
export default function SocialIcon({ name }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path fillRule="evenodd" d={paths[name] || paths.facebook} />
    </svg>
  );
}

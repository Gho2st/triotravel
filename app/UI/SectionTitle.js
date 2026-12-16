// Nagłówek sekcji na podstronach (cennik, program, terminy, FAQ…)
export default function SectionTitle({ children, id, className = "" }) {
  return (
    <h2
      id={id}
      className={`text-2xl md:text-3xl font-bold text-customBlue text-center text-balance ${className}`}
    >
      {children}
    </h2>
  );
}

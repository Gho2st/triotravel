export default function LineHeader({ text }) {
  return (
    <div className="flex items-center justify-center gap-6 md:gap-10">
      <div className="h-1 min-w-6 flex-1 rounded-full bg-customBlue"></div>
      <h2 className="max-w-[80%] uppercase text-customBlue text-2xl xl:text-3xl 2xl:text-4xl text-center text-balance font-bold">
        {text}
      </h2>
      <div className="h-1 min-w-6 flex-1 rounded-full bg-customBlue"></div>
    </div>
  );
}

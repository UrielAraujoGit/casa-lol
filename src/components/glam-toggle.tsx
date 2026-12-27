function GlamToggleComponent({
  on,
  random,
  color,
  onToggle,
  disabled,
}: {
  on: boolean;
  random: boolean;
  color: string;
  onToggle: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onToggle}
      disabled={disabled}
      aria-label={on ? (random ? "Random colors" : "Turn off") : "Turn on"}
      className={`relative w-11 h-6 rounded-full shrink-0 active:scale-95 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
        on && !random
          ? "bg-gradient-to-br from-lol-pink to-lol-purple"
          : on && random
          ? ""
          : "border border-solid border-white/10 bg-white/10 "
      } ${disabled ? "opacity-50" : ""} `}
      style={{
        boxShadow: on ? `0 0 14px 3px ${color}55` : "none",
      }}
    >
      {on && random && (
        <span className="absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute left-1/2 top-1/2 aspect-square w-[150%] -translate-1/2 bg-conic/[in_hsl_longer_hue] from-red-500 to-red-500 motion-safe:animate-[spin_4s_linear_infinite]" />
        </span>
      )}
      <p
        className={`flex text-xs items-center justify-center rounded-full w-4 h-4 transition-[left] duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] top-0.75 absolute  ${
          on ? "left-6" : "left-1 ring-1 ring-white/10"
        }`}
      >
        {on ? "✦" : ""}
      </p>
    </button>
  );
}
export default GlamToggleComponent;

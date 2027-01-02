type SimpleIcon = {
  path: string;
};

type TechIconProps = {
  icon: SimpleIcon;
  size?: number;
  className?: string;
};

export default function TechIcon({
  icon,
  size = 24,
  className,
}: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}

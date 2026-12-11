import iconColor from "@/assets/brand/icon-color.webp";

export default function LogoMark({ className }) {
  return (
    <img
      src={iconColor}
      alt="Pro Agent VA Services"
      width="256"
      height="256"
      draggable={false}
      className={`object-contain ${className || ""}`}
    />
  );
}

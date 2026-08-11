const ICON_URL =
"https://media.base44.com/images/public/6a736b2c04eac33792459149/f3db9f62f_ProAgentVA-Logo7.png";

export default function LogoMark({ className, blend = true }) {
  return (
    <img src="https://media.base44.com/images/public/6a736b2c04eac33792459149/f3db9f62f_ProAgentVA-Logo7.png"

    alt="Pro Agent VA Services"
    draggable={false}
    className={`object-contain rounded ${className || ""}`}
    style={blend ? { mixBlendMode: "screen" } : undefined} />);


}
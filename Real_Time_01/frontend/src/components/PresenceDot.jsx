export default function PresenceDot({ online }) {
  return <span className={online ? "dot dot-online" : "dot dot-offline"} title={online ? "Online" : "Offline"} />;
}

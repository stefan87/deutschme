import { FaCrown } from "react-icons/fa6";

export default function PremiumBadge() {
  return (
    <span className="dm-premium-badge" aria-hidden="true">
      <span><FaCrown /></span>
      <span>Premium</span>
    </span>
  );
}

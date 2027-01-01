import StudioIcon from "./StudioIcon";

export default function Arrow({ diagonal = false }) {
  return <StudioIcon name={diagonal ? "diagonal" : "arrow"} className="arrow" />;
}

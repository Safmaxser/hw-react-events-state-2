export default function IconSwitch({ icon, onSwitch }) {
  return (
    <button className="button-icon" onClick={onSwitch}>
      <span className="material-icons">
        {icon}
      </span>
    </button>   
  );
}
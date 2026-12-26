import "./AvatarGroup.css";

const PEOPLE = [
  { name: "Amina", color: "#2b3fd6" },
  { name: "Brian", color: "#c92a5b" },
  { name: "Chebet", color: "#087f5b" },
  { name: "David", color: "#8a4b00" },
  { name: "Esther", color: "#6b32b8" },
];

export default function AvatarGroup() {
  return (
    <ul className="avatars">
      {PEOPLE.map(({ name, color }) => (
        <li key={name}>
          <button className="avatar" style={{ background: color }} aria-label={name}>
            {name[0]}
          </button>
          <span className="avatar-tip" aria-hidden="true">{name}</span>
        </li>
      ))}
    </ul>
  );
}
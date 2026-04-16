export const ToggleSwitch = ({ checked, onChange }) => (
  <label style={{ position: "relative", display: "inline-block", width: 36, height: 20 }}>
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      style={{ opacity: 0, width: 0, height: 0 }}
    />
    <span
      style={{
        position: "absolute",
        inset: 0,
        background: checked ? "#4f46e5" : "rgba(0,0,0,0.2)",
        borderRadius: 20,
        cursor: "pointer",
        transition: "background 0.2s",
      }}
    >
      <span
        style={{
          position: "absolute",
          width: 14,
          height: 14,
          left: checked ? 19 : 3,
          top: 3,
          background: "#fff",
          borderRadius: "50%",
          transition: "left 0.2s",
        }}
      />
    </span>
  </label>
);

export default ToggleSwitch;
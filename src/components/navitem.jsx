import {Icon} from "./icon";
import { icons } from "../utils/resources";
import { NavLink } from "react-router-dom";

export function NavItem({ item, isActive, isCollapsed, onClick }) {
  return (

    <NavLink
      to={item.path}
      title={isCollapsed ? item.label : undefined}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        width: "100%",
        padding: isCollapsed ? "10px 0" : "10px 14px",
        justifyContent: isCollapsed ? "center" : "flex-start",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        transition: "all 0.2s ease",
        position: "relative",
        background: isActive
          ? "linear-gradient(135deg, #6C63FF22, #6C63FF11)"
          : "transparent",
        color: isActive ? "#6C63FF" : "#94A3B8",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "14px",
        fontWeight: isActive ? "600" : "400",
        letterSpacing: "0.01em",
        textDecoration: "none",
      }}
      onMouseEnter={e => {
        if (!isActive) e.currentTarget.style.background = "#ffffff08";
        if (!isActive) e.currentTarget.style.color = "#CBD5E1";
      }}
      onMouseLeave={e => {
        if (!isActive) e.currentTarget.style.background = "transparent";
        if (!isActive) e.currentTarget.style.color = "#94A3B8";
      }}
    >
      {/* Active indicator */}
      {isActive && (
        <span style={{
          position: "absolute",
          left: 0,
          top: "50%",
          transform: "translateY(-50%)",
          width: "3px",
          height: "60%",
          borderRadius: "0 3px 3px 0",
          background: "#6C63FF",
        }} />
      )}

      <span style={{ flexShrink: 0, opacity: isActive ? 1 : 0.7 }}>
        <Icon d={icons[item.icon]} size={18} />
      </span>

      {!isCollapsed && (
        <>
          <span style={{ flex: 1, textAlign: "left" }}>{item.label}</span>
          {item.badge !== null && (
            <span style={{
              fontSize: "11px",
              fontWeight: "700",
              padding: "2px 7px",
              borderRadius: "20px",
              background: typeof item.badge === "number" ? "#6C63FF33" : "#10B98133",
              color: typeof item.badge === "number" ? "#818CF8" : "#34D399",
              letterSpacing: "0.02em",
            }}>
              {item.badge}
            </span>
          )}
        </>
      )}

      {/* Collapsed badge dot */}
      {isCollapsed && item.badge !== null && (
        <span style={{
          position: "absolute",
          top: "6px",
          right: "6px",
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: typeof item.badge === "number" ? "#6C63FF" : "#10B981",
          border: "2px solid #0F172A",
        }} />
      )}
    </NavLink>
  );
}

export default NavItem;

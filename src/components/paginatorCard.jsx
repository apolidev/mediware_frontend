import { useState } from "react";

const statusConfig = {
  active: {
    label: "Active",
    dot: "#639922",
    badge: { bg: "#EAF3DE", color: "#3B6D11" },
  },
  pending: {
    label: "Pending",
    dot: "#BA7517",
    badge: { bg: "#FAEEDA", color: "#854F0B" },
  },
  suspended: {
    label: "Suspended",
    dot: "#E24B4A",
    badge: { bg: "#FCEBEB", color: "#A32D2D" },
  },
  inactive: {
    label: "Inactive",
    dot: "#888780",
    badge: { bg: "#F1EFE8", color: "#5F5E5A" },
  },
};
 
function StatusBadge({ status }) {
  const config = statusConfig[status];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        fontSize: 11,
        fontWeight: 500,
        padding: "3px 10px",
        borderRadius: 999,
        background: config.badge.bg,
        color: config.badge.color,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: config.dot,
          flexShrink: 0,
        }}
      />
      {config.label}
    </span>
  );
}
 
function InfoRow({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 13,
        padding: "3px 0",
      }}
    >
      <span style={{ color: "#888780" }}>{label}</span>
      <span style={{ fontWeight: 500, fontSize: label === "Email" ? 12 : 13 }}>
        {value}
      </span>
    </div>
  );
}
 
export default function PaginatorCard({user}) {
  const [hovered, setHovered] = useState(false);
 console.log({user});
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#08111e",
        border: hovered ? "0.5px solid #b4b2a9" : "0.5px solid #d3d1c7",
        borderRadius: 16,
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        transition: "box-shadow 0.2s ease, border-color 0.2s ease",
        boxShadow: hovered
          ? "0 4px 20px rgba(0,0,0,0.07)"
          : "0 1px 4px rgba(0,0,0,0.03)",
        cursor: "default",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: "50%",
            background: "#d7bd7a",
            color: "#5f5e5a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          {user.iduserdto}
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 500 }}>
            {user.namedbdto} {user.lastnamedbdto}
          </p>
          <p style={{ margin: 0, fontSize: 12, color: "#888780" }}>
            {user.roledto}
          </p>
        </div>
      </div>
 
      {/* Divider */}
      <hr
        style={{
          border: "none",
          borderTop: "0.5px solid #d3d1c7",
          margin: 0,
        }}
      />
 
      {/* Info rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <InfoRow label="Email" value={user.maildbdto} />
        <InfoRow label="Location" value={user.statedto} />
        <InfoRow label="Creation" value={user.creationpersondto} />
      </div>
 
      {/* Divider */}
      <hr
        style={{
          border: "none",
          borderTop: "0.5px solid #d3d1c7",
          margin: 0,
        }}
      />
 
      {/* Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <StatusBadge status={user.statusdbdto === true ? "active" : "inactive"} />
        {/*<span
          style={{
            fontSize: 11,
            fontWeight: 500,
            padding: "3px 9px",
            borderRadius: 8,
            background: "#f1efe8",
            color: "#5f5e5a",
            border: "0.5px solid #d3d1c7",
          }}
        >
          {user.plan}
        </span>*/}
      </div>
 
    </div>
  );
}
 

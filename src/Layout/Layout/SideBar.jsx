import { icons, iconBtnStyle } from "../../utils/resources";
import { NavSections } from "./NavSection";
import { Icon } from "../../components/icon";
import { NavItem } from "../../components/navitem";
import {  useNavigate } from 'react-router-dom';

export function Sidebar({ isOpen, isCollapsed, onToggleCollapse, onClose, activeItem, onNavClick, isMobile }) {
  const sidebarWidth = isCollapsed && !isMobile ? 68 : 240;
  const Navigate = useNavigate();
  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(4px)",
            zIndex: 40,
            transition: "opacity 0.3s",
          }}
        />
      )}

      <aside
        style={{
          position: isMobile ? "fixed" : "sticky",
          top: 0,
          left: 0,
          height: "100vh",
          width: `${sidebarWidth}px`,
          background: "linear-gradient(180deg, #0F172A 0%, #0D1526 100%)",
          borderRight: "1px solid #ffffff0a",
          display: "flex",
          flexDirection: "column",
          zIndex: 50,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: isMobile ? (isOpen ? "translateX(0)" : "translateX(-100%)") : "translateX(0)",
          boxShadow: isMobile && isOpen ? "4px 0 40px rgba(0,0,0,0.5)" : "none",
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div style={{
          padding: isCollapsed && !isMobile ? "20px 0" : "20px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: isCollapsed && !isMobile ? "center" : "space-between",
          borderBottom: "1px solid #ffffff08",
          minHeight: "68px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #0657ed, #004ef5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: "0 4px 12px #0084ff44",
            }}>
              <span style={{ color: "white", fontWeight: "800", fontSize: "15px", fontFamily: "monospace" }}>M</span>
            </div>
            {(!isCollapsed || isMobile) && (
              <span style={{
                color: "#F1F5F9",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: "700",
                fontSize: "17px",
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
              }}>
                Medi<span style={{ color: "#0537ff" }}>Ware</span>
              </span>
            )}
          </div>

          {/* Close on mobile / collapse on desktop */}
          {isMobile ? (
            <button onClick={onClose} style={iconBtnStyle}>
              <Icon d={icons.close} size={18} />
            </button>
          ) : (
            <button onClick={onToggleCollapse} style={iconBtnStyle} title={isCollapsed ? "Expand" : "Collapse"}>
              <span style={{
                display: "block",
                transition: "transform 0.3s",
                transform: isCollapsed ? "rotate(180deg)" : "rotate(0deg)",
              }}>
                <Icon d={icons.chevron} size={16} />
              </span>
            </button>
          )}
        </div>

        {/*{/* Search - Uncomment if needed 
        {(!isCollapsed || isMobile) && (
          <div style={{ padding: "14px 16px 8px" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "#ffffff08",
              borderRadius: "8px",
              padding: "8px 12px",
              border: "1px solid #ffffff0a",
            }}>
              <Icon d={icons.search} size={14} />
              <input
                placeholder="Search..."
                style={{
                  background: "none",
                  border: "none",
                  outline: "none",
                  color: "#94A3B8",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  width: "100%",
                }}
              />
            </div>
          </div>
        )}*/}

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: "auto", padding: "8px 10px", scrollbarWidth: "none" }}>
          {NavSections.map((section) => (
            <div key={section.label} style={{ marginBottom: "8px" }}>
              {(!isCollapsed || isMobile) && (
                <p style={{
                  color: "#475569",
                  fontSize: "10px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "10px 14px 6px",
                  fontFamily: "'DM Sans', sans-serif",
                  margin: 0,
                }}>
                  {section.label}
                </p>
              )}
              {section.items.map((item) => (
                <NavItem
                  key={item.id}
                  item={item}
                  isActive={activeItem === item.id}
                  isCollapsed={isCollapsed && !isMobile}
                  onClick={(id) => { Navigate(id); if (isMobile) onClose(); }}
                />
              ))}
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div style={{
          padding: isCollapsed && !isMobile ? "14px 0" : "14px 16px",
          borderTop: "1px solid #ffffff08",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          justifyContent: isCollapsed && !isMobile ? "center" : "flex-start",
        }}>
          <div style={{
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #F59E0B, #EF4444)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontSize: "13px",
            fontWeight: "700",
            color: "white",
          }}>JD</div>

          {(!isCollapsed || isMobile) && (
            <>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, color: "#E2E8F0", fontSize: "13px", fontWeight: "600", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Jane Doe</p>
                <p style={{ margin: 0, color: "#475569", fontSize: "11px", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>jane@nexusui.io</p>
              </div>
              <button style={iconBtnStyle} title="Logout">
                <Icon d={icons.logout} size={15} />
              </button>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

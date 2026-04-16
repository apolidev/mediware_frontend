import React, { useState, useEffect, useCallback, Children } from "react";
import { icons, iconBtnStyle } from "../../utils/resources";
import { Sidebar } from "./SideBar";
import { Icon} from "../../components/icon";
import { CONTENT } from "./maincontentpanels";
import { NavItem } from "../../components/navitem";
import {StatCard} from "../../components/statcard";
import { Outlet } from "react-router-dom";



// ─── Hook: track window width ─────────────────────────────────────────────────
function useWindowWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);
  return width;
}


// ─── App ──────────────────────────────────────────────────────────────────────
export default function MainLayout({children}) {
  const width = useWindowWidth();
  const isMobile = width < 768;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  //const [activeItem, setActiveItem] = useState("dashboard");

  // Close sidebar on resize to desktop
  useEffect(() => {
    if (!isMobile) setSidebarOpen(false);
  }, [isMobile]);

  const handleNavClick = useCallback((id) => setActiveItem(id), []);
  

  return (
    <React.Fragment>
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #080E1A; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        background: "#080E1A",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        <Sidebar
          isOpen={sidebarOpen}
          isCollapsed={collapsed}
          onToggleCollapse={() => setCollapsed(c => !c)}
          onClose={() => setSidebarOpen(false)}
          onNavClick={handleNavClick}
          isMobile={isMobile}
        />

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>

          {/* Topbar */}
          <header style={{
            height: "68px",
            display: "flex",
            alignItems: "center",
            padding: "0 24px",
            borderBottom: "1px solid #ffffff08",
            gap: "16px",
            flexShrink: 0,
            background: "#080E1Aee",
            backdropFilter: "blur(12px)",
          }}>
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(true)}
                style={{ ...iconBtnStyle, color: "#94A3B8" }}
              >
                <Icon d={icons.menu} size={22} />
              </button>
            )}

            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, color: "#F1F5F9", fontWeight: "700", fontSize: "16px" }}></p>
              <p style={{ margin: 0, color: "#475569", fontSize: "12px" }}>March 2026</p>
            </div>

            <button style={{ ...iconBtnStyle, color: "#64748B", position: "relative" }}>
              <Icon d={icons.bell} size={20} />
              <span style={{
                position: "absolute", top: "4px", right: "4px",
                width: "8px", height: "8px", borderRadius: "50%",
                background: "#EF4444", border: "2px solid #080E1A",
              }} />
            </button>

            <div style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "linear-gradient(135deg, #F59E0B, #EF4444)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontSize: "13px", fontWeight: "700", cursor: "pointer",
            }}>JD</div>
          </header>

          {/* Content */}
          <main style={{ flex: 1, overflowY: "auto", padding: isMobile ? "20px 16px" : "32px 32px" }}>

            {/* Page header 
            <div style={{ marginBottom: "28px" }}>
              <h1 style={{
                margin: "0 0 6px",
                color: "#F1F5F9",
                fontSize: isMobile ? "22px" : "28px",
                fontWeight: "800",
                letterSpacing: "-0.03em",
              }}>
                {content.emoji} {content.title}
              </h1>
              <p style={{ margin: 0, color: "#64748B", fontSize: "14px" }}>{content.desc}</p>
            </div>*/}

            {/* Stats row 
            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
              gap: "14px",
              marginBottom: "24px",
            }}>
              <StatCard label="Revenue"  value="$84.2k" delta={12.4} />
              <StatCard label="Users"    value="3,291"  delta={8.1}  />
              <StatCard label="Sessions" value="51.8k"  delta={-2.3} />
              <StatCard label="Uptime"   value="99.9%"  delta={0.2}  />
            </div>*/}

            {/* Activity cards 
            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr",
              gap: "14px",
            }}>
              <div style={{
                background: "#ffffff05",
                border: "1px solid #ffffff0a",
                borderRadius: "14px",
                padding: "22px",
              }}>
                <p style={{ margin: "0 0 16px", color: "#94A3B8", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.08em" }}>Recent Activity</p>
                {["Deployed v2.4.1 to production", "Added 3 new team members", "Q1 report generated", "API rate limit updated", "Billing plan upgraded"].map((item, i) => (
                  <div key={i} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 0",
                    borderBottom: i < 4 ? "1px solid #ffffff06" : "none",
                  }}>
                    <div style={{
                      width: "8px", height: "8px", borderRadius: "50%",
                      background: ["#6C63FF", "#10B981", "#F59E0B", "#3B82F6", "#8B5CF6"][i],
                      flexShrink: 0,
                    }} />
                    <span style={{ color: "#94A3B8", fontSize: "13px", flex: 1 }}>{item}</span>
                    <span style={{ color: "#334155", fontSize: "11px" }}>{i + 1}h ago</span>
                  </div>
                ))}
              </div>

              <div style={{
                background: "#ffffff05",
                border: "1px solid #ffffff0a",
                borderRadius: "14px",
                padding: "22px",
              }}>
                <p style={{ margin: "0 0 16px", color: "#94A3B8", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.08em" }}>Quick Actions</p>
                {["New Project", "Invite Member", "View Reports", "Export Data"].map((label, i) => (
                  <button key={i} style={{
                    display: "block",
                    width: "100%",
                    padding: "11px 14px",
                    marginBottom: "8px",
                    background: "#ffffff06",
                    border: "1px solid #ffffff0a",
                    borderRadius: "9px",
                    color: "#94A3B8",
                    fontSize: "13px",
                    fontFamily: "'DM Sans', sans-serif",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#ffffff10"; e.currentTarget.style.color = "#E2E8F0"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#ffffff06"; e.currentTarget.style.color = "#94A3B8"; }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>*/}
            
              <Outlet />
            
            
          </main>
        </div>
      </div>
    </React.Fragment>
  );
}
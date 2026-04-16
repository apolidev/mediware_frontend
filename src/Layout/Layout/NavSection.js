export const NavSections = [
  {
    label: "Administration",
    items: [
      { id: "prescription", path: "/prescription", label: "Recetas",  icon: "prescriptions",  badge: null },
      { id: "appointment", path: "/appointment", label: "Citas",  icon: "Appointmet",  badge: null },
      { id: "bills", path: "/bills",  label: "Facturas",   icon: "bills",   badge: null },
      { id: "insurance", path: "/insurance",  label: "Seguros",   icon: "insurance",   badge: null },
      { id: "reports", path: "/reports",  label: "Reportes",   icon: "report",   badge: null },
    ],
  },
  {
    label: "Pacientes",
    items: [
      { id: "patient", path: "/patient",     label: "Paciente",     icon: "patient",     badge: null },
      { id: "medicalhistory", path: "/medical-history", label: "Historial medico", icon: "medical", badge: null },
    ],
  },
  {
    label: "Configuraciones",
    items: [
      { id: "user-profile", path: "/user-profile", label: "Perfil de usuario", icon: "profile", badge: null },
      { id: "user-settings", path: "/user-settings", label: "Configuraciones", icon: "settings", badge: null },
    ],
  },
];


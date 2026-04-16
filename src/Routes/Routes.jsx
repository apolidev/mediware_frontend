import Home from '../Pages/Home/Home'
import Appointment from "../Pages/Appointment/Appointment";
import Insurance from "../Pages/Insurance/Insurance";
import UserSettings from "../Pages/Configurations/UserSettings";
import LoginPage from '../Pages/Login/Login';
import Bills from '../Pages/Bills/Bills';
import Prescription from '../Pages/Prescription/Prescription';
import Reports from '../Pages/Report/Reports';
import Patient from '../Pages/Patient/Patient';
import MedicHistorial from '../Pages/Historial/MedicHistorial';
import UserProfile from '../Pages/UserProfile/UserProfile';
import ClientPage from '../Pages/Configurations/ClientPage/ClientPage';
import AssistantPage from '../Pages/Configurations/AssistantPage/AssistantPage';

const authProtectedRoutes = [
  { path: "/", name: "Home", component: <Home /> },
  { path: "/appointment", name: "Appointment", component: <Appointment /> },
  { path: "/insurance", name: "Insurance", component: <Insurance /> },
  { path: "/usersettings", name: "UserSettings", component: <UserSettings />},
  {path: "/bills" , name: "Bills", component: <Bills />},
  {path: "/prescription" , name: "Prescription", component: <Prescription />},
  {path: "/reports" , name: "Reports", component: <Reports />},
  {path: "/patient" , name: "Patient", component: <Patient />},
  {path: "/medical-history" , name: "Medical History", component: <MedicHistorial />},
  {path: "/user-profile" , name: "User Profile", component: <UserProfile />},
  {path: "/user-settings" , name: "User Settings", component: <UserSettings />},
  {path: "/client" , name: "Client", component: <ClientPage />},
  {path: "/assistants" , name: "Assistants", component: <AssistantPage />}
];

const publicRoutes = [
    { path: "/login", name: "Login", component: <LoginPage /> }
];

export { authProtectedRoutes, publicRoutes };

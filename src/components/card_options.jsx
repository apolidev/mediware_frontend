import { useNavigate } from "react-router-dom";

export function CardOptions({ title, icon, width, height, url }) {
  const navigate = useNavigate();

  return (
    <button 
    onClick={() => {navigate(url)}}
    className="card" style={{ width: "12rem", height: "16rem", display: "flex", flexDirection: "column", 
    alignItems: "center", justifyContent: "center", gap: "0.5rem", backgroundColor: "var(--bg-card)", padding: "3rem", borderRadius: "10px", border: "none", cursor: "pointer", transition: "all 0.2s ease" }}>
        <img src={icon} alt={title} style={{ width: width, height: height }} />
        <div className="card-body">
            <h5 className="card-title" style={{color: 'white'}}>{title}</h5>
        </div>
    </button>
  );
}

export default CardOptions;
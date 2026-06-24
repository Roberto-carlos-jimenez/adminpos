import Sidebar from "../components/Sidebar";
import "../styles/dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <h1>Dashboard</h1>
                <p>Bienvenido al panel principal de AdminPOS.</p>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <h3>Ventas de hoy</h3>
                        <p>$0.00</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>Productos</h3>
                        <p>0</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>Stock bajo</h3>
                        <p>0</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>Usuarios</h3>
                        <p>0</p>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
import "../styles/sidebar.css";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>AdminPOS</h2>
                <span>Sistema de ventas</span>
            </div>

            <nav className="sidebar-menu">
                <a href="#">Dashboard</a>
                <a href="#">Productos</a>
                <a href="#">Inventario</a>
                <a href="#">Punto de Venta</a>
                <a href="#">Historial</a>
                <a href="#">Usuarios</a>
                <a href="#">Reportes</a>
            </nav>

            <div className="sidebar-user">
                <p>Administrador</p>
                <small>admin@adminpos.com</small>
            </div>

        </aside>
    );
}

export default Sidebar;
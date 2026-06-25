import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { createProduct, getProducts, updateProduct, deleteProduct } from "../services/productService";
import "../styles/products.css";
import toast from "react-hot-toast";

function Products() {
    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        code: "",
        name: "",
        category: "",
        price: "",
        stock: "",
    });

    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    const loadProducts = async () => {
        const productsData = await getProducts();
        setProducts(productsData);
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const resetForm = () => {
        setFormData({
            code: "",
            name: "",
            category: "",
            price: "",
            stock: "",
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (
            !formData.code.trim() ||
            !formData.name.trim() ||
            !formData.category.trim()
        ) {
            setError("Todos los campos son obligatorios.");
            return;
        }

        if (Number(formData.price) <= 0) {
            setError("El precio debe ser mayor a 0.");
            return;
        }

        if (Number(formData.stock) < 0) {
            setError("El stock no puede ser negativo.");
            return;
        }

        const codeExists = products.some(
            (product) =>
                product.code === formData.code &&
                product.id !== editingId
        );

        if (codeExists) {
            setError("Ya existe un producto con ese código.");
            return;
        }

        if (editingId) {
           const productToUpdate = {
    code: formData.code,
    name: formData.name,
    category: formData.category,
    price: Number(formData.price),
    stock: Number(formData.stock),
};

const updatedProduct = await updateProduct(editingId, productToUpdate);

const updatedProducts = products.map((product) =>
    product.id === editingId ? updatedProduct : product
);

setProducts(updatedProducts);
setEditingId(null);
toast.success("Producto actualizado correctamente");
        } else {
            const newProduct = {
                code: formData.code,
                name: formData.name,
                category: formData.category,
                price: Number(formData.price),
                stock: Number(formData.stock),
            };

            const createdProduct = await createProduct(newProduct);

            setProducts([...products, createdProduct]);
            toast.success("Producto agregado correctamente.");
        }

        resetForm();
    };

    const handleDelete = async (id) => {
        const confirmDelete = confirm("¿Deseas eliminar este producto?");

        if (!confirmDelete) return;

        await deleteProduct(id);

        const filteredProducts = products.filter((product) => product.id !== id);
        setProducts(filteredProducts);

        toast.success("Producto eliminado correctamente");
    };

    const handleEdit = (product) => {
        setEditingId(product.id);

        setFormData({
            code: product.code,
            name: product.name,
            category: product.category,
            price: product.price,
            stock: product.stock,
        });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setError("");
        resetForm();
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="products-main">
                <div className="products-header">
                    <div>
                        <h1>Productos</h1>
                        <p>Gestiona los productos registrados en el sistema.</p>
                    </div>
                </div>

                <form className="product-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="code"
                        placeholder="Código"
                        value={formData.code}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="name"
                        placeholder="Nombre del producto"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Categoría"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Precio"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="stock"
                        placeholder="Stock"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {editingId ? "Actualizar producto" : "Agregar producto"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={handleCancelEdit}
                        >
                            Cancelar
                        </button>
                    )}
                </form>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <div className="products-table-container">
                    <table className="products-table">
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Producto</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.code}</td>
                                    <td>{product.name}</td>
                                    <td>{product.category}</td>
                                    <td>${product.price}</td>
                                    <td>{product.stock}</td>
                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() => handleEdit(product)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(product.id)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

export default Products;
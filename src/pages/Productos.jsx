import { useState, useEffect } from 'react';
import { productoAPI, categoriaAPI } from '../services/api';
import './Categorias.css';

function Productos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    categoriaId: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productosRes, categoriasRes] = await Promise.all([
        productoAPI.getAll(),
        categoriaAPI.getAll(),
      ]);
      setProductos(productosRes.data);
      setCategorias(categoriasRes.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los datos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = {
        ...formData,
        precio: parseFloat(formData.precio),
        categoriaId: parseInt(formData.categoriaId),
      };

      if (editingId) {
        await productoAPI.update(editingId, dataToSend);
      } else {
        await productoAPI.create(dataToSend);
      }

      setFormData({
        nombre: '',
        precio: '',
        categoriaId: '',
      });
      setShowForm(false);
      setEditingId(null);
      fetchData();
    } catch (err) {
      setError('Error al guardar el producto');
      console.error(err);
    }
  };

  const handleEdit = (producto) => {
    setFormData({
      nombre: producto.nombre,
      precio: producto.precio,
      categoriaId: producto.categoriaId || '',
    });
    setEditingId(producto.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este producto?')) {
      try {
        await productoAPI.delete(id);
        fetchData();
      } catch (err) {
        setError('Error al eliminar el producto');
        console.error(err);
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      nombre: '',
      precio: '',
      categoriaId: '',
    });
    setShowForm(false);
    setEditingId(null);
  };

  const getCategoriaNombre = (categoriaId) => {
    const categoria = categorias.find((c) => c.id == categoriaId);
    return categoria ? categoria.nombre : 'Sin categoría';
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gestión de Productos</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancelar' : '+ Nuevo Producto'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="form-card">
          <h2>{editingId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre:</label>
              <input
                type="text"
                id="nombre"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                required
                placeholder="Ingrese el nombre del producto"
              />
            </div>

            <div className="form-group">
              <label htmlFor="precio">Precio:</label>
              <input
                type="number"
                id="precio"
                step="0.01"
                min="0"
                value={formData.precio}
                onChange={(e) =>
                  setFormData({ ...formData, precio: e.target.value })
                }
                required
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label htmlFor="categoriaId">Categoría:</label>
              <select
                id="categoriaId"
                value={formData.categoriaId}
                onChange={(e) =>
                  setFormData({ ...formData, categoriaId: e.target.value })
                }
                required
              >
                <option value="">Seleccione una categoría</option>
                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  No hay productos registrados
                </td>
              </tr>
            ) : (
              productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{producto.nombre}</td>
                  <td>${producto.precio}</td>
                  <td>{getCategoriaNombre(producto.categoriaId)}</td>
                  <td className="actions">
                    <button
                      className="btn-icon btn-edit"
                      onClick={() => handleEdit(producto)}
                      title="Editar"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => handleDelete(producto.id)}
                      title="Eliminar"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Productos;

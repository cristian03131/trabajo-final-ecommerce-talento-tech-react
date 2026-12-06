import { Link, useLocation, useParams } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
  const { id } = useParams();
  const location = useLocation();

  const mode = location.state?.mode || "create";
  const productName = location.state?.productName;

  const contentByMode = {
    edit: {
      title: "Libro modificado con éxito",
      description: productName
        ? `El libro "${productName}" se modificó correctamente. Podés volver al listado haciendo click en el botón.`
        : "Los cambios del libro se guardaron correctamente. Podés volver al listado haciendo click en el botón.",
      buttonText: "Volver al listado",
      to: "/admin/products",
    },
    delete: {
      title: "Libro eliminado con éxito",
      description: productName
        ? `El libro "${productName}" se eliminó del catálogo. Podés volver al listado haciendo click en el botón.`
        : "El libro fue eliminado del catálogo. Podés volver al listado haciendo click en el botón.",
      buttonText: "Volver al listado",
      to: "/admin/products",
    },
    create: {
      title: "Libro agregado con éxito",
      description: productName
        ? `El libro "${productName}" se agregó al catálogo. Podés cargar otro haciendo click en el botón.`
        : "El libro se agregó al catálogo. Podés cargar otro haciendo click en el botón.",
      buttonText: "Cargar otro libro",
      to: "/admin/products/new",
    },
  };

  const current = contentByMode[mode] || contentByMode.create;

  return (
  <div className="success-page-wrapper">
    <section className="success-page">
      <div className="success-icon"></div>

      <h2>{current.title}</h2>

      {productName && <p>Libro: {productName}</p>}
      {id && <p>ID de libro: {id}</p>}

      <p>{current.description}</p>

      <div className="success-actions">
        <Link className="btn bg-success primary" to={current.to}>
          {current.buttonText}
        </Link>

        {mode === "create" ? (
          <Link className="btn btn-secondary" to="/admin/products">
            Volver al listado
          </Link>
        ) : (
          <Link className="btn btn-secondary" to="/admin/dashboard">
            Volver al panel
          </Link>
        )}
      </div>
    </section>
  </div>
  );
};
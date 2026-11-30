import "../css/RoutesList.css";

export type Route = {
  id: number;
  zone: string;
};

export default function RoutesList({ routes }: { routes: Route[] }) {
  if (routes.length === 0) return <p>No hay rutas registradas.</p>;

  return (
    <div className="list list-full route-list">
      {routes.map((route) => (
        <div className="list-item" key={route.id}>
          <div className="list-item-content">
            <span className="list-item-title">{route.zone}</span>
          </div>
          <span className="list-item-status">Ruta #{route.id}</span>
        </div>
      ))}
    </div>
  );
}

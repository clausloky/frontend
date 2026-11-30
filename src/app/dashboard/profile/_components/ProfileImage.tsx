import "@/css/components.css";
import "../css/ProfileImage.css";

export default function ProfileImage() {
  return (
    <section className="dashboard-section profile-image-section">
      <h2>Imagen de perfil</h2>
      <label className="dashboard-form profile-image-form">
        Seleccionar imagen
        <input className="input" type="file" accept="image/*" disabled />
      </label>
      <p>La carga de imagen está pendiente de soporte en el backend.</p>
    </section>
  );
}

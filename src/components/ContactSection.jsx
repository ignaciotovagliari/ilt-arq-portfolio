import React, { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';

export function ContactSection() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    tipo: 'Proyecto / Anteproyecto',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">04 · Contacto</span>
            <h2 className="pipe-title section-title" style={{ marginTop: '0.5rem' }}>
              <span className="pipe-prefix">|</span>
              Conversemos
            </h2>
          </div>
          <p className="section-intro">
            Disponible para proyectos de arquitectura, remodelaciones, renders de visualización y
            colaboraciones con estudios.
          </p>
        </div>

        <div className="contact-grid">
          <div>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', maxWidth: '42ch' }}>
              Si tenés un proyecto en mente, necesitás documentación o visualización 3D, o querés
              intercambiar ideas sobre arquitectura, podés escribirme por el formulario o a través
              de Instagram.
            </p>

            <div className="contact-links">
              <a
                href="https://www.instagram.com/ilt_arq/"
                target="_blank"
                rel="noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-label">Archivo Instagram</span>
                <span className="contact-link-value">
                  @ilt_arq <ArrowUpRight size={15} />
                </span>
              </a>
              <a
                href="https://www.instagram.com/nachootova/"
                target="_blank"
                rel="noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-label">Perfil Personal</span>
                <span className="contact-link-value">
                  @nachootova <ArrowUpRight size={15} />
                </span>
              </a>
              <div className="contact-link-row" style={{ pointerEvents: 'none' }}>
                <span className="contact-link-label">Ubicación</span>
                <span className="contact-link-value">Buenos Aires, Argentina</span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                type="text"
                required
                placeholder="Tu nombre o estudio"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                required
                placeholder="nombre@estudio.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="tipo">Motivo de consulta</label>
              <select
                id="tipo"
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value })}
              >
                <option>Proyecto / Anteproyecto</option>
                <option>Remodelación / Interiorismo</option>
                <option>Renders / Visualización 3D</option>
                <option>Colaboración / Consulta general</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                rows={4}
                required
                placeholder="Contame brevemente sobre el espacio, ubicación o idea..."
                value={form.mensaje}
                onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
              />
            </div>

            {submitted && (
              <div className="form-success" role="status">
                ¡Gracias, {form.nombre}! Tu consulta fue registrada en esta vista previa. Para
                conectar envíos reales por email, podemos vincularlo a Formspree o a tu casilla
                cuando publiques el sitio.
              </div>
            )}

            <div>
              <button type="submit" className="btn btn--primary">
                Enviar consulta
                <Send size={14} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

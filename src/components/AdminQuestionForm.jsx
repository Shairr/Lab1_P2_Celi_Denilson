const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <div className="form-field">
      <label htmlFor="admin-question-text">Texto de la pregunta</label>
      <input id="admin-question-text" name="text" type="text" />
    </div>

    <div className="form-field">
      <label htmlFor="admin-question-type">Tipo</label>
      <select id="admin-question-type" name="type" defaultValue="single">
        <option value="single">Opción única</option>
        <option value="text">Texto abierto</option>
      </select>
    </div>

    <div className="form-field">
      <label htmlFor="admin-question-options">Opciones (una por línea)</label>
      <textarea id="admin-question-options" name="options" rows={3} />
    </div>

    <label className="checkbox-field" htmlFor="admin-question-required">
      <input id="admin-question-required" name="required" type="checkbox" />
      Obligatoria
    </label>

    <button type="button">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;

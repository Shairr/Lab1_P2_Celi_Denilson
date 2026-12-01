const RegisterForm = () => (
  <form className="register-form">
    <div className="form-field">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" />
    </div>

    <div className="form-field">
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        name="email"
        type="email"
        aria-describedby="email-hint"
      />
      <p id="email-hint" className="field-hint">
        Usa tu correo institucional.
      </p>
    </div>

    <div className="form-field">
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" name="career" type="text" />
    </div>

    <button type="button">Continuar</button>
  </form>
);

export default RegisterForm;

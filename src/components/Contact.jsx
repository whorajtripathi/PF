// ============================================================
// 🚀 REACT CONCEPT: CONTROLLED FORMS
// In React, form inputs should be "controlled" — their value
// comes from STATE, not the DOM. This gives React full control.
//
// Pattern:
//   <input value={state.field} onChange={(e) => setState({...state, field: e.target.value})} />
//
// vs "uncontrolled" where you'd use a ref to read the DOM value.
// Controlled is almost always preferred in React!
// ============================================================
import { useState } from "react";
import { SectionHeader } from "./About";

// ============================================================
// 🚀 CONCEPT: FORM STATE AS AN OBJECT
// Instead of: const [name, setName] = useState('')
//             const [email, setEmail] = useState('')
//             const [message, setMessage] = useState('')
//
// We use ONE state object. Cleaner and more scalable!
// ============================================================
const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

// Simple validation rules — data outside component (doesn't change)
const VALIDATORS = {
  name: (v) => v.trim().length < 2 ? "Name must be at least 2 characters" : "",
  email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email" : "",
  subject: (v) => v.trim().length < 3 ? "Subject is too short" : "",
  message: (v) => v.trim().length < 20 ? "Message must be at least 20 characters" : "",
};

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'

  // ============================================================
  // 🚀 CONCEPT: COMPUTED HANDLER — handles any field
  // The key trick: `e.target.name` tells us WHICH field changed.
  // So one handler works for ALL inputs!
  // ============================================================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value })); // spread + computed key

    // Validate on change if field was already touched
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: VALIDATORS[name](value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: VALIDATORS[name](value) }));
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(VALIDATORS).forEach((field) => {
      const error = VALIDATORS[field](form[field]);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);
    setTouched({ name: true, email: true, subject: true, message: true });
    return Object.keys(newErrors).length === 0;
  };

  // ============================================================
  // 🚀 CONCEPT: ASYNC in event handlers
  // React handlers can be async. Here we simulate an API call.
  // In real apps, you'd use fetch() or axios to hit your backend.
  // ============================================================
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent default browser form submission

    if (!validateAll()) return;

    setStatus("loading");

    try {
      // Simulate API call — replace with real fetch() in your app!
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // ✅ Success
      setStatus("success");
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch (error) {
      setStatus("error");
    }
  };

  const isLoading = status === "loading";
  const isSuccess = status === "success";
  const isError = status === "error";

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader
          eyebrow="Let's Talk"
          title="Get In Touch"
          subtitle="I'm always open to new opportunities and interesting conversations"
        />

        <div className="contact__grid">
          {/* Left: Info */}
          <div className="contact__info">
            <p className="contact__blurb">
              Whether you have a project in mind, a question, or just want to
              say hello — my inbox is always open. I'll try to get back to you
              within 24 hours!
            </p>

            <div className="contact__methods">
              {[
                { icon: "📧", label: "Email", value: "your.email@gmail.com", href: "mailto:your.email@gmail.com" },
                { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/whorajtripathi", href: "https://www.linkedin.com/in/whorajtripathi/" },
                { icon: "🐦", label: "Instagram", value: "@whorajtripathi", href: "https://instagram.com/whorajtripathi" },
                { icon: "📍", label: "Location", value: "Pune, Maharashtra, India", href: null },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="contact-method">
                  <span className="contact-method__icon">{icon}</span>
                  <div>
                    <p className="contact-method__label">{label}</p>
                    {href ? (
                      <a href={href} className="contact-method__value contact-method__link">
                        {value}
                      </a>
                    ) : (
                      <p className="contact-method__value">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Availability status */}
            <div className="availability-badge">
              <span className="availability-dot" />
              <span>Currently available for freelance & full-time roles</span>
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact__form-wrap">
            {/* 🚀 CONCEPT: CONDITIONAL RENDERING with ternary */}
            {isSuccess ? (
              <div className="form-success">
                <span className="form-success__icon">🎉</span>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out! I'll get back to you soon.</p>
                <button
                  className="btn btn--outline"
                  onClick={() => setStatus("idle")}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                {/* Name & Email Row */}
                <div className="form-row">
                  <FormField
                    label="Your Name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    error={errors.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isLoading}
                  />
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    error={errors.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isLoading}
                  />
                </div>

                <FormField
                  label="Subject"
                  name="subject"
                  type="text"
                  placeholder="Project Inquiry / Collaboration / Just saying hi"
                  value={form.subject}
                  error={errors.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isLoading}
                />

                <FormField
                  label="Message"
                  name="message"
                  type="textarea"
                  placeholder="Tell me about your project, or just say hello..."
                  value={form.message}
                  error={errors.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isLoading}
                  rows={5}
                />

                {isError && (
                  <p className="form-error-global">
                    Something went wrong. Please try again!
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--primary btn--full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner" />
                      Sending...
                    </>
                  ) : (
                    "Send Message →"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 🚀 CONCEPT: REUSABLE FORM FIELD COMPONENT
// This handles both <input> and <textarea> with one component
// using the `type` prop. Shows error messages automatically.
// ============================================================
function FormField({
  label, name, type, placeholder, value,
  error, onChange, onBlur, disabled, rows,
}) {
  const isTextarea = type === "textarea";
  const hasError = Boolean(error);

  return (
    <div className={`form-field ${hasError ? "form-field--error" : ""}`}>
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          className="form-input form-textarea"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          rows={rows || 4}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          className="form-input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
        />
      )}
      {/* 🚀 Short-circuit rendering: only show error if it exists */}
      {hasError && <span className="form-error">{error}</span>}
    </div>
  );
}

export default Contact;
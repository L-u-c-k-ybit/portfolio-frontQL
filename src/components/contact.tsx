import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { contactSubmit } from "../api";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const [dark, setDark] = useState(true);

  // Detect dark or light by checking body background
  useEffect(() => {
    const bg = window.getComputedStyle(document.body).backgroundColor;
    // Light mode body background ≈ rgb(246, 248, 251)
    setDark(!bg.includes("rgb(246"));
  }, []);

  const onSubmit = async (data: FormData) => {
    console.log("Form Submitted:", data);
    try {
      const response = await contactSubmit(data);
      console.log("API Response:", response);
      reset();
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  // Dynamic colors
  const BG = dark ? "#0f172a" : "#f0f2f5";
  const CARD = dark ? "#1e293b" : "#ffffff";
  const TEXT = dark ? "#e2e8f0" : "#0f172a";
  const BORDER = dark ? "#334155" : "#ccc";

  // Styles
  const wrapperStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: BG,
    padding: "20px",
  };

  const containerStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "500px",
    padding: "30px",
    borderRadius: "12px",
    backgroundColor: CARD,
    boxShadow: dark
      ? "0 8px 24px rgba(0,0,0,0.6)"
      : "0 8px 24px rgba(0,0,0,0.1)",
    color: TEXT,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const labelStyle: React.CSSProperties = {
    fontWeight: 600,
    marginBottom: "6px",
    display: "block",
    fontSize: "15px",
  };

  const fieldStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: `1px solid ${BORDER}`,
    fontSize: "15px",
    backgroundColor: dark ? "#0f172a" : "#fff",
    color: TEXT,
  };

  const errorStyle: React.CSSProperties = {
    color: "red",
    fontSize: "13px",
    marginTop: "-15px",
    marginBottom: "10px",
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: dark ? "#38bdf8" : "#007bff",
    color: dark ? "#042" : "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    width: "100%",
  };

  return (
    <div style={wrapperStyle}>
      <form style={containerStyle} onSubmit={handleSubmit(onSubmit)}>
        <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Contact Us</h2>

        <label style={labelStyle}>Name</label>
        <input
          style={fieldStyle}
          {...register("name", { required: "Name is required" })}
          placeholder="Enter your name"
        />
        {errors.name && <p style={errorStyle}>{errors.name.message}</p>}

        <label style={labelStyle}>Email</label>
        <input
          style={fieldStyle}
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email format",
            },
          })}
          placeholder="Enter your email"
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}

        <label style={labelStyle}>Message</label>
        <textarea
          style={{ ...fieldStyle, height: "120px", resize: "none" }}
          {...register("message", { required: "Message is required" })}
          placeholder="Write your message"
        />
        {errors.message && <p style={errorStyle}>{errors.message.message}</p>}

        <button type="submit" style={buttonStyle} disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;

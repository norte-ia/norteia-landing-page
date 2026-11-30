"use client";

import { useState } from "react";
import { trackAnalyticsEvent } from "./google-analytics";

const whatsapp = process.env.NEXT_PUBLIC_NORTE_IA_WHATSAPP || "";
const email = process.env.NEXT_PUBLIC_NORTE_IA_EMAIL || "";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const challenge = String(formData.get("challenge") || "").trim();
    const message = [
      "Olá, Norte IA! Quero conversar sobre um agente de IA ou uma oportunidade de automação.",
      "",
      `Nome: ${name}`,
      company ? `Empresa: ${company}` : "",
      `E-mail: ${senderEmail}`,
      `O que quero melhorar: ${challenge}`,
    ].filter(Boolean).join("\n");

    if (whatsapp) {
      const destination = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
      trackAnalyticsEvent("generate_lead", { method: "whatsapp" }, () => {
        window.location.href = destination;
      });
      return;
    }

    if (email) {
      const subject = encodeURIComponent("Conversa sobre automação e IA");
      const destination = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(message)}`;
      trackAnalyticsEvent("generate_lead", { method: "email" }, () => {
        window.location.href = destination;
      });
      return;
    }

    setStatus("O formulário está pronto. Para receber mensagens, falta conectar o WhatsApp ou e-mail oficial da Norte IA.");
  }

  return (
    <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span>FALE COM A NORTE IA</span>
        <p>Algumas informações já ajudam a começar.</p>
      </div>
      <label>
        Seu nome
        <input name="name" autoComplete="name" placeholder="Como podemos chamar você?" required />
      </label>
      <div className="form-two-columns">
        <label>
          Empresa
          <input name="company" autoComplete="organization" placeholder="Nome da empresa" />
        </label>
        <label>
          E-mail
          <input name="email" type="email" autoComplete="email" placeholder="voce@empresa.com" required />
        </label>
      </div>
      <label>
        O que você gostaria de melhorar?
        <textarea name="challenge" rows="3" placeholder="Conte brevemente sobre o processo ou tarefa." required></textarea>
      </label>
      <button className="button button-primary button-submit" type="submit">Preparar contato</button>
      <p className={`form-status${status ? " is-visible" : ""}`} id="form-status" role="status" aria-live="polite">{status}</p>
      <p className="form-note">
        {whatsapp || email
          ? "Ao enviar, sua mensagem será preparada no canal oficial configurado."
          : "Configure o WhatsApp ou e-mail oficial da Norte IA para preparar o contato."}
      </p>
    </form>
  );
}

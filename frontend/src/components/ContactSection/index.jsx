import { useState } from "react";
import { Container } from "./styles";

import ambienteContato from "../../assets/degas-ambiente-contato.png";

// Substitua pelo WhatsApp comercial da DEGAS.
// Use apenas números: código do país + DDD + número.
const WHATSAPP_NUMBER = "5521999999999";

export function ContactSection() {
    const [formStatus, setFormStatus] = useState("");

    // Envia os dados preenchidos para o WhatsApp da DEGAS.
    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const name = formData.get("name");
        const phone = formData.get("phone");
        const email = formData.get("email");
        const message = formData.get("message");

        const whatsappMessage = [
            "Olá! Gostaria de solicitar um orçamento com a DEGAS.",
            "",
            `Nome: ${name}`,
            `WhatsApp: ${phone}`,
            `E-mail: ${email || "Não informado"}`,
            "",
            "Sobre meu projeto:",
            message,
        ].join("\n");

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            whatsappMessage
        )}`;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");

        setFormStatus(
            "O WhatsApp foi aberto com sua solicitação. Confira os dados e envie a mensagem."
        );

        event.currentTarget.reset();
    }

    return (
        <Container id="contato">
            {/* Cabeçalho da seção */}
            <div className="section-heading">
                <span className="eyebrow">
                    FALE CONOSCO
                </span>

                <h2>
                    Solicite um <span>Orçamento</span>
                </h2>

                <p>
                    Conte para nós o seu projeto. Nossa equipe está pronta
                    para entender sua necessidade e criar a solução ideal
                    para o seu espaço.
                </p>
            </div>

            {/* Imagem do ambiente e formulário */}
            <div className="contact-content">

                {/* Imagem do projeto */}
                <div className="contact-image">
                    <img
                        src={ambienteContato}
                        alt="Sala com painel de televisão e móveis planejados"
                    />

                    <div className="image-caption">
                        <span>DEGAS DECOR & PLANEJADOS</span>
                        <p>Ambientes pensados para você.</p>
                    </div>
                </div>

                {/* Formulário de contato */}
                <div className="contact-form-wrapper">
                    <span className="form-accent" />

                    <h3>
                        Envie sua mensagem
                    </h3>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="contact-name">
                                Nome completo <span>*</span>
                            </label>

                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                placeholder="Seu nome"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-phone">
                                WhatsApp <span>*</span>
                            </label>

                            <input
                                id="contact-phone"
                                type="tel"
                                name="phone"
                                placeholder="(21) 99999-9999"
                                autoComplete="tel"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-email">
                                E-mail
                            </label>

                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                placeholder="seuemail@exemplo.com"
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-message">
                                Mensagem <span>*</span>
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                placeholder="Descreva seu projeto, medidas, ambiente ou o que você precisa."
                                rows="4"
                                required
                            />
                        </div>

                        <div className="form-buttons">
                            <button
                                type="submit"
                                className="submit-button"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M22 2 11 13"
                                    />
                                    <path
                                        d="m22 2-7 20-4-9-9-4 20-7Z"
                                    />
                                </svg>

                                ENVIAR MENSAGEM
                            </button>

                            <a
                                className="whatsapp-button"
                                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <svg
                                    viewBox="0 0 32 32"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M16 3.2A12.4 12.4 0 0 0 5.3 21.9L3.7 28l6.3-1.6A12.4 12.4 0 1 0 16 3.2Z"
                                    />
                                    <path
                                        d="M12.2 10.1c-.3-.7-.7-.7-1-.7h-.8c-.3 0-.8.1-1.2.6-.4.5-1.5 1.5-1.5 3.6s1.5 4.1 1.7 4.4c.2.3 2.9 4.6 7.1 6.2 3.5 1.4 4.2 1.1 5 .9.8-.1 2.5-1 2.8-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.9-.6l-2.7-1.3c-.4-.2-.7-.3-1 .2-.3.5-1.1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.1-1.3-1.1-2.1-2.5-2.4-2.9-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7l-1.2-3.1Z"
                                    />
                                </svg>

                                WHATSAPP
                            </a>
                        </div>

                        {formStatus && (
                            <p className="form-status" role="status">
                                {formStatus}
                            </p>
                        )}
                    </form>
                </div>
            </div>

            {/* Diferenciais do atendimento */}
            <div className="contact-benefits">
                <div className="benefit-item">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M8 26v-5a16 16 0 0 1 32 0v5" />
                        <rect x="5" y="24" width="8" height="13" rx="4" />
                        <rect x="35" y="24" width="8" height="13" rx="4" />
                        <path d="M39 36c-2 5-7 7-15 7h-3" />
                        <rect x="17" y="39" width="7" height="5" rx="2" />
                    </svg>

                    <div>
                        <h4>Atendimento personalizado</h4>
                        <p>Do projeto à instalação</p>
                    </div>
                </div>

                <div className="benefit-item">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <path d="m7 37 25-25 6 6L13 43H7v-6Z" />
                        <path d="m27 15 6 6M11 33l4 4M17 27l4 4M23 21l4 4" />
                        <path d="m31 5 12 12M34 2l12 12" />
                    </svg>

                    <div>
                        <h4>Projetos sob medida</h4>
                        <p>Planejados para o seu espaço</p>
                    </div>
                </div>

                <div className="benefit-item">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <rect x="6" y="10" width="36" height="33" rx="3" />
                        <path d="M15 5v10M33 5v10M6 19h36M17 30l5 5 10-11" />
                    </svg>

                    <div>
                        <h4>Resposta rápida</h4>
                        <p>Receba um retorno em breve</p>
                    </div>
                </div>
            </div>
        </Container>
    );
}

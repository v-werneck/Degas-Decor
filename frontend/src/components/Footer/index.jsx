import { Container } from "./styles";

// Utilize a logo oficial já existente no projeto.
import degasLogo from "../../assets/degas-logo.png";

// Substitua pelo WhatsApp comercial da DEGAS.
// Formato: código do país + DDD + número, somente números.
const WHATSAPP_NUMBER = "5521999999999";

// Substitua pelos endereços oficiais quando estiverem definidos.
const INSTAGRAM_URL = "https://www.instagram.com/degas.planejados/";
const EMAIL_ADDRESS = "contato@seudominio.com.br";

export function Footer() {
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

    return (
        <Container>
            <div className="footer-content">

                {/* Identidade da DEGAS */}
                <div className="footer-brand">
                    <a href="#home" aria-label="Voltar para o início">
                        <img
                            src={degasLogo}
                            alt="DEGAS Decor & Planejados"
                        />
                    </a>

                    <p>
                        Móveis planejados sob medida, com qualidade,
                        funcionalidade e acabamento que valorizam o seu espaço.
                    </p>

                    <div className="social-links">
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram da DEGAS"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle className="social-dot" cx="17.5" cy="6.8" r="1" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Links de navegação */}
                <div className="footer-column">
                    <h3>Navegação</h3>
                    <span className="column-line" />

                    <a href="#home">Home</a>
                    <a href="#projetos">Nossos projetos</a>
                    <a href="#sobre">Sobre nós</a>
                    <a href="#contato">Contato</a>
                </div>

                {/* Serviços */}
                <div className="footer-column">
                    <h3>Serviços</h3>
                    <span className="column-line" />

                    <a href="#servicos">Móveis planejados</a>
                    <a href="#servicos">Projetos residenciais</a>
                    <a href="#servicos">Projetos comerciais</a>
                    <a href="#servicos">Projetos corporativos</a>
                    <a href="#contato">Consultoria de projeto</a>
                </div>

                {/* Informações de contato */}
                <div className="footer-contact">
                    <h3>Entre em contato</h3>
                    <span className="column-line" />

                    <a
                        className="contact-item"
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
                            <path d="M8.2 7.8c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.8-.9c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .6-1.1-.2-2.5-.8-4-2.2-1.3-1.2-2.2-2.7-2.5-3.8-.3-1 .1-2 .6-2.5Z" />
                        </svg>
                        <span>Fale pelo WhatsApp</span>
                    </a>

                    <a className="contact-item" href={`mailto:${EMAIL_ADDRESS}`}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="1.5" />
                            <path d="m4 7 8 6 8-6" />
                        </svg>
                        <span>{EMAIL_ADDRESS}</span>
                    </a>

                    <div className="contact-item">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        <span>Rio de Janeiro – RJ</span>
                    </div>

                    <a
                        className="whatsapp-button"
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
                            <path d="M8.2 7.8c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.8-.9c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .6-1.1-.2-2.5-.8-4-2.2-1.3-1.2-2.2-2.7-2.5-3.8-.3-1 .1-2 .6-2.5Z" />
                        </svg>
                        FALAR NO WHATSAPP
                    </a>
                </div>
            </div>

            {/* Rodapé inferior */}
            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Degas Decor & Planejados.
                    Todos os direitos reservados.
                </p>

                <div className="legal-links">
                    <a href="/politica-de-privacidade">Política de Privacidade</a>
                    <span aria-hidden="true">|</span>
                    <a href="/termos-de-uso">Termos de Uso</a>
                </div>
            </div>
        </Container>
    );
}

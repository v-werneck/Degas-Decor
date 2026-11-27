import { Container } from "./styles";

import DegasLogo from "../../assets/degas-logo.png";

export function Header() {
    return (
        <Container>
            {/* Logo da DEGAS: retorna ao início da página */}
            <a href="#home" aria-label="Voltar para o início">
                <img
                    src={DegasLogo}
                    alt="DEGAS Decor & Planejados"
                />
            </a>

            {/* Navegação pelas seções da página */}
            <nav aria-label="Navegação principal">
                <ul>
                    <li>
                        <a href="#home">
                            Home
                        </a>
                    </li>

                    <li>
                        <a href="/projetos">
                            Nossos Projetos
                        </a>
                    </li>

                    <li>
                        <a href="#sobre">
                            Sobre
                        </a>
                    </li>

                    <li>
                        <a href="#modelos">
                            Monte sua Adega
                        </a>
                    </li>

                    <li>
                        <a href="#contato">
                            Contato
                        </a>
                    </li>
                </ul>
            </nav>
        </Container>
    );
}

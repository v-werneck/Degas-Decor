import { Container } from "./styles";

import { Header } from "../../components/Header";
import { AdegaConfigurator } from "../../components/AdegaConfigurator";
import { AboutSection } from "../../components/AboutSection";
import { ContactSection } from "../../components/ContactSection";
import { Footer } from "../../components/Footer";

import bannerDegas from "../../assets/banner-degas.png";

export function Home() {
    return (
        <Container>
            {/* Navegação principal */}
            <Header />

            {/* 1. Apresentação da DEGAS */}
            <section className="hero" id="home">
                <img
                    className="hero-image"
                    src={bannerDegas}
                    alt="Adega planejada DEGAS"
                />

                <div className="hero-content">
                    <span className="hero-subtitle">
                        DEGAS DECOR & PLANEJADOS
                    </span>

                    <h1>
                        Elegância em
                        <br />
                        cada <span>detalhe.</span>
                    </h1>

                    <p>
                        Ambientes planejados que traduzem
                        sofisticação, personalidade e exclusividade.
                    </p>

                    <a href="/projetos" className="hero-button">
                        CONHEÇA NOSSOS PROJETOS
                        <span>→</span>
                    </a>
                </div>
            </section>

            {/* 2. História, identidade e apresentação da empresa */}
            <AboutSection />

            {/* 3. Modelos e configurador de adegas */}
            <AdegaConfigurator />

            {/* 4. Formulário e canais de atendimento */}
            <ContactSection />

            {/* 5. Rodapé institucional */}
            <Footer />
        </Container>
    );
}

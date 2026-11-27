import { Container } from "./styles";

// Conteúdo institucional da DEGAS
const aboutContent = [
    {
        id: "empresa",
        title: "A empresa",
        paragraphs: [
            "A Degas é uma marcenaria de móveis planejados no Rio de Janeiro. Atendemos desde projetos residenciais sob medida até obras comerciais, corporativas e institucionais.",
            "Os móveis são produzidos de forma artesanal e montados na fábrica antes de seguir para a obra, para conferir medidas, encaixes e acabamento. Trabalhamos com MDF e ferragens de primeira linha. Se o cliente ainda não tem projeto, ajudamos a desenvolvê-lo; quando há um arquiteto envolvido, trabalhamos lado a lado para que cada detalhe saia como foi pensado.",
        ],
    },
    {
        id: "nome",
        title: "O nome",
        paragraphs: [
            "O nome é uma homenagem ao pintor Edgar Degas. Para nós, a marcenaria é um trabalho artesanal e artístico, em que a diferença está na atenção aos detalhes e no acabamento.",
            "Essa ideia acompanha a empresa desde o início: cada móvel deve ser tratado como uma obra de arte.",
        ],
    },
    {
        id: "historia",
        title: "A história",
        paragraphs: [
            "A Degas tem mais de 30 anos de história familiar. A marcenaria começou com o pai de Felipe, que cresceu no ofício e, com o tempo, assumiu o negócio.",
            "Com Felipe à frente, a empresa ganhou fábrica própria e ampliou sua atuação. Hoje são muitas obras entregues, sempre com o mesmo cuidado que vem desde o início: atenção aos detalhes e móveis feitos para durar.",
        ],
    },
];

export function AboutSection() {
    return (
        <Container id="sobre">
            {/* Identificação da seção */}
            <div className="section-header">
                <span className="eyebrow">
                    NOSSA EMPRESA
                </span>

                <span className="header-line" />

                <h2>
                    Sobre nós
                </h2>

                <p>
                    Tradição familiar, cuidado artesanal e projetos feitos para durar.
                </p>
            </div>

            {/* Conteúdo institucional */}
            <div className="about-content">

                {/* Frase de destaque */}
                <aside className="about-highlight">
                    <span className="quote-mark" aria-hidden="true">
                        “
                    </span>

                    <h3>
                        Planejado
                        <span> de verdade.</span>
                    </h3>

                    <span className="highlight-line" />

                    <p>
                        Cada ambiente é pensado para unir beleza, funcionalidade e personalidade.
                    </p>
                </aside>

                {/* Textos sobre a empresa */}
                <div className="about-text">
                    {aboutContent.map((item, index) => (
                        <article
                            className="about-item"
                            key={item.id}
                        >
                            <div className="item-heading">
                                <span className="item-number">
                                    0{index + 1}
                                </span>

                                <h3>
                                    {item.title}
                                </h3>
                            </div>

                            <div className="item-paragraphs">
                                {item.paragraphs.map((paragraph, paragraphIndex) => (
                                    <p key={`${item.id}-${paragraphIndex}`}>
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </Container>
    );
}

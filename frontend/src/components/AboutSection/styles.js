import styled from "styled-components";

export const Container = styled.section`
    /* Paleta DEGAS */
    --navy: #082d50;
    --blue: #17466d;
    --gold: #b88a43;
    --text: #303943;
    --muted: #66717b;
    --line: #d7c9b3;

    width: 100%;
    padding: 95px 6% 105px;

    overflow: hidden;

    background:
        radial-gradient(
            circle at 8% 85%,
            rgba(184, 138, 67, 0.10),
            transparent 28%
        ),
        #f0eee9;

    /* Cabeçalho da seção */
    .section-header {
        display: flex;
        flex-direction: column;
        align-items: center;

        margin: 0 auto 58px;

        text-align: center;
    }

    .eyebrow {
        color: var(--gold);
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 5px;
    }

    .header-line {
        width: 70px;
        height: 1px;

        margin: 17px 0 19px;

        background: var(--gold);
    }

    .section-header h2 {
        margin: 0;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: clamp(38px, 4vw, 56px);
        font-weight: 400;
        line-height: 1.1;
    }

    .section-header p {
        margin: 15px 0 0;

        color: var(--muted);
        font-size: 15px;
        line-height: 1.6;
    }

    /* Colunas principais */
    .about-content {
        display: grid;
        grid-template-columns: minmax(260px, 0.78fr) minmax(0, 1.5fr);
        gap: clamp(45px, 8vw, 120px);

        max-width: 1250px;
        margin: 0 auto;
    }

    /* Frase de destaque */
    .about-highlight {
        position: sticky;
        top: 120px;

        align-self: start;

        padding: 32px 25px 35px 0;
    }

    .quote-mark {
        display: block;

        height: 105px;

        color: var(--gold);
        font-family: Georgia, serif;
        font-size: 150px;
        line-height: 1;
    }

    .about-highlight h3 {
        max-width: 390px;
        margin: 12px 0 24px;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: clamp(36px, 4vw, 53px);
        font-weight: 400;
        line-height: 1.12;
    }

    .about-highlight h3 span {
        color: var(--blue);
    }

    .highlight-line {
        display: block;

        width: 105px;
        height: 3px;

        margin-bottom: 22px;

        background: var(--gold);
    }

    .about-highlight p {
        max-width: 330px;
        margin: 0;

        color: var(--muted);
        font-size: 14px;
        line-height: 1.8;
    }

    /* Coluna de textos institucionais */
    .about-text {
        display: flex;
        flex-direction: column;
    }

    .about-item {
        padding: 0 0 32px;
    }

    .about-item + .about-item {
        padding-top: 30px;
        border-top: 1px solid var(--line);
    }

    .item-heading {
        display: flex;
        align-items: center;
        gap: 14px;

        margin-bottom: 17px;
    }

    .item-number {
        color: var(--gold);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    .item-heading h3 {
        margin: 0;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: 25px;
        font-weight: 600;
    }

    .item-paragraphs {
        padding-left: 34px;
    }

    .item-paragraphs p {
        margin: 0;

        color: var(--text);
        font-size: 15px;
        line-height: 1.85;
        text-align: left;
    }

    .item-paragraphs p + p {
        margin-top: 17px;
    }

    /* Tablets */
    @media (max-width: 900px) {
        padding: 75px 5% 85px;

        .about-content {
            grid-template-columns: minmax(210px, 0.7fr) minmax(0, 1.3fr);
            gap: 40px;
        }

        .about-highlight {
            top: 90px;
        }

        .quote-mark {
            height: 80px;
            font-size: 120px;
        }

        .about-highlight h3 {
            font-size: 39px;
        }

        .item-paragraphs p {
            font-size: 14px;
        }
    }

    /* Celulares */
    @media (max-width: 650px) {
        padding: 65px 22px 70px;

        .section-header {
            margin-bottom: 35px;
        }

        .eyebrow {
            font-size: 10px;
            letter-spacing: 4px;
        }

        .section-header h2 {
            font-size: 39px;
        }

        .section-header p {
            max-width: 330px;
            font-size: 13px;
        }

        .about-content {
            grid-template-columns: 1fr;
            gap: 28px;
        }

        .about-highlight {
            position: relative;
            top: auto;

            padding: 5px 0 25px;

            border-bottom: 1px solid var(--line);
        }

        .quote-mark {
            height: 65px;
            font-size: 100px;
        }

        .about-highlight h3 {
            max-width: 100%;
            margin: 8px 0 17px;

            font-size: 39px;
        }

        .about-highlight p {
            max-width: 100%;
            font-size: 13px;
        }

        .about-item {
            padding-bottom: 25px;
        }

        .about-item + .about-item {
            padding-top: 25px;
        }

        .item-heading {
            gap: 11px;
            margin-bottom: 12px;
        }

        .item-heading h3 {
            font-size: 22px;
        }

        .item-paragraphs {
            padding-left: 0;
        }

        .item-paragraphs p {
            font-size: 13px;
            line-height: 1.75;
        }

        .item-paragraphs p + p {
            margin-top: 13px;
        }
    }
`;

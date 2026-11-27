import styled from "styled-components";

export const Container = styled.footer`
    --navy: #061f35;
    --navy-light: #0b2b46;
    --gold: #d5a13f;
    --white: #ffffff;
    --muted: #c4cdd5;
    --divider: rgba(220, 230, 238, 0.35);

    width: 100%;
    padding: 75px 6% 25px;

    color: var(--white);
    background:
        radial-gradient(
            circle at 100% 0%,
            rgba(213, 161, 63, 0.09),
            transparent 27%
        ),
        linear-gradient(135deg, var(--navy), #031827);

    .footer-content {
        display: grid;
        grid-template-columns: 1.35fr 0.8fr 1fr 1.35fr;
        gap: 48px;

        max-width: 1450px;
        margin: 0 auto 65px;
    }

    /* Marca */
    .footer-brand {
        padding-right: 35px;
        border-right: 1px solid var(--divider);
    }

    .footer-brand > a {
        display: inline-block;
    }

    .footer-brand img {
        display: block;

        width: 230px;
        max-width: 100%;
        height: auto;
        object-fit: contain;

        /* Converte a logo azul para branco no fundo escuro. */
        filter: brightness(0) invert(1);
    }

    .footer-brand p {
        max-width: 390px;
        margin: 28px 0 27px;

        color: var(--muted);
        font-size: 15px;
        line-height: 1.8;
    }

    .social-links {
        display: flex;
        gap: 13px;
    }

    .social-links a {
        display: flex;
        align-items: center;
        justify-content: center;

        width: 48px;
        height: 48px;

        border: 1px solid var(--gold);
        border-radius: 10px;

        color: var(--gold);

        transition:
            color 0.25s ease,
            background 0.25s ease,
            transform 0.25s ease;
    }

    .social-links a:hover {
        color: var(--navy);
        background: var(--gold);
        transform: translateY(-3px);
    }

    .social-links svg {
        width: 23px;
        height: 23px;

        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
    }

    .social-links .social-dot {
        fill: currentColor;
        stroke: none;
    }

    /* Colunas de links */
    .footer-column,
    .footer-contact {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
    }

    .footer-column h3,
    .footer-contact h3 {
        margin: 0;

        color: var(--white);
        font-family: Georgia, serif;
        font-size: 25px;
        font-weight: 500;
    }

    .column-line {
        display: block;

        width: 68px;
        height: 3px;

        margin: 17px 0 25px;

        background: var(--gold);
    }

    .footer-column > a {
        margin-bottom: 16px;

        color: var(--muted);
        font-size: 15px;
        text-decoration: none;

        transition:
            color 0.25s ease,
            transform 0.25s ease;
    }

    .footer-column > a:hover {
        color: var(--gold);
        transform: translateX(4px);
    }

    /* Contato */
    .footer-contact {
        padding-left: 35px;
        border-left: 1px solid var(--divider);
    }

    .contact-item {
        display: flex;
        align-items: center;
        gap: 15px;

        margin-bottom: 19px;

        color: var(--muted);
        font-size: 15px;
        line-height: 1.5;
        text-decoration: none;
    }

    .contact-item svg {
        width: 25px;
        height: 25px;

        flex: 0 0 auto;

        fill: none;
        stroke: var(--gold);
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    a.contact-item:hover {
        color: var(--gold);
    }

    .whatsapp-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 12px;

        width: 100%;
        min-height: 58px;
        margin-top: 15px;
        padding: 14px 18px;

        border: 1px solid var(--gold);
        border-radius: 10px;

        color: var(--navy);
        background: var(--gold);

        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.6px;
        text-align: center;
        text-decoration: none;

        transition:
            background 0.25s ease,
            color 0.25s ease,
            transform 0.25s ease,
            box-shadow 0.25s ease;
    }

    .whatsapp-button svg {
        width: 24px;
        height: 24px;

        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .whatsapp-button:hover {
        color: var(--white);
        background: transparent;
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
    }

    /* Linha inferior */
    .footer-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;

        max-width: 1450px;
        margin: 0 auto;
        padding-top: 25px;

        border-top: 2px solid var(--gold);
    }

    .footer-bottom p {
        margin: 0;

        color: var(--muted);
        font-size: 13px;
        line-height: 1.6;
    }

    .legal-links {
        display: flex;
        align-items: center;
        gap: 18px;
    }

    .legal-links a,
    .legal-links span {
        color: var(--muted);
        font-size: 13px;
        text-decoration: none;
        transition: color 0.25s ease;
    }

    .legal-links a:hover {
        color: var(--gold);
    }

    /* Tablets */
    @media (max-width: 1050px) {
        padding: 60px 5% 25px;

        .footer-content {
            grid-template-columns: 1.2fr 1fr;
            gap: 45px 35px;
        }

        .footer-brand {
            border-right: 0;
            padding-right: 15px;
        }

        .footer-contact {
            border-left: 0;
            padding-left: 0;
        }
    }

    /* Celulares */
    @media (max-width: 600px) {
        padding: 48px 22px 22px;

        .footer-content {
            grid-template-columns: 1fr 1fr;
            gap: 35px 20px;
            margin-bottom: 40px;
        }

        .footer-brand {
            grid-column: 1 / -1;
            padding: 0 0 28px;
            border-bottom: 1px solid var(--divider);
        }

        .footer-brand img {
            width: 195px;
        }

        .footer-brand p {
            max-width: 360px;
            margin: 20px 0;
            font-size: 14px;
        }

        .footer-column h3,
        .footer-contact h3 {
            font-size: 20px;
        }

        .column-line {
            width: 52px;
            margin: 13px 0 19px;
        }

        .footer-column > a {
            margin-bottom: 13px;
            font-size: 13px;
        }

        .footer-contact {
            grid-column: 1 / -1;
            padding-top: 27px;
            border-top: 1px solid var(--divider);
        }

        .contact-item {
            gap: 11px;
            font-size: 13px;
        }

        .whatsapp-button {
            max-width: 100%;
        }

        .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
            padding-top: 20px;
        }

        .footer-bottom p,
        .legal-links a,
        .legal-links span {
            font-size: 11px;
        }

        .legal-links {
            flex-wrap: wrap;
            gap: 12px;
        }
    }
`;

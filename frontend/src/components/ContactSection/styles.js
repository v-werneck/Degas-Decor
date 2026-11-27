import styled from "styled-components";

export const Container = styled.section`
    /* Identidade visual da DEGAS */
    --navy: #002248;
    --gold: #bd8730;
    --cream: #f8f5ef;
    --text: #263342;
    --muted: #69717b;
    --border: #ded5c8;

    width: 100%;
    padding: 90px 5% 70px;

    background: var(--cream);

    /* Título e apresentação da seção */
    .section-heading {
        max-width: 850px;
        margin: 0 auto 48px;

        text-align: center;
    }

    .eyebrow {
        display: inline-block;

        color: var(--gold);
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 5px;
    }

    .section-heading h2 {
        margin: 15px 0;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: clamp(36px, 4.5vw, 62px);
        font-weight: 400;
        line-height: 1.1;
    }

    .section-heading h2 span {
        color: var(--gold);
    }

    .section-heading p {
        max-width: 720px;
        margin: 0 auto;

        color: var(--muted);
        font-size: 17px;
        line-height: 1.7;
    }

    /* Organização da imagem e do formulário */
    .contact-content {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: stretch;
        gap: 28px;

        max-width: 1350px;
        margin: 0 auto;
    }

    /* Imagem do ambiente */
    .contact-image {
        position: relative;

        min-height: 540px;
        overflow: hidden;

        border-radius: 18px;
        background: #ded5c8;
    }

    .contact-image img {
        display: block;

        width: 100%;
        height: 100%;
        min-height: 540px;

        object-fit: cover;
        object-position: center;

        transition: transform 0.6s ease;
    }

    .contact-image:hover img {
        transform: scale(1.025);
    }

    .image-caption {
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;

        padding: 45px 25px 22px;

        background: linear-gradient(
            transparent,
            rgba(0, 0, 0, 0.65)
        );

        color: #ffffff;
    }

    .image-caption span {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 3px;
    }

    .image-caption p {
        margin: 7px 0 0;

        font-family: Georgia, serif;
        font-size: 23px;
    }

    /* Card do formulário */
    .contact-form-wrapper {
        position: relative;

        padding: 35px 38px;

        border: 1px solid var(--border);
        border-radius: 18px;

        background: rgba(255, 255, 255, 0.48);
    }

    .form-accent {
        display: block;

        width: 4px;
        height: 52px;

        position: absolute;
        top: 38px;
        left: 0;

        border-radius: 0 4px 4px 0;
        background: var(--gold);
    }

    .contact-form-wrapper h3 {
        margin: 0 0 25px;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: clamp(25px, 2.5vw, 34px);
        font-weight: 400;
    }

    /* Campos do formulário */
    .form-group {
        display: flex;
        flex-direction: column;
        gap: 8px;

        margin-bottom: 17px;
    }

    .form-group label {
        color: var(--text);
        font-size: 14px;
        font-weight: 600;
    }

    .form-group label span {
        color: #c74436;
    }

    .form-group input,
    .form-group textarea {
        width: 100%;
        padding: 14px 16px;

        border: 1px solid #d2c8bb;
        border-radius: 9px;
        outline: none;

        background: rgba(255, 255, 255, 0.55);
        color: var(--text);

        font-family: inherit;
        font-size: 14px;

        transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            background 0.25s ease;
    }

    .form-group input {
        height: 49px;
    }

    .form-group textarea {
        min-height: 115px;
        resize: vertical;
    }

    .form-group input::placeholder,
    .form-group textarea::placeholder {
        color: #858b91;
    }

    .form-group input:focus,
    .form-group textarea:focus {
        border-color: var(--gold);
        background: #ffffff;

        box-shadow: 0 0 0 3px rgba(189, 135, 48, 0.12);
    }

    /* Botões de envio e WhatsApp */
    .form-buttons {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 13px;

        margin-top: 25px;
    }

    .submit-button,
    .whatsapp-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;

        min-height: 55px;
        padding: 12px 15px;

        border: 1px solid transparent;
        border-radius: 9px;

        color: #ffffff;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 1px;
        text-align: center;
        text-decoration: none;

        cursor: pointer;

        transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            background 0.25s ease;
    }

    .submit-button {
        background: var(--navy);
    }

    .whatsapp-button {
        background: #16883b;
    }

    .submit-button:hover,
    .whatsapp-button:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.13);
    }

    .submit-button:hover {
        background: #123e6a;
    }

    .whatsapp-button:hover {
        background: #117331;
    }

    .submit-button svg,
    .whatsapp-button svg {
        width: 22px;
        height: 22px;

        flex: 0 0 auto;

        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .form-status {
        margin: 14px 0 0;

        color: var(--navy);
        font-size: 12px;
        line-height: 1.5;
    }

    /* Diferenciais abaixo do formulário */
    .contact-benefits {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;

        max-width: 1250px;
        margin: 45px auto 0;
    }

    .benefit-item {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 17px;

        min-width: 0;
        padding: 10px 18px;

        border-right: 1px solid var(--gold);
    }

    .benefit-item:last-child {
        border-right: 0;
    }

    .benefit-item svg {
        width: 48px;
        height: 48px;

        flex: 0 0 auto;

        fill: none;
        stroke: var(--gold);
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .benefit-item h4 {
        margin: 0 0 5px;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: 17px;
        font-weight: 600;
    }

    .benefit-item p {
        margin: 0;

        color: var(--muted);
        font-size: 13px;
        line-height: 1.5;
    }

    /* Ajustes para tablets */
    @media (max-width: 900px) {
        padding: 70px 4% 55px;

        .contact-content {
            grid-template-columns: 1fr;
        }

        .contact-image {
            min-height: 400px;
        }

        .contact-image img {
            min-height: 400px;
            max-height: 520px;
        }

        .contact-form-wrapper {
            padding: 32px;
        }
    }

    /* Ajustes para celulares */
    @media (max-width: 600px) {
        padding: 55px 18px 40px;

        .section-heading {
            margin-bottom: 30px;
        }

        .eyebrow {
            font-size: 10px;
            letter-spacing: 4px;
        }

        .section-heading h2 {
            font-size: 36px;
        }

        .section-heading p {
            font-size: 14px;
            line-height: 1.6;
        }

        .contact-content {
            gap: 18px;
        }

        .contact-image {
            min-height: 310px;
            border-radius: 12px;
        }

        .contact-image img {
            min-height: 310px;
            max-height: 380px;
        }

        .image-caption {
            padding: 35px 17px 17px;
        }

        .image-caption p {
            font-size: 19px;
        }

        .contact-form-wrapper {
            padding: 27px 20px;
            border-radius: 12px;
        }

        .form-accent {
            top: 30px;
        }

        .contact-form-wrapper h3 {
            margin-bottom: 22px;
            font-size: 27px;
        }

        .form-group input {
            height: 46px;
        }

        .form-group input,
        .form-group textarea {
            font-size: 13px;
        }

        .form-buttons {
            grid-template-columns: 1fr;
            gap: 10px;
        }

        .submit-button,
        .whatsapp-button {
            min-height: 50px;
        }

        .contact-benefits {
            grid-template-columns: 1fr;
            gap: 10px;

            margin-top: 28px;
        }

        .benefit-item {
            justify-content: flex-start;

            padding: 12px 5px;

            border-right: 0;
            border-bottom: 1px solid rgba(189, 135, 48, 0.35);
        }

        .benefit-item:last-child {
            border-bottom: 0;
        }

        .benefit-item svg {
            width: 42px;
            height: 42px;
        }

        .benefit-item h4 {
            font-size: 16px;
        }
    }
`;

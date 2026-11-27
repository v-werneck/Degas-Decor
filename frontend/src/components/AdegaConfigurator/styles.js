import styled from "styled-components";

export const Container = styled.section`
    /* Cores principais da identidade visual DEGAS */
    --navy: #002248;
    --gold: #c9953b;
    --cream: #f7f4ee;
    --ink: #172536;
    --muted: #6d7178;

    width: 100%;
    padding: 90px max(5vw, 24px) 36px;

    color: var(--ink);
    background: #ffffff;

    /* Título principal da seção */
    .section-heading {
        text-align: center;
        margin: 0 auto 38px;
    }

    .eyebrow {
        color: var(--gold);
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 3px;
    }

    .section-heading h2,
    .builder h2,
    .quote-modal h2 {
        margin: 12px 0 8px;
        font-size: 32px;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: clamp(30px, 3vw, 44px);
        font-weight: 400;
    }

    .section-heading h2 span {
        color: var(--gold);
    }

    .section-heading p {
        margin: 0;

        color: var(--muted);
        font-size: 16px;
    }

    /* Cards dos três modelos */
    .product-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;

        max-width: 1250px;
        margin: 0 auto 42px;
    }

    .product-card {
        display: flex;
        flex-direction: column;

        min-width: 0;
        padding: 18px;

        border: 1px solid #e5dfd5;
        border-radius: 12px;

        background: #fffdfa;

        transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
    }

    .product-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 14px 32px rgba(0, 34, 72, 0.09);
    }

    .product-image-wrap {
        height: 260px;

        display: flex;
        align-items: center;
        justify-content: center;

        overflow: hidden;

        background: #fbf9f5;
        border-radius: 8px;
    }

    .product-image-wrap img {
        width: 100%;
        height: 100%;

        object-fit: contain;
    }

    .product-info {
        display: flex;
        flex: 1;
        flex-direction: column;
        align-items: flex-start;

        padding: 16px 4px 2px;
    }

    .product-info h3 {
        margin: 0 0 5px;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: 21px;
    }

    .dimensions {
        color: var(--gold);
        font-size: 13px;
        font-weight: 700;
    }

    .product-info p {
        min-height: 40px;
        margin: 9px 0 18px;

        color: var(--muted);
        font-size: 13px;
        line-height: 1.55;
    }

    /* Estilo padrão dos botões */
    button {
        cursor: pointer;
        font: inherit;
    }

    .details-button,
    .add-button,
    .quote-button {
        border: 1px solid var(--navy);
        border-radius: 5px;

        background: var(--navy);
        color: #ffffff;

        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1px;

        transition: 0.25s ease;
    }

    .details-button {
        width: 100%;
        margin-top: auto;
        padding: 13px 12px;
    }

    .details-button:hover,
    .add-button:hover,
    .quote-button:not(:disabled):hover {
        border-color: var(--gold);
        background: #123e6a;
    }

    /* Área principal de montagem */
    .builder {
        display: grid;
        grid-template-columns: minmax(290px, 360px) minmax(0, 1fr);
        gap: 24px;

        max-width: 1350px;
        margin: 0 auto;
        padding: 24px;

        border: 1px solid #e5dfd5;
        border-radius: 14px;

        background: var(--cream);
    }

    .builder-controls {
        padding: 12px 8px;
    }

    .builder h2 {
        margin: 7px 0 25px;
        font-size: 29px;
    }

    /* Etapas do configurador */
    .step-block {
        margin: 0 0 25px;
    }

    .step-block h3 {
        display: flex;
        align-items: center;
        gap: 9px;

        margin: 0 0 13px;

        color: var(--navy);
        font-size: 14px;
    }

    .step-block h3 > span {
        display: inline-grid;
        place-items: center;

        width: 25px;
        height: 25px;

        border-radius: 50%;

        background: var(--gold);
        color: #ffffff;

        font-size: 12px;
    }

    /* Opções de módulos */
    .module-options {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
    }

    .option {
        min-width: 0;
        padding: 8px 4px 10px;

        border: 1px solid #ded8ce;
        border-radius: 8px;

        background: #ffffff;
        color: var(--ink);

        font-size: 11px;

        transition: 0.2s ease;
    }

    .option img {
        display: block;

        width: 100%;
        height: 78px;

        margin-bottom: 4px;

        object-fit: contain;
    }

    .option.selected {
        border: 1.5px solid var(--gold);

        background: #fff8eb;
        box-shadow: 0 0 0 2px rgba(201, 149, 59, 0.12);
    }

    /* Opções de acabamento */
    .finish-options {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
    }

    .finish-option {
        display: grid;
        justify-items: center;
        gap: 7px;

        padding: 7px;

        border: 1px solid transparent;
        border-radius: 8px;

        background: transparent;
        color: var(--ink);

        font-size: 12px;
    }

    .finish-option.selected {
        border-color: var(--gold);
        background: #fff8eb;
    }

    .swatch {
        display: block;

        width: 100%;
        height: 43px;

        border: 1px solid rgba(0, 0, 0, 0.08);
        border-radius: 6px;

        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }

    .swatch.freijo {
        background-image: repeating-linear-gradient(
            90deg,
            rgba(40, 20, 5, 0.13) 0 1px,
            transparent 1px 5px
        );
    }

    .swatch.grafite {
        background-image: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.08),
            transparent
        );
    }

    .swatch.areia {
        background-image: repeating-linear-gradient(
            0deg,
            rgba(90, 70, 40, 0.05) 0 1px,
            transparent 1px 5px
        );
    }

    .finish-note {
        margin: 8px 0 0;

        color: var(--muted);
        font-size: 10px;
        line-height: 1.4;
    }

    /* Controle de quantidade */
    .quantity-control {
        display: flex;
        align-items: center;
        justify-content: space-between;

        width: 160px;
        height: 42px;

        border: 1px solid #ded8ce;
        border-radius: 7px;

        background: #ffffff;
    }

    .quantity-control button,
    .mini-quantity button {
        width: 42px;
        height: 100%;

        border: 0;

        background: transparent;
        color: var(--navy);

        font-size: 22px;
    }

    .quantity-control output {
        font-weight: 700;
    }

    .add-button {
        width: 100%;
        padding: 15px 12px;
    }

    .add-button span {
        margin-right: 8px;
        font-size: 17px;
    }

    /* Painel de visualização da composição */
    .composition-panel {
        min-width: 0;
        padding: 12px;

        border: 1px solid #e5dfd5;
        border-radius: 10px;

        background: #fffdfa;
    }

    .composition-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;

        padding: 3px 6px 14px;
    }

    .composition-heading h2 {
        margin: 5px 0 0;
        font-size: 26px;
    }

    .totals {
        display: grid;
        gap: 3px;

        color: var(--navy);
        font-size: 12px;
        text-align: right;
    }

    .totals span {
        color: var(--muted);
    }

    .preview-stage {
        min-height: 300px;

        display: flex;
        align-items: center;
        justify-content: center;

        overflow-x: auto;
        padding: 14px;

        border-radius: 8px;

        background: linear-gradient(
            135deg,
            #e6ded2,
            #f4eee5
        );
    }

    .empty-state {
        max-width: 270px;

        color: var(--navy);
        text-align: center;
    }

    .empty-icon {
        color: var(--gold);
        font-size: 42px;
    }

    .empty-state h3 {
        margin: 10px 0 5px;

        font-family: Georgia, serif;
        font-size: 23px;
    }

    .empty-state p {
        margin: 0;

        color: var(--muted);
        font-size: 13px;
        line-height: 1.5;
    }

    .preview-modules {
        display: flex;
        align-items: flex-end;
        justify-content: center;

        min-width: max-content;
        width: 100%;

        gap: 0;
    }

    .preview-module {
        width: clamp(110px, 19%, 205px);

        display: flex;
        flex: 0 1 auto;
        flex-direction: column;
        align-items: center;
    }

    .preview-module img {
        display: block;

        width: 100%;
        height: 275px;

        object-fit: contain;
        mix-blend-mode: multiply;
    }

    .preview-finish {
        display: inline-flex;
        align-items: center;
        gap: 5px;

        margin-top: 4px;
        padding: 4px 8px;

        border-radius: 20px;

        background: rgba(255, 255, 255, 0.8);
        color: var(--ink);

        font-size: 10px;
    }

    .preview-finish i {
        width: 9px;
        height: 9px;

        border-radius: 50%;
    }

    /* Lista de itens selecionados */
    .composition-list-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;

        margin: 16px 4px 8px;
    }

    .composition-list-heading h3 {
        margin: 0;

        color: var(--navy);
        font-family: Georgia, serif;
        font-size: 18px;
    }

    .clear-button {
        border: 0;

        background: none;
        color: #8a5c26;

        font-size: 11px;
        text-decoration: underline;
    }

    .empty-list {
        margin: 0 4px 12px;

        color: var(--muted);
        font-size: 12px;
    }

    .composition-list {
        display: grid;
        gap: 7px;
    }

    .composition-item {
        display: flex;
        align-items: center;
        gap: 10px;

        padding: 7px;

        border: 1px solid #eee8df;
        border-radius: 7px;
    }

    .composition-item > img {
        width: 43px;
        height: 55px;

        object-fit: contain;

        background: var(--cream);
        border-radius: 4px;
    }

    .item-description {
        display: grid;
        flex: 1;
        gap: 4px;

        min-width: 0;
    }

    .item-description strong {
        color: var(--navy);
        font-size: 12px;
    }

    .item-description span {
        color: var(--muted);
        font-size: 10px;
    }

    .mini-quantity {
        display: flex;
        align-items: center;

        height: 29px;

        border: 1px solid #e5dfd5;
        border-radius: 5px;
    }

    .mini-quantity button {
        width: 27px;
        font-size: 17px;
    }

    .mini-quantity span {
        min-width: 17px;
        font-size: 11px;
        text-align: center;
    }

    .remove-button {
        border: 0;

        background: none;
        color: #9a4b3d;

        font-size: 21px;
    }

    .quote-button {
        display: flex;
        align-items: center;
        justify-content: space-between;

        width: 100%;
        margin-top: 14px;
        padding: 15px 17px;
    }

    .quote-button:disabled {
        cursor: not-allowed;
        opacity: 0.45;
    }

    /* Benefícios apresentados abaixo do configurador */
    .benefits {
        display: grid;
        grid-template-columns: repeat(4, 1fr);

        max-width: 1250px;
        margin: 28px auto 0;
        padding: 18px 0;
    }

    .benefits > div {
        display: grid;
        justify-items: center;
        gap: 4px;

        padding: 8px;

        border-right: 1px solid #e5dfd5;

        text-align: center;
    }

    .benefits > div:last-child {
        border-right: 0;
    }

    .benefit-icon {
        color: var(--gold);
        font-size: 28px;
    }

    .benefits strong {
        color: var(--navy);
        font-size: 12px;
    }

    .benefits small {
        color: var(--muted);
        font-size: 10px;
    }

    /* Modal de solicitação de orçamento */
    .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;

        display: grid;
        place-items: center;

        padding: 20px;

        background: rgba(10, 18, 28, 0.62);
    }

    .quote-modal {
        position: relative;

        width: min(100%, 520px);
        padding: 32px;

        border-radius: 12px;

        background: #fffdfa;
        box-shadow: 0 20px 70px rgba(0, 0, 0, 0.25);
    }

    .quote-modal h2 {
        font-size: 30px;
    }

    .quote-modal p {
        color: var(--muted);
        font-size: 13px;
        line-height: 1.5;
    }

    .quote-modal pre {
        overflow: auto;
        white-space: pre-wrap;

        padding: 15px;

        border-radius: 7px;

        background: var(--cream);
        color: var(--ink);

        font: 12px/1.6 Arial, sans-serif;
    }

    .quote-modal small {
        display: block;
        margin-top: 8px;

        color: #9a4b3d;
    }

    .modal-close {
        position: absolute;
        top: 12px;
        right: 15px;

        border: 0;

        background: none;
        color: var(--navy);

        font-size: 27px;
    }

    /* Ajustes para tablets */
    @media (max-width: 950px) {
        .builder {
            grid-template-columns: 1fr;
        }

        .preview-stage {
            min-height: 260px;
        }

        .preview-module img {
            height: 230px;
        }
    }

    /* Ajustes para celulares */
    @media (max-width: 650px) {
        padding: 65px 16px 25px;

        .section-heading {
            margin-bottom: 25px;
        }

        .section-heading p {
            font-size: 13px;
            line-height: 1.5;
        }

        .product-grid {
            grid-template-columns: 1fr;
            gap: 13px;

            margin-bottom: 25px;
        }

        .product-card {
            display: grid;
            grid-template-columns: 120px 1fr;
            gap: 12px;

            padding: 10px;
        }

        .product-image-wrap {
            height: 170px;
        }

        .product-info {
            padding: 5px 0;
        }

        .product-info h3 {
            font-size: 17px;
        }

        .product-info p {
            min-height: 0;
            margin: 6px 0 10px;

            font-size: 11px;
        }

        .details-button {
            padding: 10px 6px;
            font-size: 9px;
        }

        .builder {
            padding: 13px;
            gap: 16px;
        }

        .builder h2 {
            font-size: 25px;
        }

        .composition-heading {
            align-items: flex-start;
        }

        .composition-heading h2 {
            font-size: 22px;
        }

        .totals {
            font-size: 10px;
        }

        .preview-stage {
            min-height: 210px;
            justify-content: flex-start;
        }

        .preview-module {
            width: 125px;
        }

        .preview-module img {
            height: 190px;
        }

        .composition-item {
            gap: 6px;
        }

        .item-description strong {
            font-size: 10px;
        }

        .item-description span {
            font-size: 9px;
        }

        .mini-quantity button {
            width: 22px;
        }

        .benefits {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px 0;
        }

        .benefits > div:nth-child(2) {
            border-right: 0;
        }

        .quote-modal {
            padding: 25px 18px;
        }
    }
`;

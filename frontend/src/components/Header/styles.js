
import styled from "styled-components";

export const Container = styled.header`
    width: calc(100% - 80px);
    max-width: 1280px;
    height: 110px;

    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);

    z-index: 20;

    display: flex;
    align-items: center;
    justify-content: space-between;

    background: transparent;

    img {
        width: 260px;
        height: auto;
        object-fit: contain;

        /* Logo branca */
        filter: brightness(0) invert(1);
    }

nav {
    ul {
        display: flex;
        align-items: center;
        gap: 55px;
        list-style: none;
    }

    a {
        position: relative;
        text-decoration: none;
        color: #FFFFFF;

        font-weight: 600;
        font-size: 18px;

        display: inline-block;
        padding: 10px 0;

        transition: color 0.3s ease;

        /* Linha dourada */
        &::after {
            content: "";
            position: absolute;

            left: 0;
            bottom: 0;

            width: 0;
            height: 3px;

            background: #D6B77A;

            transition: width 0.3s ease;
        }

        /* Hover azul */
        &:hover {
            color: #2070cc;
        }

        &:hover::after {
            width: 100%;
        }

        /* Página selecionada */
        &.active {
            color: #FFFFFF;
        }

        &.active::after {
            width: 100%;
        }
    }
}

    @media (max-width: 768px) {
        width: 100%;
        height: 85px;
        padding: 0 20px;

        img {
            width: 140px;
        }

        nav ul {
            gap: 15px;
        }

        nav a {
            font-size: 13px;
        }
    }
`;

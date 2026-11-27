
import styled from "styled-components";

export const Container = styled.main`
    width: 100%;
    min-height: 100vh;
    position: relative;

    .hero {
        width: 100%;
        height: 80vh;
        min-height: 650px;

        position: relative;
        display: flex;
        align-items: center;

        overflow: hidden;

        .hero-image {
            position: absolute;
            inset: 0;

            width: 100%;
            height: 100%;

            object-fit: cover;
            object-position: center;

            z-index: 0;
        }

        &::after {
            content: "";
            position: absolute;
            inset: 0;

            background: linear-gradient(
                90deg,
                rgba(0, 0, 0, 0.88) 0%,
                rgba(0, 0, 0, 0.65) 38%,
                rgba(0, 0, 0, 0.15) 75%,
                rgba(0, 0, 0, 0.05) 100%
            );

            z-index: 1;
        }

        .hero-content {
            width: 100%;
            max-width: 1250px;
            margin: 0 auto;
            padding: 100px 40px 40px;

            position: relative;
            z-index: 2;

            color: #FFFFFF;
        }

        .hero-subtitle {
            display: block;
            color: #D6B77A;

            font-size: 12px;
            font-weight: 600;
            letter-spacing: 4px;

            margin-bottom: 25px;
        }

        h1 {
            font-family: Georgia, serif;
            font-size: clamp(48px, 5.5vw, 82px);
            font-weight: 400;
            line-height: 1.08;
            letter-spacing: -2px;

            margin-bottom: 28px;

            span {
                color: #D6B77A;
            }
        }

        p {
            max-width: 490px;

            font-size: 18px;
            line-height: 1.8;
            font-weight: 300;

            color: rgba(255, 255, 255, 0.88);

            margin-bottom: 42px;
        }

        .hero-button {
            display: inline-flex;
            align-items: center;
            gap: 35px;

            padding: 19px 25px;

            background: #002248;
            border: 1px solid #D6B77A;

            color: #FFFFFF;
            text-decoration: none;

            font-size: 12px;
            font-weight: 600;
            letter-spacing: 1.5px;

            transition: all 0.4s ease;

            span {
                font-size: 20px;
                transition: transform 0.4s ease;
            }

            &:hover {
                background: #D6B77A;
                color: #002248;
                transform: translateY(-4px);

                span {
                    transform: translateX(5px);
                }
            }
        }
    }

    @media (max-width: 768px) {
        .hero {
            min-height: 650px;

            .hero-image {
                object-position: 60% center;
            }

            .hero-content {
                padding: 120px 25px 40px;
            }

            h1 {
                font-size: 48px;
            }

            p {
                font-size: 16px;
            }

            .hero-button {
                gap: 15px;
                padding: 16px 18px;
                font-size: 10px;
            }
        }
    }
`;

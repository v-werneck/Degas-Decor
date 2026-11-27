import { useMemo, useState } from "react";
import { Container } from "./styles";

import moduloBar from "../../assets/modulo-bar.png";
import moduloGarrafeiro from "../../assets/modulo-garrafeiro.png";
import moduloCristaleira from "../../assets/modulo-cristaleira.png";

// Modelos disponíveis no configurador
const modules = [
    {
        id: "bar",
        name: "Módulo Bar",
        shortName: "Bar",
        width: 1.0,
        dimensions: "1,00 m de largura",
        description: "Adega com bar integrado, nichos e espaço de apoio.",
        image: moduloBar,
    },
    {
        id: "garrafeiro",
        name: "Módulo Garrafeiro",
        shortName: "Garrafeiro",
        width: 0.8,
        dimensions: "0,80 m de largura",
        description: "Capacidade de referência para até 72 garrafas.",
        image: moduloGarrafeiro,
    },
    {
        id: "cristaleira",
        name: "Módulo Cristaleira",
        shortName: "Cristaleira",
        width: 0.8,
        dimensions: "0,80 m de largura",
        description: "Exposição elegante para taças, cristais e acessórios.",
        image: moduloCristaleira,
    },
];

// Acabamentos disponíveis
const finishes = [
    {
        id: "freijo",
        name: "Freijó",
        color: "#98623D",
    },
    {
        id: "grafite",
        name: "Grafite",
        color: "#454545",
    },
    {
        id: "areia",
        name: "Areia",
        color: "#D1C5B2",
    },
];

export function AdegaConfigurator() {
    // Estados das opções selecionadas
    const [selectedModule, setSelectedModule] = useState("bar");
    const [selectedFinish, setSelectedFinish] = useState("freijo");
    const [quantity, setQuantity] = useState(1);

    // Estado que guarda os módulos adicionados à composição
    const [composition, setComposition] = useState([]);

    // Estados do modal de orçamento
    const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
    const [copyStatus, setCopyStatus] = useState("");

    // Calcula a quantidade total de módulos
    const totalModules = useMemo(() => {
        return composition.reduce((total, item) => {
            return total + item.quantity;
        }, 0);
    }, [composition]);

    // Calcula a largura total da composição
    const totalWidth = useMemo(() => {
        return composition.reduce((total, item) => {
            const module = modules.find((entry) => {
                return entry.id === item.moduleId;
            });

            if (!module) {
                return total;
            }

            return total + module.width * item.quantity;
        }, 0);
    }, [composition]);

    // Prepara os módulos para exibição na pré-visualização
    const previewItems = useMemo(() => {
        return composition.flatMap((item) => {
            const module = modules.find((entry) => {
                return entry.id === item.moduleId;
            });

            if (!module) {
                return [];
            }

            return Array.from(
                { length: item.quantity },
                (_, index) => ({
                    ...module,
                    finishId: item.finishId,
                    instanceKey: `${item.id}-${index}`,
                })
            );
        });
    }, [composition]);

    // Adiciona o módulo selecionado à composição
    function addToComposition() {
        const newItemId = `${selectedModule}-${selectedFinish}-${Date.now()}`;

        setComposition((currentComposition) => {
            const existingItem = currentComposition.find((item) => {
                return (
                    item.moduleId === selectedModule &&
                    item.finishId === selectedFinish
                );
            });

            // Se o módulo já existe com o mesmo acabamento, soma a quantidade
            if (existingItem) {
                return currentComposition.map((item) => {
                    if (item.id === existingItem.id) {
                        return {
                            ...item,
                            quantity: item.quantity + quantity,
                        };
                    }

                    return item;
                });
            }

            // Caso contrário, adiciona um novo item
            return [
                ...currentComposition,
                {
                    id: newItemId,
                    moduleId: selectedModule,
                    finishId: selectedFinish,
                    quantity,
                },
            ];
        });

        setQuantity(1);
    }

    // Altera a quantidade de um item já adicionado
    function changeItemQuantity(id, amount) {
        setComposition((currentComposition) => {
            return currentComposition
                .map((item) => {
                    if (item.id === id) {
                        return {
                            ...item,
                            quantity: Math.max(0, item.quantity + amount),
                        };
                    }

                    return item;
                })
                .filter((item) => item.quantity > 0);
        });
    }

    // Remove um item da composição
    function removeItem(id) {
        setComposition((currentComposition) => {
            return currentComposition.filter((item) => {
                return item.id !== id;
            });
        });
    }

    // Limpa toda a composição
    function clearComposition() {
        setComposition([]);
    }

    // Monta o texto que será enviado para solicitar o orçamento
    function getCompositionText() {
        const lines = composition.map((item) => {
            const module = modules.find((entry) => {
                return entry.id === item.moduleId;
            });

            const finish = finishes.find((entry) => {
                return entry.id === item.finishId;
            });

            return `${module?.name}: ${item.quantity} unidade(s) — acabamento ${finish?.name}`;
        });

        const formattedWidth = totalWidth.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

        return [
            "Olá! Gostaria de solicitar um orçamento para esta composição DEGAS:",
            ...lines,
            `Quantidade total: ${totalModules} módulo(s)`,
            `Largura total estimada: ${formattedWidth} m`,
        ].join("\n");
    }

    // Copia o resumo da composição
    async function copyQuote() {
        try {
            await navigator.clipboard.writeText(getCompositionText());
            setCopyStatus("copied");
        } catch {
            setCopyStatus("copy-error");
        }
    }

    // Abre o modal de orçamento
    function openQuoteModal() {
        setCopyStatus("");
        setIsQuoteModalOpen(true);
    }

    // Fecha o modal de orçamento
    function closeQuoteModal() {
        setIsQuoteModalOpen(false);
        setCopyStatus("");
    }

    return (
        <Container id="modelos">
            {/* Título da seção */}
            <header className="section-heading">
                <span className="eyebrow">
                    CONFIGURADOR DEGAS
                </span>

                <h2>
                    Uma adega que cresce <span>com você.</span>
                </h2>

                <p>
                    Módulos inteligentes que se adaptam ao seu espaço e ao seu estilo de vida.
                </p>
            </header>

            {/* Cards com os modelos disponíveis */}
            <div className="product-grid">
                {modules.map((module) => (
                    <article className="product-card" key={module.id}>
                        <div className="product-image-wrap">
                            <img
                                src={module.image}
                                alt={module.name}
                            />
                        </div>

                        <div className="product-info">
                            <h3>{module.name}</h3>

                            <span className="dimensions">
                                {module.dimensions}
                            </span>

                            <p>{module.description}</p>

                            <button
                                type="button"
                                className="details-button"
                                onClick={() => {
                                    setSelectedModule(module.id);

                                    document
                                        .getElementById("montar-adega")
                                        ?.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                }}
                            >
                                SELECIONAR MÓDULO
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            {/* Área principal do configurador */}
            <section className="builder" id="montar-adega">

                {/* Painel de seleção */}
                <div className="builder-controls">
                    <span className="eyebrow">
                        PERSONALIZE
                    </span>

                    <h2>Monte sua composição</h2>

                    {/* Etapa 1: escolha do módulo */}
                    <div className="step-block">
                        <h3>
                            <span>1</span>
                            Escolha os módulos
                        </h3>

                        <div className="module-options">
                            {modules.map((module) => (
                                <button
                                    type="button"
                                    key={module.id}
                                    className={
                                        selectedModule === module.id
                                            ? "option selected"
                                            : "option"
                                    }
                                    onClick={() => {
                                        setSelectedModule(module.id);
                                    }}
                                    aria-pressed={selectedModule === module.id}
                                >
                                    <img
                                        src={module.image}
                                        alt=""
                                    />

                                    <span>{module.shortName}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Etapa 2: escolha do acabamento */}
                    <div className="step-block">
                        <h3>
                            <span>2</span>
                            Selecione o acabamento
                        </h3>

                        <div className="finish-options">
                            {finishes.map((finish) => (
                                <button
                                    type="button"
                                    key={finish.id}
                                    className={
                                        selectedFinish === finish.id
                                            ? "finish-option selected"
                                            : "finish-option"
                                    }
                                    onClick={() => {
                                        setSelectedFinish(finish.id);
                                    }}
                                    aria-pressed={selectedFinish === finish.id}
                                >
                                    <span
                                        className={`swatch ${finish.id}`}
                                        style={{
                                            backgroundColor: finish.color,
                                        }}
                                    />

                                    <span>{finish.name}</span>
                                </button>
                            ))}
                        </div>

                        <p className="finish-note">
                            O acabamento escolhido será aplicado aos próximos módulos adicionados.
                        </p>
                    </div>

                    {/* Etapa 3: escolha da quantidade */}
                    <div className="step-block">
                        <h3>
                            <span>3</span>
                            Defina a quantidade
                        </h3>

                        <div className="quantity-control">
                            <button
                                type="button"
                                onClick={() => {
                                    setQuantity((value) => {
                                        return Math.max(1, value - 1);
                                    });
                                }}
                                aria-label="Diminuir quantidade"
                            >
                                −
                            </button>

                            <output>{quantity}</output>

                            <button
                                type="button"
                                onClick={() => {
                                    setQuantity((value) => {
                                        return Math.min(20, value + 1);
                                    });
                                }}
                                aria-label="Aumentar quantidade"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="add-button"
                        onClick={addToComposition}
                    >
                        <span>＋</span>
                        ADICIONAR À COMPOSIÇÃO
                    </button>
                </div>

                {/* Painel de visualização da composição */}
                <div className="composition-panel">
                    <div className="composition-heading">
                        <div>
                            <span className="eyebrow">
                                VISUALIZAÇÃO
                            </span>

                            <h2>Sua composição</h2>
                        </div>

                        <div className="totals">
                            <strong>
                                {totalModules}{" "}
                                {totalModules === 1 ? "módulo" : "módulos"}
                            </strong>

                            <span>
                                {totalWidth.toLocaleString("pt-BR", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })}{" "}
                                m de largura
                            </span>
                        </div>
                    </div>

                    {/* Imagens dos módulos selecionados */}
                    <div className="preview-stage">
                        {previewItems.length === 0 ? (
                            <div className="empty-state">
                                <span className="empty-icon">▤</span>

                                <h3>Sua adega começa aqui.</h3>

                                <p>
                                    Escolha os módulos ao lado para visualizar sua composição.
                                </p>
                            </div>
                        ) : (
                            <div className="preview-modules">
                                {previewItems.map((item) => {
                                    const finish = finishes.find((entry) => {
                                        return entry.id === item.finishId;
                                    });

                                    return (
                                        <div
                                            className="preview-module"
                                            key={item.instanceKey}
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                            />

                                            <span
                                                className="preview-finish"
                                                title={`Acabamento ${finish?.name}`}
                                            >
                                                <i
                                                    style={{
                                                        backgroundColor: finish?.color,
                                                    }}
                                                />

                                                {finish?.name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Lista dos módulos adicionados */}
                    <div className="composition-list-heading">
                        <h3>Itens selecionados</h3>

                        {composition.length > 0 && (
                            <button
                                type="button"
                                className="clear-button"
                                onClick={clearComposition}
                            >
                                Limpar composição
                            </button>
                        )}
                    </div>

                    {composition.length === 0 ? (
                        <p className="empty-list">
                            Nenhum módulo adicionado ainda.
                        </p>
                    ) : (
                        <div className="composition-list">
                            {composition.map((item) => {
                                const module = modules.find((entry) => {
                                    return entry.id === item.moduleId;
                                });

                                const finish = finishes.find((entry) => {
                                    return entry.id === item.finishId;
                                });

                                return (
                                    <div
                                        className="composition-item"
                                        key={item.id}
                                    >
                                        <img
                                            src={module.image}
                                            alt=""
                                        />

                                        <div className="item-description">
                                            <strong>{module.name}</strong>

                                            <span>
                                                {finish.name} ·{" "}
                                                {module.width.toLocaleString("pt-BR", {
                                                    minimumFractionDigits: 2,
                                                })}{" "}
                                                m/un.
                                            </span>
                                        </div>

                                        <div className="mini-quantity">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    changeItemQuantity(item.id, -1);
                                                }}
                                                aria-label="Diminuir quantidade"
                                            >
                                                −
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    changeItemQuantity(item.id, 1);
                                                }}
                                                aria-label="Aumentar quantidade"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            className="remove-button"
                                            onClick={() => {
                                                removeItem(item.id);
                                            }}
                                            aria-label={`Remover ${module.name}`}
                                        >
                                            ×
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    <button
                        type="button"
                        className="quote-button"
                        disabled={composition.length === 0}
                        onClick={openQuoteModal}
                    >
                        SOLICITAR ORÇAMENTO
                        <span>→</span>
                    </button>
                </div>
            </section>

            {/* Benefícios da DEGAS */}
            <div className="benefits">
                <div>
                    <span className="benefit-icon">▦</span>
                    <strong>Design modular</strong>
                    <small>Monte do seu jeito</small>
                </div>

                <div>
                    <span className="benefit-icon">✧</span>
                    <strong>Acabamento premium</strong>
                    <small>Materiais selecionados</small>
                </div>

                <div>
                    <span className="benefit-icon">⚒</span>
                    <strong>Montagem especializada</strong>
                    <small>Instalação sob medida</small>
                </div>

                <div>
                    <span className="benefit-icon">⇢</span>
                    <strong>Envio para todo o Brasil</strong>
                    <small>Consulte condições</small>
                </div>
            </div>

            {/* Modal para solicitação de orçamento */}
            {isQuoteModalOpen && (
                <div
                    className="modal-backdrop"
                    role="presentation"
                    onClick={closeQuoteModal}
                >
                    <section
                        className="quote-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="quote-title"
                        onClick={(event) => {
                            event.stopPropagation();
                        }}
                    >
                        <button
                            className="modal-close"
                            type="button"
                            onClick={closeQuoteModal}
                            aria-label="Fechar"
                        >
                            ×
                        </button>

                        <span className="eyebrow">
                            DEGAS DECOR & PLANEJADOS
                        </span>

                        <h2 id="quote-title">
                            Sua composição está pronta.
                        </h2>

                        <p>
                            Copie o resumo abaixo para enviar à nossa equipe e solicitar seu orçamento.
                        </p>

                        <pre>{getCompositionText()}</pre>

                        <button
                            type="button"
                            className="quote-button"
                            onClick={copyQuote}
                        >
                            {copyStatus === "copied"
                                ? "RESUMO COPIADO!"
                                : "COPIAR RESUMO DO ORÇAMENTO"}
                        </button>

                        {copyStatus === "copy-error" && (
                            <small>
                                Não foi possível copiar automaticamente.
                                Selecione e copie o resumo acima.
                            </small>
                        )}
                    </section>
                </div>
            )}
        </Container>
    );
}

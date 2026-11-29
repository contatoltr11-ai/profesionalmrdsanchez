import { useEffect } from 'react';
import { storage } from '../utils/storage';
import { ga4Tracking } from '../utils/ga4Tracking';

interface LandingProps {
    onNavigate: (page: string) => void;
}

export default function Landing({ onNavigate }: LandingProps) {
    // ========================================
    // ✅ SISTEMA DE CAPTURA DE UTMs (PRESERVADO)
    // ========================================
    const captureUTMs = () => {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const utms: Record<string, string> = {};
            const utmParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
            utmParams.forEach(param => {
                const value = urlParams.get(param);
                if (value) utms[param] = value;
            });
            const clickIds = ['fbclid', 'gclid', 'ttclid'];
            clickIds.forEach(param => {
                const value = urlParams.get(param);
                if (value) utms[param] = value;
            });
            if (Object.keys(utms).length > 0) {
                localStorage.setItem('quiz_utms', JSON.stringify(utms));
                console.log('✅ UTMs capturadas:', utms);
            } else {
                console.log('ℹ️ Nenhuma UTM encontrada na URL');
            }
        } catch (error) {
            console.error('❌ Erro ao capturar UTMs:', error);
        }
    };

    useEffect(() => {
        captureUTMs();
        ga4Tracking.landingPageView();
    }, []);

    const handleCTAClick = (location: string) => {
        ga4Tracking.landingCTAClick(location);
        onNavigate('chat');
    };

    return (
        <div className="landing-container">
            <div className="content-wrapper">
                <main className="landing-main-simple">
                    {/* 0. PROGRESSO — o teste já começou */}
                    <div className="progress">
                        <div className="progress-bar"><span /></div>
                        <span className="progress-label">Tu análisis: 0%</span>
                    </div>

                    {/* 1. TÍTULO CURTO + PRINT — a cena do resultado (ela escreve para ele) */}
                    <h1 className="print-lead">Así le escribe ella cuando usas el <span className="hl">disparador correcto</span>:</h1>
                    <img
                        className="print-img"
                        src="/img/landing-print-whatsapp.webp"
                        width={780}
                        height={924}
                        alt="Conversación de WhatsApp: ella le escribe"
                        fetchPriority="high"
                        decoding="async"
                    />

                    {/* 2. BOTÕES — visíveis na primeira tela */}
                    <div className="cta-section">
                        <button className="cta-button" onClick={() => handleCTAClick('landing_si')}>
                            <span className="cta-glow"></span>
                            <span className="cta-text">SÍ, QUIERO SABER CUÁL ES EL MÍO →</span>
                        </button>
                        <button className="cta-secondary" onClick={() => handleCTAClick('landing_si_con_otro')}>
                            Sí, pero ya está con otro →
                        </button>
                    </div>

                    {/* 3. EXPLICAÇÃO — para quem rola */}
                    <p className="hero-headline">
                        Ella responde a 1 de 3 disparadores. <span className="hl">Si usas el equivocado, se aleja más.</span>
                    </p>
                    <p className="hero-sub">
                        Con el correcto, es ella la que te busca. Aunque te haya bloqueado, te deje en visto o ya esté con otro.
                    </p>
                    <p className="cta-micro">🔒 100% anónimo · 2 minutos · +9.000 hombres ya lo hicieron</p>
                </main>
            </div>

            <style jsx="true">{`
                .landing-container {
                    min-height: 100%;
                    background: #000;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                }
                .landing-container * { font-family: inherit; }
                .content-wrapper {
                    width: 100%;
                    max-width: 480px;
                    margin: 0 auto;
                    padding: 14px 16px 28px;
                }
                .landing-main-simple {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    gap: 14px;
                }

                /* ===== PROGRESSO ===== */
                .progress { width: 100%; display: flex; align-items: center; gap: 10px; }
                .progress-bar { flex: 1; height: 6px; border-radius: 6px; background: rgba(255,255,255,0.12); overflow: hidden; }
                .progress-bar span { display: block; width: 8%; height: 100%; background: #ff3b3b; border-radius: 6px; }
                .progress-label { font-size: 12px; color: rgba(255,255,255,0.6); white-space: nowrap; }

                /* ===== PRINT ===== */
                .print-lead {
                    font-size: 21px; line-height: 1.25; font-weight: 800;
                    color: #fff; letter-spacing: -0.2px; margin: 2px 0 0;
                }
                .print-img {
                    width: 100%; max-width: 300px; height: auto;
                    border-radius: 14px; display: block;
                    box-shadow: 0 6px 24px rgba(0,0,0,0.6);
                }

                /* ===== TÍTULO ===== */
                .hero-headline {
                    font-size: 20px; line-height: 1.3; font-weight: 800;
                    color: #fff; letter-spacing: -0.2px; margin: 18px 0 0;
                }
                .hl { color: #ff4d4d; }
                .hero-sub {
                    font-size: 16px; line-height: 1.45;
                    color: rgba(255,255,255,0.85); margin: 0;
                }

                /* ===== CTA ===== */
                .landing-container .cta-section { display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; margin: 6px 0 0; }
                .cta-button {
                    width: 100%;
                    background: linear-gradient(135deg, #ff3b3b 0%, #ff6b6b 100%);
                    color: #fff; border: none; border-radius: 14px;
                    padding: 17px 12px; font-size: 17px; font-weight: 800; letter-spacing: 0.2px;
                    cursor: pointer; position: relative; overflow: hidden;
                    box-shadow: 0 8px 24px rgba(255, 59, 59, 0.4);
                    animation: pulse-cta 2s ease-in-out infinite;
                }
                @keyframes pulse-cta {
                    0%, 100% { transform: scale(1); box-shadow: 0 8px 24px rgba(255, 59, 59, 0.4); }
                    50% { transform: scale(1.03); box-shadow: 0 12px 32px rgba(255, 59, 59, 0.7); }
                }
                .cta-text { position: relative; z-index: 2; }
                .cta-glow {
                    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.2), transparent);
                    animation: glow-slide 3s infinite; z-index: 1; pointer-events: none;
                }
                @keyframes glow-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
                .cta-secondary {
                    width: 100%; background: transparent; color: #fff;
                    border: 1.5px solid rgba(255,255,255,0.35); border-radius: 14px;
                    padding: 14px 16px; font-size: 16px; font-weight: 600; cursor: pointer;
                }
                .cta-secondary:active { background: rgba(255,255,255,0.08); }
                .cta-micro { font-size: 13px; color: rgba(255,255,255,0.55); margin: 2px 0 0; }
            `}</style>
        </div>
    );
}
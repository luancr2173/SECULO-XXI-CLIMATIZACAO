import { useEffect } from 'react';
import { bootstrap } from '../assets/js/app.js';

const images = Object.fromEntries(
  Object.entries(import.meta.glob('../assets/img/*', { eager: true, query: '?url', import: 'default' }))
    .map(([file, url]) => [file.split('/').pop(), url])
);

export default function App() {
  useEffect(() => {
    bootstrap();
  }, []);

  return (
    <>
      <div>
        <a className="skip" href="#conteudo">Pular para o conteúdo</a>
        <div className="bg-ambient" aria-hidden="true" />
        <canvas id="gl" aria-hidden="true" />
        <div className="curtain" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        <header className="top">
          <div className="top-inner">
            <a className="brand" href="#inicio">
              <img className="brand-mark" src={images['icone-branco.svg']} alt="" aria-hidden="true" />
              <span className="brand-text">
                <span className="brand-name">Século XXI</span>
                <span className="brand-sub">Climatização</span>
              </span>
            </a>
            <nav className="nav" aria-label="Navegação principal">
              <a href="#inicio" className="is-active">Início</a>
              <a href="#servicos">Serviços</a>
              <a href="#simulador">Simulador e Planos</a>
              <a href="#atendimento">Atendimento</a>
              <a href="#sobre">Sobre</a>
            </nav>
            <div className="top-cta">
              <a className="btn btn-primary btn-sm shine" data-magnet href="#simulador">
                Simular Agora
              </a>
            </div>
            <button className="burger" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-mobile">
              <span className="burger-lines" aria-hidden="true"><span /><span /><span /></span>
              <span>Menu</span>
            </button>
          </div>
        </header>
        <div className="mnav" id="menu-mobile" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Menu móvel">
          <button className="mnav-close" type="button">Fechar ✕</button>
          <div className="mnav-links">
            <a href="#inicio" className="is-active">Início</a>
            <a href="#servicos">Serviços</a>
            <a href="#simulador">Simulador e Planos</a>
            <a href="#atendimento">Atendimento</a>
            <a href="#sobre">Sobre</a>
          </div>
          <a className="btn btn-primary shine" href="https://wa.me/5561995850991?text=Ol%C3%A1%20S%C3%A9culo%20XXI!%20Quero%20agendar%20uma%20visita." target="_blank" rel="noopener">
            Falar no WhatsApp
          </a>
        </div>
        <main id="conteudo">
          <section className="hero" id="inicio" data-kb="1.6, 0.4, 0, 0.16, -0.42, -0.04, 0.4" data-kbm="0, 1.38, 0, 0.14, -0.25, 0, 0.46">
            <div className="slashes" aria-hidden="true" />
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="kicker">Santa Maria · Brasília, DF e região</p>
                <h1 data-split>
                  Conforto térmico com <span className="hl">cuidado humano.</span>
                </h1>
                <p className="hero-lead">
                  Instalação, higienização e manutenção de ar-condicionado com proteção dos seus móveis, limpeza depois do serviço e uma explicação clara em cada etapa.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-primary shine" data-magnet href="https://wa.me/5561995850991?text=Ol%C3%A1%20S%C3%A9culo%20XXI!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20instala%C3%A7%C3%A3o%20ou%20manuten%C3%A7%C3%A3o." target="_blank" rel="noopener">
                    Chamar no WhatsApp
                  </a>
                  <a className="btn btn-ghost" href="#simulador">
                    Calcular a capacidade
                  </a>
                </div>
                <div className="proof">
                  <div className="proof-item">
                    <strong>12 meses</strong>
                    <span>Garantia na instalação padrão</span>
                  </div>
                  <div className="proof-item">
                    <strong>Vácuo digital</strong>
                    <span>Teste antes da entrega</span>
                  </div>
                  <div className="proof-item">
                    <strong>Seg. a sáb.</strong>
                    <span>Atendimento das 8h às 19h</span>
                  </div>
                </div>
              </div>
              <div className="hero-visual">
                <div className="hero-stage is-loading">
                  <div className="gl-hitbox" title="Arraste para girar o aparelho" />
                  <svg className="fallback" viewBox="0 0 380 140" fill="none" aria-label="Ilustração de evaporadora Split Inverter">
                    <rect x={14} y={14} width={352} height={92} rx={20} fill="#F4F7FB" />
                    <rect x={28} y={84} width={324} height={6} rx={3} fill="#CBD5E1" />
                    <rect x={275} y={38} width={68} height={32} rx={6} fill="#080E16" />
                    <text x={290} y={60} fill="#38BDF8" fontFamily="monospace" fontWeight={700} fontSize={16}>21ªC</text>
                    <path d="M50 106h280" stroke="#38BDF8" strokeWidth={4} strokeLinecap="round" />
                  </svg>
                  <div className="hero-badge-human">
                    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx={12} cy={8} r={4} stroke="#F59E0B" strokeWidth={2} />
                      <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" stroke="#38BDF8" strokeWidth={2} strokeLinecap="round" />
                    </svg>
                    <div>
                      <strong>Atendimento humano</strong>
                      <span>Equipe própria uniformizada</span>
                    </div>
                  </div>
                </div>
                <p className="hero-scene-caption">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4.6 8.3A8 8 0 0 1 19 6l1.5 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M20.5 4v4h-4M19.4 15.7A8 8 0 0 1 5 18l-1.5-2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3.5 20v-4h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Arraste o aparelho para girar</span>
                </p>
              </div>
            </div>
          </section>
          <div className="strip" data-kb="3.4, -0.4, -1.5, 0.2, -0.7, 0.08, 0.52">
            <div className="strip-track" data-marquee>
              <span>Instalação Limpa e Sem Bagunça</span><span className="sep">·</span>
              <span>Higienização com Bolsa Coletora</span><span className="sep">·</span>
              <span>Vácuo Digital Obrigatório</span><span className="sep">·</span>
              <span>Atendimento Humano Sem Robôs</span><span className="sep">·</span>
              <span>Residencial &amp; Comercial</span><span className="sep">·</span>
            </div>
          </div>
          <section className="sec" data-kb="3.2, 0.2, -1.2, 0.12, -0.85, 0.05, 0.58">
            <div className="wrap">
              <div className="head">
                <div>
                  <p className="kicker">Jeito Século XXI</p>
                  <h2 data-split>Não é só instalar um aparelho. É cuidar do seu bem-estar.</h2>
                </div>
                <p>
                  Sabemos que abrir a porta de casa ou do escritório para prestadores exige confiança. Por isso, cada visita combina precisão técnica com respeito total ao seu ambiente.
                </p>
              </div>
              <div className="grid-3">
                <article className="card" data-glow data-reveal>
                  <div className="num">01</div>
                  <div className="card-ico" aria-hidden="true">
                    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
                    </svg>
                  </div>
                  <h3>Ambiente impecável após a obra</h3>
                  <p>Usamos lonas protetoras, coletor de pó na furação e fazemos a limpeza completa do local antes de encerrar o chamado.</p>
                </article>
                <article className="card" data-glow data-reveal>
                  <div className="num">02</div>
                  <div className="card-ico" aria-hidden="true">
                    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07 19.07 4.93" />
                    </svg>
                  </div>
                  <h3>Engenharia térmica sem atalhos</h3>
                  <p>Tubulação 100% cobre, isolamento térmico blindado, bomba de vácuo com vacuômetro digital e preservação da garantia de fábrica.</p>
                </article>
                <article className="card" data-glow data-reveal>
                  <div className="num">03</div>
                  <div className="card-ico" aria-hidden="true">
                    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <h3>Conversa clara e transparente</h3>
                  <p>Orçamento detalhado antes de começar, horário cumprido com aviso prévio e orientação prática para economizar na conta de luz.</p>
                </article>
              </div>
            </div>
          </section>
          <section className="sec" id="servicos" data-kb="-7, -0.2, -1.5, 0.18, 0.65, -0.05, 0.56">
            <div className="wrap">
              <div className="head">
                <div>
                  <p className="kicker">Nossas Especialidades</p>
                  <h2 data-split>Serviços para cuidar do seu conforto do início ao fim.</h2>
                </div>
                <p>
                  Atendemos apartamentos, casas, clínicas, escritórios e comércios com equipamentos multimarcas Split, Multi-Split, Cassete e Piso-Teto.
                </p>
              </div>
              <div className="bento">
                <a className="bento-card span-2x2" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20para%20instala%C3%A7%C3%A3o%20Split%20Inverter." target="_blank" rel="noopener" data-reveal>
                  <img className="bg" src={images["instalacao-residencial.webp"]} alt="Instalação de ar-condicionado split em residência" />
                  <div className="bento-top">
                    <span className="bento-num">01 — DESTAQUE</span>
                    <span className="bento-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="bento-bot">
                    <h3>Instalação Split Inverter Residencial</h3>
                    <p>Montagem, tubulação em cobre, vácuo digital, acabamento e proteção do ambiente durante o serviço.</p>
                  </div>
                </a>
                <a className="bento-card" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20agendar%20uma%20higieniza%C3%A7%C3%A3o%20profunda." target="_blank" rel="noopener" data-reveal>
                  <img className="bg" src={images["higienizacao-split.webp"]} alt="Higienização de aparelho split com bolsa coletora" />
                  <div className="bento-top">
                    <span className="bento-num">02</span>
                    <span className="bento-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="bento-bot">
                    <h3>Higienização Profunda</h3>
                    <p>Limpeza profunda com bolsa coletora e produto bactericida, sem molhar a parede.</p>
                  </div>
                </a>
                <a className="bento-card" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Preciso%20de%20manuten%C3%A7%C3%A3o%20corretiva%20no%20meu%20aparelho." target="_blank" rel="noopener" data-reveal>
                  <img className="bg" src={images["diagnostico-tecnico.webp"]} alt="Técnico avaliando uma unidade externa com instrumentos" />
                  <div className="bento-top">
                    <span className="bento-num">03</span>
                    <span className="bento-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="bento-bot">
                    <h3>Manutenção &amp; Carga de Gás</h3>
                    <p>Diagnóstico de falhas, reparos e recarga de gás quando necessária.</p>
                  </div>
                </a>
                <a className="bento-card" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20uma%20proposta%20de%20PMOC%20e%20manuten%C3%A7%C3%A3o%20comercial." target="_blank" rel="noopener" data-reveal>
                  <img className="bg" src={images["manutencao-comercial.webp"]} alt="Equipe técnica em manutenção de climatização comercial" />
                  <div className="bento-top">
                    <span className="bento-num">04 — EMPRESARIAL</span>
                    <span className="bento-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="bento-bot">
                    <h3>Climatização Comercial &amp; PMOC</h3>
                    <p>Planos recorrentes para empresas, clínicas e lojas, com cronograma e laudo PMOC.</p>
                  </div>
                </a>
                <a className="bento-card" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Estou%20em%20obra%20e%20preciso%20de%20pr%C3%A9-instala%C3%A7%C3%A3o%20de%20ar-condicionado." target="_blank" rel="noopener" data-reveal>
                  <img className="bg" src={images["instalacao-nivelamento.webp"]} alt="Preparação e nivelamento de instalação de ar-condicionado" />
                  <div className="bento-top">
                    <span className="bento-num">05 — EM OBRAS</span>
                    <span className="bento-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="bento-bot">
                    <h3>Pré-instalação em obras</h3>
                    <p>Preparação de tubulação, dreno e cabos durante reforma ou construção.</p>
                  </div>
                </a>
                <a className="bento-card" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Preciso%20desinstalar%20meu%20aparelho%20para%20mudan%C3%A7a." target="_blank" rel="noopener" data-reveal>
                  <img className="bg" src={images["diagnostico-tecnico.webp"]} alt="Aparelho de ar-condicionado preparado para retirada técnica" />
                  <div className="bento-top">
                    <span className="bento-num">06 — MUDANÇA</span>
                    <span className="bento-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="bento-bot">
                    <h3>Desinstalação para mudança</h3>
                    <p>Retirada cuidadosa do aparelho para transporte e reinstalação futura.</p>
                  </div>
                </a>
              </div>
              <p className="service-brands"><strong>Atendimento multimarcas:</strong> Daikin, LG Dual Inverter, Samsung WindFree, Gree, Midea Springer, Fujitsu, Elgin e Carrier.</p>
              <div className="head service-process-head">
                <div>
                  <p className="kicker">Como funciona</p>
                  <h2>Do primeiro contato até o aparelho funcionando.</h2>
                </div>
                <p>Sem formulários demorados. Combine o atendimento diretamente com a equipe.</p>
              </div>
              <div className="grid-3">
                <article className="card" data-glow>
                  <div className="num">01</div>
                  <h3>Envie uma foto ou o modelo</h3>
                  <p>Conte onde o aparelho será instalado ou explique o que está acontecendo.</p>
                </article>
                <article className="card" data-glow>
                  <div className="num">02</div>
                  <h3>Receba um orçamento claro</h3>
                  <p>Confira os materiais incluídos, o tempo estimado e as opções de pagamento antes da visita.</p>
                </article>
                <article className="card" data-glow>
                  <div className="num">03</div>
                  <h3>Serviço limpo e garantido</h3>
                  <p>A equipe protege o ambiente, testa o aparelho e explica o resultado antes de concluir.</p>
                </article>
              </div>
            </div>
          </section>
          <section className="promo" data-kb="2.6, 0.2, 0.2, 0.08, -0.35, 0.04, 0.78">
            <div className="wrap promo-grid">
              <div>
                <span className="tag tag-white">Combo promocional</span>
                <h2 data-split>Instalação + revisão com 20% de desconto.</h2>
                <p className="promo-lead">
                  Dimensionamento, instalação e a primeira higienização preventiva, programada seis meses depois. O desconto vale para essa higienização.
                </p>
                <div className="promo-actions">
                  <a className="btn btn-white shine" data-magnet href="#simulador">
                    Calcular a capacidade
                  </a>
                  <a className="btn btn-ghost" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20saber%20as%20condi%C3%A7%C3%B5es%20do%20Combo%20Instala%C3%A7%C3%A3o%20%2B%20Revis%C3%A3o." target="_blank" rel="noopener">
                    Consultar condições
                  </a>
                </div>
                <p className="promo-note">Indicado para aparelhos residenciais de 9.000 a 36.000 BTUs. Consulte as condições com a equipe.</p>
              </div>
              <div className="promo-box">
                <div className="promo-offer">
                  <strong>20%</strong>
                  <span>de desconto na primeira revisão</span>
                  <p>Agendada seis meses após a instalação, conforme condições da equipe.</p>
                </div>
              </div>
            </div>
          </section>
          <section className="sec" id="simulador" data-kb="0, 2.5, -3.4, 0.15, 0, 0, 0.38">
            <div className="wrap">
              <div className="head">
                <div>
                  <p className="kicker">Simulador de BTUs</p>
                  <h2 data-split>Descubra a capacidade recomendada para o seu ambiente.</h2>
                </div>
                <p>Informe o tamanho do cômodo, a incidência de sol e o serviço desejado. Envie a estimativa para a equipe pelo WhatsApp.</p>
              </div>
              <div className="sim" id="calc">
                <div className="sim-panel">
                  <p className="kicker">Estimativa personalizada</p>
                  <h3 style={{fontFamily: 'var(--font-display)', fontSize: 26, margin: '0 0 22px'}}>Dados do seu cômodo</h3>
                  <div className="sim-field">
                    <label htmlFor="sim-area"><span>Tamanho do ambiente</span><output id="sim-area-out" htmlFor="sim-area">18 m²</output></label>
                    <input className="sim-range" id="sim-area" type="range" min={9} max={55} step={1} defaultValue={18} />
                  </div>
                  <div className="sim-field">
                    <label><span>Incidência de sol</span></label>
                    <div className="sim-opts">
                      <button className="sim-opt is-selected" type="button" data-sun={600}>Sombra / pouco sol</button>
                      <button className="sim-opt" type="button" data-sun={750}>Sol da manhã</button>
                      <button className="sim-opt" type="button" data-sun={900}>Sol forte à tarde</button>
                    </div>
                  </div>
                  <div className="sim-field" style={{marginBottom: 0}}>
                    <label><span>Serviço desejado</span></label>
                    <div className="sim-opts">
                      <button className="sim-opt is-selected" type="button" data-svc="instalacao">Instalação</button>
                      <button className="sim-opt" type="button" data-svc="higienizacao">Higienização</button>
                      <button className="sim-opt" type="button" data-svc="combo">Combo + revisão</button>
                    </div>
                  </div>
                </div>
                <div className="sim-result">
                  <span className="tag tag-warm">Resultado recomendado</span>
                  <div className="sim-kpi">
                    <div className="sim-kpi-box">
                      <span>Capacidade sugerida</span>
                      <strong id="sim-btu">12.000 BTUs</strong>
                    </div>
                    <div className="sim-kpi-box">
                      <span>Benefício</span>
                      <strong id="sim-save" style={{fontSize: 17, color: 'var(--ink)'}}>Garantia de 12 meses + vácuo digital</strong>
                    </div>
                  </div>
                  <div className="sim-kpi-box" style={{marginBottom: 22}}>
                    <span>Serviço selecionado</span>
                    <strong id="sim-pkg" style={{fontSize: 20}}>Instalação Padrão Inverter</strong>
                  </div>
                  <a id="sim-wa" className="btn btn-primary shine" style={{width: '100%'}} href="https://wa.me/5561995850991" target="_blank" rel="noopener">Enviar simulação no WhatsApp</a>
                  <p style={{margin: '12px 0 0', fontSize: 13, color: 'var(--mute)'}}>A estimativa é uma referência. A equipe confirma as condições do ambiente e da rede elétrica durante a avaliação.</p>
                </div>
              </div>
              <div className="head plan-head">
                <div>
                  <p className="kicker">Planos transparentes</p>
                  <h2>Escolha o cuidado ideal para sua casa ou empresa.</h2>
                </div>
                <p>Todos os atendimentos incluem proteção do ambiente, checklist técnico e canal direto após o serviço.</p>
              </div>
              <div className="grid-3">
                <article className="card" data-glow>
                  <div className="num">01</div>
                  <h3>Residencial Essencial</h3>
                  <p>Instalação Split de até 18.000 BTUs, com até 3 metros de linha de cobre, suporte, isolamento e vácuo digital.</p>
                  <a className="btn btn-ghost btn-sm" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20consultar%20o%20valor%20do%20Plano%20Residencial%20Essencial." target="_blank" rel="noopener">Consultar valor</a>
                </article>
                <article className="card" data-glow>
                  <div className="num">02</div>
                  <h3>Combo Instalação + Revisão</h3>
                  <p>Instalação completa e primeira higienização preventiva programada para seis meses depois, com 20% de desconto nessa revisão.</p>
                  <a className="btn btn-primary btn-sm shine" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Combo%20Instala%C3%A7%C3%A3o%20%2B%20Revis%C3%A3o." target="_blank" rel="noopener">Consultar condições</a>
                </article>
                <article className="card" data-glow>
                  <div className="num">03</div>
                  <h3>Empresarial PMOC</h3>
                  <p>Manutenção recorrente para clínicas, escritórios e lojas, com cronograma, prioridade de atendimento e laudo.</p>
                  <a className="btn btn-ghost btn-sm" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20uma%20proposta%20do%20Plano%20Empresarial%20PMOC." target="_blank" rel="noopener">Pedir proposta</a>
                </article>
              </div>
            </div>
          </section>
          <section className="nums" data-kb="0, 2.4, -3.2, 0.2, 0, 0, 0.42">
            <div className="wrap nums-grid">
              <div className="num-cell">
                <b data-count={12} data-suffix=" meses">12 meses</b>
                <span>Garantia na mão de obra da instalação padrão</span>
              </div>
              <div className="num-cell">
                <b>Digital</b>
                <span>Vácuo e teste em cada instalação</span>
              </div>
              <div className="num-cell">
                <b data-count={6} data-suffix=" etapas">6 etapas</b>
                <span>Checklist técnico completo em cada atendimento</span>
              </div>
              <div className="num-cell">
                <b data-count={24} data-suffix="h">24h</b>
                <span>Prioridade de contato para emergências quando disponível</span>
              </div>
            </div>
          </section>
          <section className="sec gallery-section" data-kb="-3.3, 0.4, -2.0, 0.14, 0.55, 0, 0.48">
            <div className="wrap">
              <div className="gal-head">
                <div>
                  <p className="kicker">Na Prática</p>
                  <h2 style={{fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.6vw,44px)', margin: 0}}>Pessoas reais cuidando do seu conforto.</h2>
                </div>
              </div>
              <div className="gal-carousel">
                <div className="gal-track">
                  <article className="gal-item">
                    <img className="gallery-image-protection" src={images["instalacao-nivelamento.webp"]} alt="Técnico instalando ar-condicionado com manta de proteção no piso" loading="lazy" />
                    <div className="gal-cap">
                      <strong>Instalação com proteção</strong>
                      <p>Piso protegido e área de trabalho preparada antes da instalação.</p>
                    </div>
                  </article>
                  <article className="gal-item">
                    <img className="gallery-image-focus" src={images["higienizacao-split.webp"]} alt="Técnico higienizando ar-condicionado com bolsa coletora" loading="lazy" />
                    <div className="gal-cap">
                      <strong>Higienização com bolsa coletora</strong>
                      <p>Água e resíduos drenados direto para o reservatório, sem respingos na parede.</p>
                    </div>
                  </article>
                  <article className="gal-item">
                    <img src={images["manutencao-comercial.webp"]} alt="Dois técnicos trabalhando juntos na manutenção de equipamento comercial" loading="lazy" />
                    <div className="gal-cap">
                      <strong>Trabalho em equipe</strong>
                      <p>Profissionais atuando juntos para cuidar de sistemas de climatização comercial.</p>
                    </div>
                  </article>
                  <article className="gal-item">
                    <img src={images["diagnostico-tecnico.webp"]} alt="Técnico verificando a unidade externa com instrumentos de medição" loading="lazy" />
                    <div className="gal-cap">
                      <strong>Testes com instrumentos digitais</strong>
                      <p>Pressão, superaquecimento e estanqueidade conferidos ponto a ponto.</p>
                    </div>
                  </article>
                  <article className="gal-item">
                    <img src={images["instalacao-residencial.webp"]} alt="Técnico posicionando a unidade interna durante a instalação residencial" loading="lazy" />
                    <div className="gal-cap">
                      <strong>Instalação nivelada com precisão</strong>
                      <p>Conferimos o alinhamento do aparelho e o acabamento antes de concluir o serviço.</p>
                    </div>
                  </article>
                </div>
                <div className="gal-nav" role="group" aria-label="Navegação da galeria">
                  <button className="gal-btn" type="button" data-gal-prev aria-label="Foto anterior">←</button>
                  <div className="gal-dots" role="group" aria-label="Escolher diferencial">
                    <button className="gal-dot" type="button" data-gal-dot aria-label="Diferencial 1 de 5: Instalação com proteção" aria-pressed="true"></button>
                    <button className="gal-dot" type="button" data-gal-dot aria-label="Diferencial 2 de 5: Higienização com bolsa coletora" aria-pressed="false"></button>
                    <button className="gal-dot" type="button" data-gal-dot aria-label="Diferencial 3 de 5: Trabalho em equipe" aria-pressed="false"></button>
                    <button className="gal-dot" type="button" data-gal-dot aria-label="Diferencial 4 de 5: Testes com instrumentos digitais" aria-pressed="false"></button>
                    <button className="gal-dot" type="button" data-gal-dot aria-label="Diferencial 5 de 5: Instalação nivelada com precisão" aria-pressed="false"></button>
                  </div>
                  <button className="gal-btn" type="button" data-gal-next aria-label="Próxima foto">→</button>
                </div>
                <div className="gal-cta-row">
                  <a className="btn btn-primary shine" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20solicitar%20um%20or%C3%A7amento." target="_blank" rel="noopener">
                    Falar com um técnico
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section className="sec" id="atendimento" data-kb="-3.4, 0.2, -2.2, 0.12, 0.55, 0, 0.42">
            <div className="wrap">
              <div className="head">
                <div>
                  <p className="kicker">Atendimento regional</p>
                  <h2 data-split>Uma equipe para cada tipo de ambiente.</h2>
                </div>
                <p>Selecione uma área para conhecer o atendimento. A agenda é combinada diretamente com a equipe pelo WhatsApp.</p>
              </div>
              <div className="map-wrap">
                <div className="map-svg-box">
                  <div>
                    <p className="kicker">Santa Maria · Brasília, DF</p>
                    <h3 style={{fontFamily: 'var(--font-display)', fontSize: 26, margin: '0 0 18px'}}>Selecione uma zona no mapa</h3>
                  </div>
                  <svg className="map-svg" viewBox="0 0 560 360" fill="none" role="img" aria-label="Mapa esquemático interativo de atendimento">
                    <rect x={4} y={4} width={552} height={352} rx={18} fill="#0D3141" stroke="rgba(220,244,246,0.12)" />
                    <path d="M24 230 C160 190, 320 265, 536 185" stroke="rgba(112,222,212,0.18)" strokeWidth={18} strokeLinecap="round" />
                    <path d="M120 24 L260 336M360 28 L310 332M40 120 L520 120" stroke="rgba(220,244,246,0.09)" strokeWidth={7} strokeDasharray="10 10" />
                    <g className="map-pin is-active" data-zone="centro" tabIndex={0} role="button" aria-label="Centro e bairros próximos">
                      <circle className="pin-pulse" cx={275} cy={145} r={24} />
                      <circle className="pin-core" cx={275} cy={145} r={9} fill="#47CFC4" />
                      <text x={275} y={182} textAnchor="middle" fill="#F4F8FA" fontFamily="sans-serif" fontSize={13} fontWeight={700}>Centro &amp; Região</text>
                    </g>
                    <g className="map-pin" data-zone="residencial" tabIndex={0} role="button" aria-label="Condomínios e casas">
                      <circle className="pin-pulse" cx={145} cy={245} r={24} />
                      <circle className="pin-core" cx={145} cy={245} r={9} fill="#47CFC4" />
                      <text x={145} y={282} textAnchor="middle" fill="#F4F8FA" fontFamily="sans-serif" fontSize={13} fontWeight={700}>Condomínios</text>
                    </g>
                    <g className="map-pin" data-zone="empresarial" tabIndex={0} role="button" aria-label="Empresas e clínicas">
                      <circle className="pin-pulse" cx={430} cy={115} r={24} />
                      <circle className="pin-core" cx={430} cy={115} r={9} fill="#47CFC4" />
                      <text x={430} y={152} textAnchor="middle" fill="#F4F8FA" fontFamily="sans-serif" fontSize={13} fontWeight={700}>Empresas</text>
                    </g>
                  </svg>
                </div>
                <div className="unit-list">
                  <article className="unit-card hl" data-zone="centro">
                    <h3>Centro e bairros próximos</h3>
                    <p>A equipe busca atender no mesmo dia ou em até 24 horas úteis para emergências, conforme agenda.</p>
                    <a className="btn btn-primary btn-sm" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Preciso%20de%20atendimento%20na%20regi%C3%A3o%20central." target="_blank" rel="noopener">Consultar atendimento</a>
                  </article>
                  <article className="unit-card" data-zone="residencial">
                    <h3>Condomínios e casas</h3>
                    <p>Atendimento atento às regras do condomínio, à proteção dos espaços comuns e aos horários permitidos.</p>
                    <a className="btn btn-ghost btn-sm" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Preciso%20de%20atendimento%20em%20condom%C3%ADnio." target="_blank" rel="noopener">Agendar atendimento</a>
                  </article>
                  <article className="unit-card" data-zone="empresarial">
                    <h3>Empresas e clínicas</h3>
                    <p>Horários flexíveis, combinados para reduzir a interrupção do trabalho e do atendimento ao público.</p>
                    <a className="btn btn-ghost btn-sm" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Preciso%20de%20atendimento%20empresarial." target="_blank" rel="noopener">Falar com a equipe</a>
                  </article>
                </div>
              </div>
              <div className="head faq-head">
                <div>
                  <p className="kicker">Dúvidas frequentes</p>
                  <h2>Transparência antes mesmo da visita.</h2>
                </div>
                <p>Não encontrou sua dúvida? Fale com a equipe pelo WhatsApp.</p>
              </div>
              <div className="faq-list">
                <details className="faq" open>
                  <summary><span>Vocês fazem vácuo na tubulação? Por que isso importa?</span><span className="plus" aria-hidden="true">+</span></summary>
                  <div className="faq-body">Sim, em todas as instalações. O procedimento ajuda a retirar umidade e ar da tubulação, contribuindo para o funcionamento correto do aparelho e para preservar a garantia do fabricante.</div>
                </details>
                <details className="faq">
                  <summary><span>A higienização suja o quarto ou molha a parede?</span><span className="plus" aria-hidden="true">+</span></summary>
                  <div className="faq-body">A equipe usa uma bolsa coletora ligada a um reservatório e protege os móveis próximos para recolher a água e os resíduos do serviço.</div>
                </details>
                <details className="faq">
                  <summary><span>Com que frequência devo fazer a limpeza preventiva?</span><span className="plus" aria-hidden="true">+</span></summary>
                  <div className="faq-body">Em residências, a recomendação é uma limpeza completa a cada 6 a 12 meses, além da lavagem mensal dos filtros. Em empresas e clínicas, a frequência depende do uso e do plano de manutenção.</div>
                </details>
                <details className="faq">
                  <summary><span>Qual é a garantia dos serviços?</span><span className="plus" aria-hidden="true">+</span></summary>
                  <div className="faq-body">O site informa 12 meses de garantia na mão de obra da instalação e 90 dias nos serviços de manutenção corretiva e nas peças substituídas.</div>
                </details>
              </div>
            </div>
          </section>
          <section className="sec" id="sobre" data-kb="4.4, -0.1, -1.4, 0.1, -0.6, 0, 0.5">
            <div className="wrap split">
              <div className="split-media">
                <span className="tag">Gente cuidando de gente</span>
                <div className="frame-slant" style={{aspectRatio: '4/3'}}>
                  <img src={images["manutencao-comercial.webp"]} alt="Técnicos realizando manutenção em sistema de climatização comercial" loading="lazy" />
                </div>
              </div>
              <div>
                <p className="kicker">Por que escolher a Século XXI</p>
                <h2 style={{fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.8vw,46px)', lineHeight: '1.05', margin: '0 0 16px'}}>
                  Técnica rigorosa por dentro, trato humano por fora.
                </h2>
                <p style={{color: 'var(--mute)', margin: 0}}>
                  Serviço técnico excelente começa com escuta, pontualidade e cuidado com cada família ou equipe atendida.
                </p>
                <ul className="check-list">
                  <li>Apresentação da equipe e confirmação do horário de chegada.</li>
                  <li>Explicação simples antes de qualquer troca de peça ou serviço adicional.</li>
                  <li>Proteção do ambiente, cuidado no acabamento e acompanhamento depois da visita.</li>
                  <li>Orientações para ajudar você a usar e cuidar melhor do aparelho.</li>
                </ul>
                <a className="btn btn-primary shine" href="https://wa.me/5561995850991?text=Ol%C3%A1!%20Quero%20conhecer%20os%20servi%C3%A7os%20da%20S%C3%A9culo%20XXI." target="_blank" rel="noopener">Falar com a equipe</a>
              </div>
            </div>
          </section>
          <section className="sec" data-kb="2.2, 0.1, -0.6, 0.12, -0.45, 0, 0.72">
            <div className="wrap">
              <div className="cta">
                <div className="cta-wm" aria-hidden="true">XXI</div>
                <div className="cta-inner">
                  <span className="tag tag-warm">Atendimento Rápido</span>
                  <h2 data-split>Vamos cuidar do conforto do seu ambiente?</h2>
                  <p>
                    Chame nossa equipe no WhatsApp, envie uma foto do local ou o modelo do seu aparelho e receba um orçamento claro em poucos minutos.
                  </p>
                  <div className="hero-actions" style={{marginBottom: 0}}>
                    <a className="btn btn-primary shine" data-magnet href="https://wa.me/5561995850991?text=Ol%C3%A1%20S%C3%A9culo%20XXI!%20Quero%20agendar%20meu%20atendimento." target="_blank" rel="noopener">
                      Chamar no WhatsApp
                    </a>
                    <a className="btn btn-ghost" href="#atendimento">
                      Ver atendimento e dúvidas
                    </a>
                  </div>
                  <div className="cta-meta">
                    <span>Seg a Sáb · 08h às 19h</span>
                    <span>Residencial &amp; Comercial</span>
                    <span>Garantia de 12 meses</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <div className="footer-grid">
              <div className="footer-col">
                <a className="brand brand-footer" href="#inicio">
                  <img className="brand-full" src={images['logo-completa-branca.svg']} alt="Século XXI Climatização" />
                </a>
                <p style={{color: 'var(--mute)', fontSize: 14, margin: 0, maxWidth: '34ch'}}>
                  Montagem, instalação, higienização e manutenção de ar-condicionado com foco em conforto humano, limpeza e segurança técnica.
                </p>
              </div>
              <div className="footer-col">
                <h4>Navegação</h4>
                <ul>
                  <li><a href="#inicio">Início</a></li>
                  <li><a href="#servicos">Serviços</a></li>
                  <li><a href="#simulador">Simulador e Planos</a></li>
                  <li><a href="#atendimento">Atendimento e dúvidas</a></li>
                  <li><a href="#sobre">Sobre a empresa</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Serviços</h4>
                <ul>
                  <li><a href="#servicos">Instalação Split Inverter</a></li>
                  <li><a href="#servicos">Higienização Profunda</a></li>
                  <li><a href="#servicos">Manutenção e recarga</a></li>
                  <li><a href="#servicos">PMOC e comercial</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Contato Direto</h4>
                <ul>
                  <li><a href="https://wa.me/5561995850991" target="_blank" rel="noopener">WhatsApp: (61) 99585-0991</a></li>
                  <li><span style={{color: 'var(--mute)', fontSize: 14}}>Atendimento por WhatsApp</span></li>
                  <li><span style={{color: 'var(--mute)', fontSize: 14}}>Santa Maria — Brasília, DF</span></li>
                  <li><span style={{color: 'var(--mute)', fontSize: 14}}>Seg–Sáb · 08h às 19h</span></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 Século XXI Climatização — Atendimento em Santa Maria e região do DF.</span>
              <div className="motion-switch" role="group" aria-label="Controle de animações">
                <span>Animações:</span>
                <button type="button" data-motion="auto">Automáticas</button>
                <button type="button" data-motion="on">Ativadas</button>
                <button type="button" data-motion="off">Desativadas</button>
              </div>
            </div>
          </div>
        </footer>
        <a className="wa-float" href="https://wa.me/5561995850991?text=Ol%C3%A1%20S%C3%A9culo%20XXI!%20Gostaria%20de%20um%20or%C3%A7amento." target="_blank" rel="noopener" aria-label="Conversar no WhatsApp com a Século XXI">
          <svg width={28} height={28} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.4 1.3-1.94 1.38-.49.07-1.11.1-1.79-.12-.41-.13-.95-.31-1.63-.6-2.86-1.24-4.73-4.14-4.87-4.33-.14-.19-1.16-1.55-1.16-2.95 0-1.4.74-2.09 1-2.38.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.19-.29.39-.24.65-.15.26.1 1.67.79 1.96.93.29.15.48.22.55.34.07.12.07.69-.17 1.37Z" />
          </svg>
        </a>
      </div>
      
    </>
  );
}

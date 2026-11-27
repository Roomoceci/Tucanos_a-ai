import Image from "next/image";

const whatsappNumber = "5548998662384";
const whatsappUrl = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const products = [
  ["Açaí", "Cremoso e intenso", "O sabor autêntico da Amazônia, selecionado para chegar à sua mesa com qualidade e frescor.", "/produto-acai.webp"],
  ["Farinha", "Crocante e artesanal", "Farinha de mandioca com textura marcante, perfeita para acompanhar peixes, caldos e o açaí tradicional.", "/produto-farinha.webp"],
  ["Tucupi", "Ouro da Amazônia", "Caldo amarelo de personalidade única, indispensável no tacacá e em receitas cheias de história.", "/produto-tucupi.webp"],
  ["Goma", "Leve e versátil", "Goma fresca de mandioca para preparar tapiocas macias e muitas outras receitas do dia a dia.", "/produto-goma.webp"],
  ["Tapioca", "Tradição em cada grão", "Tapioca granulada selecionada, ideal para bolos, cuscuz, sobremesas e sabores afetivos do Norte.", "/produto-tapioca.webp"],
  ["Jambu", "Fresco e vibrante", "Folhas frescas de sabor marcante e leve dormência, essenciais no tacacá e em receitas típicas do Norte.", "/produto-jambu.webp"],
  ["Cupuaçu", "Aromático e tropical", "Fruta amazônica de polpa cremosa e sabor agridoce, perfeita para sucos, doces, cremes e sobremesas.", "/produto-cupuacu.webp"],
  ["Charque", "Curado e saboroso", "Carne bovina salgada e curada, de sabor intenso, ideal para receitas tradicionais e refeições cheias de personalidade.", "/produto-charque.webp"],
  ["Camarão salgado", "Intenso e tradicional", "Camarão salgado selecionado, ingrediente marcante em vatapás, farofas, caldos e pratos típicos do Norte.", "/produto-camarao-salgado.webp"],
];

function LeafMark() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" className="leaf-mark"><path d="M39 7C21 8 10 17 9 32c8 4 17 1 22-5 5-6 7-13 8-20Z"/><path d="M8 40c5-11 13-19 25-27"/></svg>;
}

function Brand() {
  return <span className="brand"><span className="brand-logo"><Image src="/logo-tucanos-acai-small.png" alt="" width={64} height={64} /></span><span><strong>Tucano&apos;s Açaí</strong><small>Sabores do Norte</small></span></span>;
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16.04 3.2A12.7 12.7 0 0 0 5.28 22.64L3.5 29l6.5-1.7A12.75 12.75 0 1 0 16.04 3.2Zm0 23.2a10.5 10.5 0 0 1-5.35-1.46l-.38-.22-3.86 1.01 1.03-3.76-.25-.39a10.5 10.5 0 1 1 8.81 4.82Zm5.76-7.86c-.31-.16-1.86-.92-2.15-1.02-.29-.11-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.37.24-.68.08-.32-.16-1.33-.49-2.54-1.57a9.5 9.5 0 0 1-1.76-2.19c-.18-.32-.02-.49.14-.65.14-.14.31-.37.47-.55.16-.19.21-.32.32-.53.1-.21.05-.39-.03-.55-.08-.16-.71-1.72-.98-2.35-.25-.62-.51-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.75.24 1.44.2 1.98.12.61-.09 1.86-.76 2.12-1.5.27-.74.27-1.37.19-1.5-.08-.14-.29-.21-.61-.37Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio">
        <Image src="/tucanos-hero.webp" alt="Açaí, farinha, tucupi, goma e tapioca sobre uma mesa de madeira" fill preload sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <header className="site-header page-shell">
          <a href="#inicio" aria-label="Tucanos Açaí - início"><Brand /></a>
          <nav aria-label="Navegação principal"><a href="#produtos">Produtos</a><a href="#historia">Nossa essência</a><a href="#contato">Contato</a></nav>
          <a className="header-cta" href={whatsappUrl("Olá! Gostaria de fazer um pedido na Tucanos Açaí.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span>Fazer pedido</span><b>↗</b></a>
        </header>
        <div className="hero-content page-shell">
          <p className="kicker"><span /> Do Norte do Pará para o Santinho</p>
          <h1>O sabor da Amazônia<br />perto de você.</h1>
          <p className="hero-copy">Produtos selecionados que carregam origem, tradição e o sabor verdadeiro da nossa terra.</p>
          <div className="hero-actions"><a className="button button-primary" href="#produtos">Conheça nossos produtos <span>↓</span></a><a className="text-link" href="#historia">Descubra nossa história <span>→</span></a></div>
        </div>
        <div className="hero-note page-shell"><span>Origem amazônica</span><i/><span>Seleção cuidadosa</span><i/><span>Sabor de verdade</span></div>
      </section>

      <section className="products-section" id="produtos"><div className="page-shell">
        <div className="section-heading"><div><p className="kicker kicker-dark"><span/> Nossa seleção</p><h2>Sabores que contam<br/>a nossa história.</h2></div><p>Da mandioca ao açaí, reunimos ingredientes essenciais da cozinha nortista para você sentir a Amazônia em cada receita.</p></div>
        <div className="product-grid">{products.map(([name, eyebrow, description, image], index) => <article className={`product-card ${index === 0 ? "featured" : ""}`} key={name}>
          <div className="product-photo"><Image src={image} alt={`${name} da Tucanos Açaí`} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw" /></div><div className="product-number">0{index + 1}</div>
          <div className="product-info"><p>{eyebrow}</p><h3>{name}</h3><span>{description}</span></div>
          <a href={whatsappUrl(`Olá! Gostaria de fazer um pedido de ${name}. Pode me informar os tamanhos, a disponibilidade e os valores?`)} target="_blank" rel="noopener noreferrer" aria-label={`Fazer pedido de ${name} pelo WhatsApp`}><span>Fazer pedido</span> <b>↗</b></a>
        </article>)}</div>
      </div></section>

      <section className="story-section" id="historia">
        <div className="story-art" aria-hidden="true"><div className="sun"/><div className="river river-one"/><div className="river river-two"/><LeafMark/></div>
        <div className="story-copy"><p className="kicker"><span/> Da raiz à mesa</p><h2>Mais que alimento.<br/>É cultura viva.</h2><p>A Tucanos Açaí nasceu do amor pelos sabores do Norte. Escolhemos produtos que respeitam a origem e mantêm viva a tradição de quem cultiva, prepara e compartilha.</p>
          <div className="story-values"><div><strong>01</strong><span>Origem<br/>selecionada</span></div><div><strong>02</strong><span>Qualidade<br/>em cada lote</span></div><div><strong>03</strong><span>Tradição<br/>amazônica</span></div></div>
        </div>
      </section>

      <section className="contact-section" id="contato"><div className="page-shell contact-box"><div><p className="kicker kicker-dark"><span/> Fale com a gente</p><h2>Leve o Norte<br/>para sua mesa.</h2><div className="service-location"><span aria-hidden="true">●</span><p><strong>Atendimento no Santinho</strong><small>Norte de Florianópolis · Santa Catarina</small></p></div></div><div className="contact-copy"><p>Os valores, tamanhos disponíveis e condições de entrega são informados diretamente pelo WhatsApp. Fale com a gente e monte seu pedido.</p><a className="button button-dark" href={whatsappUrl("Olá! Vim pelo catálogo da Tucanos Açaí. Gostaria de consultar os produtos e valores disponíveis.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Consultar pelo WhatsApp <span>↗</span></a><small>WhatsApp: (48) 99866-2384 · Valores e disponibilidade sob consulta</small></div></div></section>

      <footer><div className="page-shell footer-inner"><a href="#inicio"><Brand/></a><p>Do Norte do Pará para o Santinho, Florianópolis.</p><p>© {new Date().getFullYear()} Tucanos Açaí</p></div></footer>
      <a className="whatsapp-float" href={whatsappUrl("Olá! Vim pelo site da Tucanos Açaí e gostaria de fazer um pedido.")} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Tucanos Açaí pelo WhatsApp"><span className="whatsapp-label">Faça seu pedido</span><span className="whatsapp-icon"><WhatsAppIcon /></span></a>
    </main>
  );
}

// ===== ANALYTICS TRACKING =====
(function() {
  try {
    const data = new URLSearchParams();
    data.append('page', location.pathname + location.hash);
    data.append('referrer', document.referrer || '');
    data.append('lang', localStorage.getItem('fi_lang') || navigator.language?.substring(0,2) || 'pt');
    fetch('/api/analytics.php', { method: 'POST', body: data }).catch(function(){});
  } catch(e) {}
})();

// ===== TRANSLATIONS =====
const TRANSLATIONS = {
  pt: {
    'nav.servicos': 'Serviços', 'nav.portfolio': 'Portfólio', 'nav.clientes': 'Clientes',
    'nav.sobre': 'Sobre', 'nav.orcamento': 'Pedir Orçamento',
    'hero.badge': 'Luanda, Angola · B2B',
    'hero.h1': 'Onde a criatividade encontra<br /><em>a excelência visual</em>',
    'hero.p': 'Transformamos conceitos em comunicação visual de impacto. Soluções completas para empresas — desde impressão de grande formato até stands para as maiores feiras de Angola.',
    'hero.btn1': 'Pedir Orçamento', 'hero.btn2': 'Ver Serviços',
    'hero.stat1': 'Clientes B2B', 'hero.stat2': 'Áreas de Serviço', 'hero.stat3': 'Parque Gráfico',
    'dif.tag': 'Por que nos escolher', 'dif.h2': 'Os nossos diferenciais',
    'dif.p': 'Estrutura própria, equipa dedicada e tecnologia de ponta para servir empresas com exigência.',
    'dif.c1.h3': 'Agilidade', 'dif.c1.p': 'Prazos de entrega curtos sem comprometer a qualidade, através de processos otimizados.',
    'dif.c2.h3': 'Qualidade Superior', 'dif.c2.p': 'Equipamentos de última geração e materiais premium para acabamentos perfeitos.',
    'dif.c3.h3': 'Atendimento Dedicado', 'dif.c3.p': 'Cada cliente tem um gestor de projeto dedicado, do briefing à entrega final.',
    'serv.tag': 'O que fazemos', 'serv.h2': 'Soluções integradas<br />para a sua empresa',
    'serv.p': 'Da ideia à execução — cobrimos todas as etapas da comunicação visual do seu negócio.',
    's1.h3': 'Stands para Feiras', 's1.p': 'Projeto 3D personalizado, produção, montagem e desmontagem. Presença nas maiores feiras de Angola.',
    's1.i1': 'Projeto 3D exclusivo', 's1.i2': 'Montagem e desmontagem', 's1.i3': 'FILDA, FIB, Angotic', 's1.i4': 'Armazenamento para reutilização',
    's2.h3': 'Impressão Grande Formato', 's2.p': 'Outdoors, lonas, fachadas, mupis e painéis com tintas resistentes e alta resolução.',
    's2.i1': 'Outdoors', 's2.i2': 'Lonas e Fachadas', 's2.i3': 'Mupis e Painéis',
    's3.h3': 'Brindes Corporativos', 's3.p': 'Canecas, sacolas, blocos, mousepads e muito mais com a identidade da sua marca.',
    's3.i1': 'Canecas e Garrafas', 's3.i2': 'Blocos e Mousepads', 's3.i3': 'Sacolas ecológicas',
    's4.h3': 'Têxteis Personalizados', 's4.p': 'Fardamentos, t-shirts, bonés e aventais com serigrafia, bordado, sublimação ou vinil térmico.',
    's4.i1': 'T-shirts e Fardamentos', 's4.i2': 'Bonés e Aventais', 's4.i3': 'Diversas técnicas',
    's5.h3': 'Impressão Pequeno Formato', 's5.p': 'Cartões de visita, flyers, catálogos, etiquetas, convites e material corporativo.',
    's5.i1': 'Cartões de Visita', 's5.i2': 'Flyers e Catálogos', 's5.i3': 'Material Corporativo',
    's6.h3': 'Eventos Corporativos', 's6.p': 'Conceção, planeamento, produção e execução de eventos com supervisão profissional.',
    's6.i1': 'Conceção criativa', 's6.i2': 'Cenografia completa', 's6.i3': 'Supervisão no dia',
    's7.h3': 'Serviços Audiovisuais', 's7.p': 'Cobertura de eventos, vídeos institucionais, animações e fotografia profissional.',
    's7.i1': 'Vídeos Institucionais', 's7.i2': 'Fotografia Profissional', 's7.i3': 'Animações',
    's8.h3': 'EPI Personalizado', 's8.p': 'Personalização de equipamentos de proteção individual com a identidade visual da sua empresa.',
    's8.i1': 'Capacetes e Coletes', 's8.i2': 'Conformidade garantida', 's8.i3': 'Identificação corporativa',
    's9.h3': 'Carpintaria & Mobiliário', 's9.p': 'Carteiras escolares, cadeiras, secretárias, mesas de reunião e armários — produção própria e por medida.',
    's9.i1': 'Carteiras e cadeiras escolares', 's9.i2': 'Secretárias e mesas de reunião', 's9.i3': 'Armários e estantes', 's9.i4': 'Mobiliário por medida',
    's10.h3': 'Impressão Editorial', 's10.p': 'Livros, revistas, catálogos, brochuras e etiquetas com encadernação e acabamentos profissionais.',
    's10.i1': 'Livros e revistas', 's10.i2': 'Catálogos e brochuras', 's10.i3': 'Etiquetas e rótulos', 's10.i4': 'Acabamentos premium',
    'port.tag': 'Trabalhos realizados', 'port.h2': 'Projetos em destaque',
    'port.p': 'Cada trabalho é único — reflexo da identidade e objetivos específicos de cada cliente.',
    'port.all': 'Todos', 'port.stands': 'Stands', 'port.impressao': 'Impressão', 'port.brindes': 'Brindes', 'port.texteis': 'Têxteis', 'port.mobiliario': 'Mobiliário', 'port.editorial': 'Editorial',
    'proc.tag': 'Como trabalhamos', 'proc.h2': 'Do briefing à entrega<br />em 4 passos',
    'proc.s1.h3': 'Briefing', 'proc.s1.p': 'Recebemos o seu pedido, percebemos os objetivos, prazos e orçamento.',
    'proc.s2.h3': 'Proposta', 'proc.s2.p': 'Apresentamos proposta criativa e orçamento detalhado em até 24 horas.',
    'proc.s3.h3': 'Produção', 'proc.s3.p': 'Com aprovação confirmada, iniciamos com acompanhamento em tempo real.',
    'proc.s4.h3': 'Entrega', 'proc.s4.p': 'Entregamos no prazo combinado com garantia de qualidade em cada detalhe.',
    'cli.tag': 'Clientes que confiam em nós', 'cli.h2': 'Empresas que escolheram<br />a Factory Ideas',
    'cli.p': 'Orgulhamo-nos de servir as principais empresas do mercado angolano e internacional.',
    'sobre.tag': 'Quem somos', 'sobre.h2': 'Somos a Factory Ideas',
    'sobre.p1': 'Fundada em junho de 2024, a Factory Ideas nasceu da visão de revolucionar o mercado de comunicação visual em Angola. Em menos de dois anos, tornámo-nos referência no setor, servindo algumas das maiores empresas do país.',
    'sobre.p2': 'Somos especialistas em soluções B2B — trabalhamos com empresas que exigem qualidade, rigor e cumprimento de prazos. A nossa estrutura integrada em Luanda inclui showroom, parque gráfico de 300m² e frota própria.',
    'sobre.badge.strong': '2024', 'sobre.badge.span': 'Fundada em Junho',
    'sobre.v1.h': 'Excelência', 'sobre.v1.p': 'Os mais elevados padrões em todos os projetos.',
    'sobre.v2.h': 'Inovação', 'sobre.v2.p': 'Novas tecnologias para soluções diferenciadas.',
    'sobre.v3.h': 'Parceria', 'sobre.v3.p': 'Relações duradouras com total compreensão das necessidades.',
    'sobre.v4.h': 'Sustentabilidade', 'sobre.v4.p': 'Materiais ecológicos e processos responsáveis.',
    'sobre.btn': 'Fale Connosco',
    'feiras.tag': 'Onde estivemos', 'feiras.h2': 'Feiras onde marcámos presença',
    'cont.tag': 'Entre em contacto', 'cont.h2': 'Vamos trabalhar juntos?',
    'cont.p': 'Preencha o formulário ou fale diretamente connosco. Respondemos em menos de 24 horas.',
    'cont.morada': 'Morada', 'cont.tel': 'Telefone / WhatsApp', 'cont.email': 'Email',
    'cont.horario': 'Horário', 'cont.wa': 'Falar no WhatsApp',
    'cont.hours.text': 'Segunda a Sexta: 08h00 – 17h00<br />Sábados, Domingos e Feriados: Sob demanda',
    'cont.fn': 'Nome *', 'cont.fe': 'Empresa *', 'cont.ft': 'Telefone *', 'cont.fem': 'Email',
    'cont.fs': 'Serviço pretendido *', 'cont.fm': 'Mensagem *',
    'cont.fph.n': 'O seu nome', 'cont.fph.e': 'Nome da empresa',
    'cont.fph.t': '+244 9XX XXX XXX', 'cont.fph.em': 'email@empresa.com',
    'cont.fph.m': 'Descreva o seu projeto ou pedido de orçamento...',
    'cont.opts': ['Selecione um serviço','Stand para Feira','Impressão Grande Formato','Brindes Corporativos','Têxteis Personalizados','Impressão Pequeno Formato','Evento Corporativo','Serviços Audiovisuais','EPI Personalizado','Carpintaria e Mobiliário','Impressão Editorial','Outro'],
    'cont.submit': 'Enviar Pedido de Orçamento',
    'cont.success': '✅ Mensagem enviada com sucesso! Entraremos em contacto em breve.',
    'foot.p': 'Onde a criatividade encontra a excelência em comunicação visual. Luanda, Angola.',
    'foot.slogan': '"Questione, Inove, Experimente"',
    'foot.serv': 'Serviços', 'foot.emp': 'Empresa', 'foot.sobre': 'Sobre nós',
    'foot.processo': 'Como trabalhamos', 'foot.contacto': 'Contacto',
    'foot.copy': '© {year} Factory Ideas. Todos os direitos reservados. | Luanda, Angola',
    'wa.msg': 'Olá Factory Ideas! 👋\n\n*Nome:* {nome}\n*Empresa:* {empresa}\n*Telefone:* {telefone}\n{email}*Serviço:* {servico}\n\n*Mensagem:*\n{mensagem}',
  },
  en: {
    'nav.servicos': 'Services', 'nav.portfolio': 'Portfolio', 'nav.clientes': 'Clients',
    'nav.sobre': 'About', 'nav.orcamento': 'Request Quote',
    'hero.badge': 'Luanda, Angola · B2B',
    'hero.h1': 'Where creativity meets<br /><em>visual excellence</em>',
    'hero.p': "We transform concepts into impactful visual communication. Complete solutions for companies — from large format printing to stands at Angola's biggest trade fairs.",
    'hero.btn1': 'Request Quote', 'hero.btn2': 'View Services',
    'hero.stat1': 'B2B Clients', 'hero.stat2': 'Service Areas', 'hero.stat3': 'Graphics Facility',
    'dif.tag': 'Why choose us', 'dif.h2': 'Our differentials',
    'dif.p': 'Own infrastructure, dedicated team and cutting-edge technology to serve demanding companies.',
    'dif.c1.h3': 'Agility', 'dif.c1.p': 'Short delivery times without compromising quality, through optimised processes.',
    'dif.c2.h3': 'Superior Quality', 'dif.c2.p': 'State-of-the-art equipment and premium materials for perfect finishes.',
    'dif.c3.h3': 'Dedicated Service', 'dif.c3.p': 'Every client has a dedicated project manager, from briefing to final delivery.',
    'serv.tag': 'What we do', 'serv.h2': 'Integrated solutions<br />for your company',
    'serv.p': 'From idea to execution — we cover every stage of your business visual communication.',
    's1.h3': 'Trade Fair Stands', 's1.p': "Custom 3D design, production, setup and dismantling. Presence at Angola's biggest trade fairs.",
    's1.i1': 'Exclusive 3D Design', 's1.i2': 'Setup and Dismantling', 's1.i3': 'FILDA, FIB, Angotic', 's1.i4': 'Storage for Reuse',
    's2.h3': 'Large Format Printing', 's2.p': 'Billboards, banners, facades, bus shelters and panels with durable inks and high resolution.',
    's2.i1': 'Billboards', 's2.i2': 'Banners & Facades', 's2.i3': 'Bus Shelters & Panels',
    's3.h3': 'Corporate Gifts', 's3.p': 'Mugs, bags, notepads, mousepads and much more with your brand identity.',
    's3.i1': 'Mugs & Bottles', 's3.i2': 'Notepads & Mousepads', 's3.i3': 'Eco-friendly Bags',
    's4.h3': 'Custom Textiles', 's4.p': 'Uniforms, t-shirts, caps and aprons with screen printing, embroidery, sublimation or thermal vinyl.',
    's4.i1': 'T-shirts & Uniforms', 's4.i2': 'Caps & Aprons', 's4.i3': 'Various techniques',
    's5.h3': 'Small Format Printing', 's5.p': 'Business cards, flyers, catalogues, labels, invitations and corporate materials.',
    's5.i1': 'Business Cards', 's5.i2': 'Flyers & Catalogues', 's5.i3': 'Corporate Materials',
    's6.h3': 'Corporate Events', 's6.p': 'Design, planning, production and execution of events with professional supervision.',
    's6.i1': 'Creative Design', 's6.i2': 'Complete Scenography', 's6.i3': 'On-site Supervision',
    's7.h3': 'Audiovisual Services', 's7.p': 'Event coverage, institutional videos, animations and professional photography.',
    's7.i1': 'Institutional Videos', 's7.i2': 'Professional Photography', 's7.i3': 'Animations',
    's8.h3': 'Custom PPE', 's8.p': "Customisation of personal protective equipment with your company's visual identity.",
    's8.i1': 'Helmets & Vests', 's8.i2': 'Guaranteed Compliance', 's8.i3': 'Corporate Identification',
    's9.h3': 'Carpentry & Furniture', 's9.p': 'School desks, chairs, office desks, meeting tables and cabinets — in-house and custom-made production.',
    's9.i1': 'School desks & chairs', 's9.i2': 'Office desks & meeting tables', 's9.i3': 'Cabinets & shelving', 's9.i4': 'Custom-made furniture',
    's10.h3': 'Editorial Printing', 's10.p': 'Books, magazines, catalogues, brochures and labels with professional binding and finishing.',
    's10.i1': 'Books & magazines', 's10.i2': 'Catalogues & brochures', 's10.i3': 'Labels & stickers', 's10.i4': 'Premium finishing',
    'port.tag': 'Projects completed', 'port.h2': 'Featured Projects',
    'port.p': 'Each project is unique — reflecting the specific identity and objectives of each client.',
    'port.all': 'All', 'port.stands': 'Stands', 'port.impressao': 'Printing', 'port.brindes': 'Corporate Gifts', 'port.texteis': 'Textiles', 'port.mobiliario': 'Furniture', 'port.editorial': 'Editorial',
    'proc.tag': 'How we work', 'proc.h2': 'From briefing to delivery<br />in 4 steps',
    'proc.s1.h3': 'Briefing', 'proc.s1.p': 'We receive your request, understand objectives, deadlines and budget.',
    'proc.s2.h3': 'Proposal', 'proc.s2.p': 'We present a creative proposal and detailed quote within 24 hours.',
    'proc.s3.h3': 'Production', 'proc.s3.p': 'With confirmed approval, we start with real-time monitoring.',
    'proc.s4.h3': 'Delivery', 'proc.s4.p': 'We deliver on the agreed deadline with quality guarantee in every detail.',
    'cli.tag': 'Clients who trust us', 'cli.h2': 'Companies that chose<br />Factory Ideas',
    'cli.p': 'We proudly serve leading companies in the Angolan and international market.',
    'sobre.tag': 'Who we are', 'sobre.h2': 'We are Factory Ideas',
    'sobre.p1': "Founded in June 2024, Factory Ideas was born from the vision of revolutionising the visual communication market in Angola. In less than two years, we have become a reference in the sector, serving some of the country's largest companies.",
    'sobre.p2': "We specialise in B2B solutions — we work with companies that demand quality, rigour and deadline compliance. Our integrated facility in Luanda includes a showroom, 300m² graphics facility and own fleet.",
    'sobre.badge.strong': '2024', 'sobre.badge.span': 'Founded in June',
    'sobre.v1.h': 'Excellence', 'sobre.v1.p': 'The highest standards in all projects.',
    'sobre.v2.h': 'Innovation', 'sobre.v2.p': 'New technologies for differentiated solutions.',
    'sobre.v3.h': 'Partnership', 'sobre.v3.p': 'Lasting relationships with full understanding of needs.',
    'sobre.v4.h': 'Sustainability', 'sobre.v4.p': 'Ecological materials and responsible processes.',
    'sobre.btn': 'Contact Us',
    'feiras.tag': "Where we've been", 'feiras.h2': 'Trade Fairs where we participated',
    'cont.tag': 'Get in touch', 'cont.h2': "Let's work together?",
    'cont.p': 'Fill in the form or speak directly with us. We respond in less than 24 hours.',
    'cont.morada': 'Address', 'cont.tel': 'Phone / WhatsApp', 'cont.email': 'Email',
    'cont.horario': 'Hours', 'cont.wa': 'Chat on WhatsApp',
    'cont.hours.text': 'Monday to Friday: 08h00 – 17h00<br />Weekends & Public Holidays: On demand',
    'cont.fn': 'Name *', 'cont.fe': 'Company *', 'cont.ft': 'Phone *', 'cont.fem': 'Email',
    'cont.fs': 'Service required *', 'cont.fm': 'Message *',
    'cont.fph.n': 'Your name', 'cont.fph.e': 'Company name',
    'cont.fph.t': '+244 9XX XXX XXX', 'cont.fph.em': 'email@company.com',
    'cont.fph.m': 'Describe your project or quote request...',
    'cont.opts': ['Select a service','Trade Fair Stand','Large Format Printing','Corporate Gifts','Custom Textiles','Small Format Printing','Corporate Event','Audiovisual Services','Custom PPE','Carpentry & Furniture','Editorial Printing','Other'],
    'cont.submit': 'Send Quote Request',
    'cont.success': '✅ Message sent successfully! We will contact you shortly.',
    'foot.p': 'Where creativity meets excellence in visual communication. Luanda, Angola.',
    'foot.slogan': '"Question, Innovate, Experiment"',
    'foot.serv': 'Services', 'foot.emp': 'Company', 'foot.sobre': 'About us',
    'foot.processo': 'How we work', 'foot.contacto': 'Contact',
    'foot.copy': '© {year} Factory Ideas. All rights reserved. | Luanda, Angola',
    'wa.msg': 'Hello Factory Ideas! 👋\n\n*Name:* {nome}\n*Company:* {empresa}\n*Phone:* {telefone}\n{email}*Service:* {servico}\n\n*Message:*\n{mensagem}',
  },
  fr: {
    'nav.servicos': 'Services', 'nav.portfolio': 'Portfolio', 'nav.clientes': 'Clients',
    'nav.sobre': 'À propos', 'nav.orcamento': 'Demander un Devis',
    'hero.badge': 'Luanda, Angola · B2B',
    'hero.h1': "Là où la créativité rencontre<br /><em>l'excellence visuelle</em>",
    'hero.p': "Nous transformons des concepts en communication visuelle percutante. Solutions complètes pour les entreprises — de l'impression grand format aux stands pour les plus grandes foires d'Angola.",
    'hero.btn1': 'Demander un Devis', 'hero.btn2': 'Voir les Services',
    'hero.stat1': 'Clients B2B', 'hero.stat2': 'Domaines de Service', 'hero.stat3': 'Parc Graphique',
    'dif.tag': 'Pourquoi nous choisir', 'dif.h2': 'Nos atouts',
    'dif.p': 'Infrastructure propre, équipe dédiée et technologie de pointe pour servir les entreprises exigeantes.',
    'dif.c1.h3': 'Agilité', 'dif.c1.p': 'Délais de livraison courts sans compromettre la qualité, grâce à des processus optimisés.',
    'dif.c2.h3': 'Qualité Supérieure', 'dif.c2.p': 'Équipements de dernière génération et matériaux premium pour des finitions parfaites.',
    'dif.c3.h3': 'Service Dédié', 'dif.c3.p': "Chaque client dispose d'un chef de projet dédié, du briefing à la livraison finale.",
    'serv.tag': 'Ce que nous faisons', 'serv.h2': 'Solutions intégrées<br />pour votre entreprise',
    'serv.p': "De l'idée à l'exécution — nous couvrons toutes les étapes de la communication visuelle de votre entreprise.",
    's1.h3': 'Stands pour Foires', 's1.p': "Conception 3D personnalisée, production, montage et démontage. Présence aux plus grandes foires d'Angola.",
    's1.i1': 'Conception 3D exclusive', 's1.i2': 'Montage et démontage', 's1.i3': 'FILDA, FIB, Angotic', 's1.i4': 'Stockage pour réutilisation',
    's2.h3': 'Impression Grand Format', 's2.p': 'Panneaux, bâches, façades, abribus et panneaux avec des encres résistantes et haute résolution.',
    's2.i1': 'Panneaux publicitaires', 's2.i2': 'Bâches et Façades', 's2.i3': 'Abribus et Panneaux',
    's3.h3': "Cadeaux d'Entreprise", 's3.p': "Tasses, sacs, blocs-notes, tapis de souris et bien plus avec l'identité de votre marque.",
    's3.i1': 'Tasses et Bouteilles', 's3.i2': 'Blocs-notes et Tapis de souris', 's3.i3': 'Sacs écologiques',
    's4.h3': 'Textiles Personnalisés', 's4.p': 'Uniformes, t-shirts, casquettes et tabliers en sérigraphie, broderie, sublimation ou vinyle thermique.',
    's4.i1': 'T-shirts et Uniformes', 's4.i2': 'Casquettes et Tabliers', 's4.i3': 'Diverses techniques',
    's5.h3': 'Impression Petit Format', 's5.p': "Cartes de visite, flyers, catalogues, étiquettes, invitations et matériel d'entreprise.",
    's5.i1': 'Cartes de Visite', 's5.i2': 'Flyers et Catalogues', 's5.i3': "Matériel d'Entreprise",
    's6.h3': "Événements d'Entreprise", 's6.p': "Conception, planification, production et exécution d'événements avec supervision professionnelle.",
    's6.i1': 'Conception créative', 's6.i2': 'Scénographie complète', 's6.i3': 'Supervision le jour J',
    's7.h3': 'Services Audiovisuels', 's7.p': "Couverture d'événements, vidéos institutionnelles, animations et photographie professionnelle.",
    's7.i1': 'Vidéos Institutionnelles', 's7.i2': 'Photographie Professionnelle', 's7.i3': 'Animations',
    's8.h3': 'EPI Personnalisé', 's8.p': "Personnalisation des équipements de protection individuelle avec l'identité visuelle de votre entreprise.",
    's8.i1': 'Casques et Gilets', 's8.i2': 'Conformité garantie', 's8.i3': 'Identification corporative',
    's9.h3': 'Menuiserie & Mobilier', 's9.p': 'Pupitres scolaires, chaises, bureaux, tables de réunion et armoires — production propre et sur mesure.',
    's9.i1': 'Pupitres et chaises scolaires', 's9.i2': 'Bureaux et tables de réunion', 's9.i3': 'Armoires et étagères', 's9.i4': 'Mobilier sur mesure',
    's10.h3': 'Impression Éditoriale', 's10.p': 'Livres, magazines, catalogues, brochures et étiquettes avec reliure et finitions professionnelles.',
    's10.i1': 'Livres et magazines', 's10.i2': 'Catalogues et brochures', 's10.i3': 'Étiquettes et autocollants', 's10.i4': 'Finitions premium',
    'port.tag': 'Réalisations', 'port.h2': 'Projets en vedette',
    'port.p': "Chaque projet est unique — reflet de l'identité et des objectifs spécifiques de chaque client.",
    'port.all': 'Tous', 'port.stands': 'Stands', 'port.impressao': 'Impression', 'port.brindes': 'Cadeaux', 'port.texteis': 'Textile', 'port.mobiliario': 'Mobilier', 'port.editorial': 'Éditorial',
    'proc.tag': 'Comment nous travaillons', 'proc.h2': 'Du briefing à la livraison<br />en 4 étapes',
    'proc.s1.h3': 'Briefing', 'proc.s1.p': 'Nous recevons votre demande, comprenons les objectifs, délais et budget.',
    'proc.s2.h3': 'Proposition', 'proc.s2.p': 'Nous présentons une proposition créative et un devis détaillé en 24 heures.',
    'proc.s3.h3': 'Production', 'proc.s3.p': "Avec l'approbation confirmée, nous démarrons avec un suivi en temps réel.",
    'proc.s4.h3': 'Livraison', 'proc.s4.p': 'Nous livrons dans les délais convenus avec une garantie de qualité à chaque détail.',
    'cli.tag': 'Clients qui nous font confiance', 'cli.h2': 'Entreprises qui ont choisi<br />Factory Ideas',
    'cli.p': 'Nous sommes fiers de servir les principales entreprises du marché angolais et international.',
    'sobre.tag': 'Qui sommes-nous', 'sobre.h2': 'Nous sommes Factory Ideas',
    'sobre.p1': "Fondée en juin 2024, Factory Ideas est née de la vision de révolutionner le marché de la communication visuelle en Angola. En moins de deux ans, nous sommes devenus une référence dans le secteur, servant certaines des plus grandes entreprises du pays.",
    'sobre.p2': "Nous sommes spécialisés dans les solutions B2B — nous travaillons avec des entreprises qui exigent qualité, rigueur et respect des délais. Notre infrastructure intégrée à Luanda comprend un showroom, un parc graphique de 300m² et une flotte propre.",
    'sobre.badge.strong': '2024', 'sobre.badge.span': 'Fondée en Juin',
    'sobre.v1.h': 'Excellence', 'sobre.v1.p': 'Les plus hauts standards dans tous les projets.',
    'sobre.v2.h': 'Innovation', 'sobre.v2.p': 'Nouvelles technologies pour des solutions différenciées.',
    'sobre.v3.h': 'Partenariat', 'sobre.v3.p': 'Relations durables avec une compréhension totale des besoins.',
    'sobre.v4.h': 'Durabilité', 'sobre.v4.p': 'Matériaux écologiques et processus responsables.',
    'sobre.btn': 'Contactez-nous',
    'feiras.tag': 'Où nous étions', 'feiras.h2': 'Foires auxquelles nous avons participé',
    'cont.tag': 'Contactez-nous', 'cont.h2': 'Travaillons ensemble?',
    'cont.p': 'Remplissez le formulaire ou parlez-nous directement. Nous répondons en moins de 24 heures.',
    'cont.morada': 'Adresse', 'cont.tel': 'Téléphone / WhatsApp', 'cont.email': 'Email',
    'cont.horario': 'Horaires', 'cont.wa': 'Parler sur WhatsApp',
    'cont.hours.text': 'Lundi au Vendredi: 08h00 – 17h00<br />Week-ends et Jours fériés: Sur demande',
    'cont.fn': 'Nom *', 'cont.fe': 'Entreprise *', 'cont.ft': 'Téléphone *', 'cont.fem': 'Email',
    'cont.fs': 'Service souhaité *', 'cont.fm': 'Message *',
    'cont.fph.n': 'Votre nom', 'cont.fph.e': "Nom de l'entreprise",
    'cont.fph.t': '+244 9XX XXX XXX', 'cont.fph.em': 'email@entreprise.com',
    'cont.fph.m': 'Décrivez votre projet ou votre demande de devis...',
    'cont.opts': ['Sélectionner un service','Stand pour Foire','Impression Grand Format',"Cadeaux d'Entreprise",'Textiles Personnalisés','Impression Petit Format',"Événement d'Entreprise",'Services Audiovisuels','EPI Personnalisé','Menuiserie & Mobilier','Impression Éditoriale','Autre'],
    'cont.submit': 'Envoyer la Demande de Devis',
    'cont.success': '✅ Message envoyé avec succès! Nous vous contacterons bientôt.',
    'foot.p': "Là où la créativité rencontre l'excellence en communication visuelle. Luanda, Angola.",
    'foot.slogan': '"Questionnez, Innovez, Expérimentez"',
    'foot.serv': 'Services', 'foot.emp': 'Entreprise', 'foot.sobre': 'À propos',
    'foot.processo': 'Comment nous travaillons', 'foot.contacto': 'Contact',
    'foot.copy': '© {year} Factory Ideas. Tous droits réservés. | Luanda, Angola',
    'wa.msg': 'Bonjour Factory Ideas! 👋\n\n*Nom:* {nome}\n*Entreprise:* {empresa}\n*Téléphone:* {telefone}\n{email}*Service:* {servico}\n\n*Message:*\n{mensagem}',
  },
  zh: {
    'nav.servicos': '服务', 'nav.portfolio': '作品集', 'nav.clientes': '客户',
    'nav.sobre': '关于我们', 'nav.orcamento': '申请报价',
    'hero.badge': '罗安达，安哥拉 · B2B',
    'hero.h1': '创意与<br /><em>视觉卓越</em>的交汇点',
    'hero.p': '我们将概念转化为有影响力的视觉传播。为企业提供完整解决方案——从大幅面印刷到安哥拉最大贸易展览的展台。',
    'hero.btn1': '申请报价', 'hero.btn2': '查看服务',
    'hero.stat1': 'B2B客户', 'hero.stat2': '服务领域', 'hero.stat3': '印刷工厂',
    'dif.tag': '为什么选择我们', 'dif.h2': '我们的优势',
    'dif.p': '自有设施、专属团队和尖端技术，为要求严格的企业提供服务。',
    'dif.c1.h3': '敏捷性', 'dif.c1.p': '通过优化流程，在不影响质量的前提下缩短交货时间。',
    'dif.c2.h3': '卓越品质', 'dif.c2.p': '最新设备和优质材料，实现完美的最终效果。',
    'dif.c3.h3': '专属服务', 'dif.c3.p': '每位客户都有专属项目经理，从简报到最终交付全程跟进。',
    'serv.tag': '我们的业务', 'serv.h2': '为您的企业提供<br />一体化解决方案',
    'serv.p': '从创意到执行——涵盖企业视觉传播的每个环节。',
    's1.h3': '贸易展台', 's1.p': '定制3D设计、生产、搭建和拆除。参与安哥拉最大的贸易展览。',
    's1.i1': '独家3D设计', 's1.i2': '搭建与拆除', 's1.i3': 'FILDA, FIB, Angotic', 's1.i4': '重复使用储存',
    's2.h3': '大幅面印刷', 's2.p': '广告牌、横幅、外墙、候车亭和面板，使用耐用油墨和高分辨率。',
    's2.i1': '广告牌', 's2.i2': '横幅和外墙', 's2.i3': '候车亭和面板',
    's3.h3': '企业礼品', 's3.p': '马克杯、袋子、记事本、鼠标垫等，印有您的品牌标识。',
    's3.i1': '马克杯和水瓶', 's3.i2': '记事本和鼠标垫', 's3.i3': '环保袋',
    's4.h3': '定制服装', 's4.p': '制服、T恤、帽子和围裙，采用丝印、刺绣、升华或热转印工艺。',
    's4.i1': 'T恤和制服', 's4.i2': '帽子和围裙', 's4.i3': '多种工艺',
    's5.h3': '小幅面印刷', 's5.p': '名片、传单、目录、标签、邀请函和企业宣传材料。',
    's5.i1': '名片', 's5.i2': '传单和目录', 's5.i3': '企业宣传材料',
    's6.h3': '企业活动', 's6.p': '专业团队负责活动的设计、规划、制作和执行。',
    's6.i1': '创意设计', 's6.i2': '完整场景布置', 's6.i3': '现场监督',
    's7.h3': '影音服务', 's7.p': '活动报道、企业宣传片、动画和专业摄影。',
    's7.i1': '企业宣传片', 's7.i2': '专业摄影', 's7.i3': '动画',
    's8.h3': '定制个人防护装备', 's8.p': '为个人防护设备添加企业视觉标识。',
    's8.i1': '头盔和背心', 's8.i2': '合规保证', 's8.i3': '企业标识',
    's9.h3': '木工与家具', 's9.p': '学生课桌、椅子、办公桌、会议桌和文件柜——自主生产和定制。',
    's9.i1': '学生课桌椅', 's9.i2': '办公桌和会议桌', 's9.i3': '文件柜和书架', 's9.i4': '定制家具',
    's10.h3': '书刊印刷', 's10.p': '书籍、杂志、目录、手册和标签，专业装订与表面处理。',
    's10.i1': '书籍和杂志', 's10.i2': '目录和手册', 's10.i3': '标签和贴纸', 's10.i4': '高级表面处理',
    'port.tag': '已完成项目', 'port.h2': '精选项目',
    'port.p': '每个项目都是独一无二的——体现每位客户的特定身份和目标。',
    'port.all': '全部', 'port.stands': '展台', 'port.impressao': '印刷', 'port.brindes': '企业礼品', 'port.texteis': '服装', 'port.mobiliario': '家具', 'port.editorial': '书刊',
    'proc.tag': '我们的工作方式', 'proc.h2': '从简报到交付<br />4个步骤',
    'proc.s1.h3': '简报', 'proc.s1.p': '接收您的需求，了解目标、时间表和预算。',
    'proc.s2.h3': '方案', 'proc.s2.p': '在24小时内提交创意方案和详细报价。',
    'proc.s3.h3': '生产', 'proc.s3.p': '确认批准后，开始生产并提供实时跟进。',
    'proc.s4.h3': '交付', 'proc.s4.p': '按时交付，每个细节都有质量保证。',
    'cli.tag': '信赖我们的客户', 'cli.h2': '选择Factory Ideas的<br />企业',
    'cli.p': '我们自豪地为安哥拉和国际市场的领先企业提供服务。',
    'sobre.tag': '关于我们', 'sobre.h2': '我们是Factory Ideas',
    'sobre.p1': 'Factory Ideas于2024年6月创立，诞生于革新安哥拉视觉传播市场的愿景。不到两年，我们已成为行业标杆，服务于该国一些最大的企业。',
    'sobre.p2': '我们专注于B2B解决方案——与要求质量、严格和遵守期限的企业合作。我们位于罗安达的综合设施包括展厅、300m²印刷工厂和自有车队。',
    'sobre.badge.strong': '2024', 'sobre.badge.span': '6月创立',
    'sobre.v1.h': '卓越', 'sobre.v1.p': '所有项目均达到最高标准。',
    'sobre.v2.h': '创新', 'sobre.v2.p': '新技术带来差异化解决方案。',
    'sobre.v3.h': '合作', 'sobre.v3.p': '长期关系，充分理解客户需求。',
    'sobre.v4.h': '可持续', 'sobre.v4.p': '生态材料和负责任的生产流程。',
    'sobre.btn': '联系我们',
    'feiras.tag': '我们参加过的展览', 'feiras.h2': '我们参加的贸易展览',
    'cont.tag': '联系我们', 'cont.h2': '让我们一起合作？',
    'cont.p': '填写表格或直接与我们联系。我们将在24小时内回复。',
    'cont.morada': '地址', 'cont.tel': '电话 / WhatsApp', 'cont.email': '电子邮件',
    'cont.horario': '营业时间', 'cont.wa': 'WhatsApp联系',
    'cont.hours.text': '周一至周五: 08h00 – 17h00<br />周末及公共假日: 按需',
    'cont.fn': '姓名 *', 'cont.fe': '公司 *', 'cont.ft': '电话 *', 'cont.fem': '电子邮件',
    'cont.fs': '所需服务 *', 'cont.fm': '信息 *',
    'cont.fph.n': '您的姓名', 'cont.fph.e': '公司名称',
    'cont.fph.t': '+244 9XX XXX XXX', 'cont.fph.em': 'email@company.com',
    'cont.fph.m': '请描述您的项目或报价需求...',
    'cont.opts': ['选择服务','贸易展台','大幅面印刷','企业礼品','定制服装','小幅面印刷','企业活动','影音服务','定制个人防护装备','木工与家具','书刊印刷','其他'],
    'cont.submit': '发送报价申请',
    'cont.success': '✅ 消息发送成功！我们将尽快与您联系。',
    'foot.p': '创意与视觉传播卓越的交汇点。罗安达，安哥拉。',
    'foot.slogan': '"质疑，创新，实验"',
    'foot.serv': '服务', 'foot.emp': '公司', 'foot.sobre': '关于我们',
    'foot.processo': '我们的工作方式', 'foot.contacto': '联系',
    'foot.copy': '© {year} Factory Ideas. 保留所有权利。| 罗安达，安哥拉',
    'wa.msg': '您好 Factory Ideas! 👋\n\n*姓名:* {nome}\n*公司:* {empresa}\n*电话:* {telefone}\n{email}*服务:* {servico}\n\n*信息:*\n{mensagem}',
  },
  ar: {
    'nav.servicos': 'الخدمات', 'nav.portfolio': 'المحفظة', 'nav.clientes': 'العملاء',
    'nav.sobre': 'من نحن', 'nav.orcamento': 'طلب عرض سعر',
    'hero.badge': 'لواندا، أنغولا · B2B',
    'hero.h1': 'حيث تلتقي الإبداعية<br /><em>بالتميز البصري</em>',
    'hero.p': 'نحوّل المفاهيم إلى تواصل بصري مؤثر. حلول متكاملة للشركات — من الطباعة الكبيرة إلى الأجنحة في أكبر المعارض في أنغولا.',
    'hero.btn1': 'طلب عرض سعر', 'hero.btn2': 'عرض الخدمات',
    'hero.stat1': 'عميل B2B', 'hero.stat2': 'مجال خدمة', 'hero.stat3': 'مصنع الطباعة',
    'dif.tag': 'لماذا تختارنا', 'dif.h2': 'مميزاتنا',
    'dif.p': 'بنية تحتية خاصة، فريق متخصص وتكنولوجيا متطورة لخدمة الشركات المتطلبة.',
    'dif.c1.h3': 'الرشاقة', 'dif.c1.p': 'مواعيد تسليم قصيرة دون المساس بالجودة، من خلال عمليات محسّنة.',
    'dif.c2.h3': 'جودة فائقة', 'dif.c2.p': 'أحدث المعدات والمواد الممتازة لإنجازات مثالية.',
    'dif.c3.h3': 'خدمة متخصصة', 'dif.c3.p': 'لكل عميل مدير مشروع مخصص، من الإحاطة حتى التسليم النهائي.',
    'serv.tag': 'ما نقدمه', 'serv.h2': 'حلول متكاملة<br />لشركتك',
    'serv.p': 'من الفكرة إلى التنفيذ — نغطي جميع مراحل التواصل البصري لشركتك.',
    's1.h3': 'أجنحة المعارض', 's1.p': 'تصميم ثلاثي الأبعاد مخصص، إنتاج، تركيب وتفكيك. حضور في أكبر المعارض في أنغولا.',
    's1.i1': 'تصميم ثلاثي الأبعاد حصري', 's1.i2': 'التركيب والتفكيك', 's1.i3': 'FILDA, FIB, Angotic', 's1.i4': 'التخزين لإعادة الاستخدام',
    's2.h3': 'الطباعة الكبيرة', 's2.p': 'لافتات، بنرات، واجهات، محطات الحافلات ولوحات بأحبار متينة ودقة عالية.',
    's2.i1': 'اللافتات الإعلانية', 's2.i2': 'البنرات والواجهات', 's2.i3': 'محطات الحافلات واللوحات',
    's3.h3': 'الهدايا المؤسسية', 's3.p': 'أكواب، حقائب، مفكرات، أحزمة الفأرة والمزيد بهوية علامتك التجارية.',
    's3.i1': 'الأكواب والزجاجات', 's3.i2': 'المفكرات وأحزمة الفأرة', 's3.i3': 'الحقائب الصديقة للبيئة',
    's4.h3': 'المنسوجات المخصصة', 's4.p': 'الزي الموحد، القمصان، القبعات والمآزر بالطباعة الحريرية، التطريز، التسامي أو الفينيل الحراري.',
    's4.i1': 'القمصان والزي الموحد', 's4.i2': 'القبعات والمآزر', 's4.i3': 'تقنيات متعددة',
    's5.h3': 'الطباعة الصغيرة', 's5.p': 'بطاقات الأعمال، المنشورات، الكتالوجات، الملصقات، الدعوات والمواد المؤسسية.',
    's5.i1': 'بطاقات الأعمال', 's5.i2': 'المنشورات والكتالوجات', 's5.i3': 'المواد المؤسسية',
    's6.h3': 'الفعاليات المؤسسية', 's6.p': 'تصميم وتخطيط وإنتاج وتنفيذ الفعاليات مع إشراف احترافي.',
    's6.i1': 'التصميم الإبداعي', 's6.i2': 'الإخراج المسرحي الكامل', 's6.i3': 'الإشراف في اليوم',
    's7.h3': 'الخدمات السمعية البصرية', 's7.p': 'تغطية الفعاليات، الأفلام المؤسسية، الرسوم المتحركة والتصوير الاحترافي.',
    's7.i1': 'الأفلام المؤسسية', 's7.i2': 'التصوير الاحترافي', 's7.i3': 'الرسوم المتحركة',
    's8.h3': 'معدات الحماية الشخصية المخصصة', 's8.p': 'تخصيص معدات الحماية الشخصية بهوية شركتك البصرية.',
    's8.i1': 'الخوذات والسترات', 's8.i2': 'ضمان الامتثال', 's8.i3': 'التعريف المؤسسي',
    's9.h3': 'النجارة والأثاث', 's9.p': 'مقاعد مدرسية، كراسي، مكاتب، طاولات اجتماعات وخزائن — إنتاج خاص وحسب الطلب.',
    's9.i1': 'مقاعد وكراسي مدرسية', 's9.i2': 'مكاتب وطاولات اجتماعات', 's9.i3': 'خزائن ورفوف', 's9.i4': 'أثاث حسب الطلب',
    's10.h3': 'الطباعة التحريرية', 's10.p': 'كتب، مجلات، كتالوجات، كتيبات وملصقات مع تجليد وتشطيبات احترافية.',
    's10.i1': 'كتب ومجلات', 's10.i2': 'كتالوجات وكتيبات', 's10.i3': 'ملصقات ولصاقات', 's10.i4': 'تشطيبات فاخرة',
    'port.tag': 'أعمالنا المنجزة', 'port.h2': 'مشاريع مميزة',
    'port.p': 'كل مشروع فريد من نوعه — انعكاس لهوية وأهداف كل عميل.',
    'port.all': 'الكل', 'port.stands': 'الأجنحة', 'port.impressao': 'الطباعة', 'port.brindes': 'الهدايا', 'port.texteis': 'المنسوجات', 'port.mobiliario': 'الأثاث', 'port.editorial': 'تحريري',
    'proc.tag': 'كيف نعمل', 'proc.h2': 'من الإحاطة إلى التسليم<br />في 4 خطوات',
    'proc.s1.h3': 'الإحاطة', 'proc.s1.p': 'نستقبل طلبكم ونفهم الأهداف والمواعيد النهائية والميزانية.',
    'proc.s2.h3': 'العرض', 'proc.s2.p': 'نقدم مقترحاً إبداعياً وعرض سعر مفصلاً خلال 24 ساعة.',
    'proc.s3.h3': 'الإنتاج', 'proc.s3.p': 'بعد الموافقة، نبدأ الإنتاج مع متابعة فورية.',
    'proc.s4.h3': 'التسليم', 'proc.s4.p': 'نسلّم في الموعد المحدد مع ضمان الجودة في كل تفصيل.',
    'cli.tag': 'عملاء يثقون بنا', 'cli.h2': 'شركات اختارت<br />Factory Ideas',
    'cli.p': 'نفخر بخدمة الشركات الرائدة في السوق الأنغولية والدولية.',
    'sobre.tag': 'من نحن', 'sobre.h2': 'نحن Factory Ideas',
    'sobre.p1': 'تأسست Factory Ideas في يونيو 2024، من رؤية ثورية لإعادة تشكيل سوق الاتصال البصري في أنغولا. في أقل من عامين، أصبحنا مرجعاً في القطاع، ونخدم بعضاً من أكبر الشركات في البلاد.',
    'sobre.p2': 'نحن متخصصون في حلول B2B — نعمل مع الشركات التي تتطلب الجودة والدقة والالتزام بالمواعيد. تضمّ بنيتنا المتكاملة في ألفالادي، لواندا، صالة عرض، ومصنع طباعة بمساحة 300م² وأسطولاً خاصاً.',
    'sobre.badge.strong': '2024', 'sobre.badge.span': 'تأسست في يونيو',
    'sobre.v1.h': 'التميز', 'sobre.v1.p': 'أعلى المعايير في جميع المشاريع.',
    'sobre.v2.h': 'الابتكار', 'sobre.v2.p': 'تقنيات جديدة لحلول متميزة.',
    'sobre.v3.h': 'الشراكة', 'sobre.v3.p': 'علاقات دائمة مع فهم كامل للاحتياجات.',
    'sobre.v4.h': 'الاستدامة', 'sobre.v4.p': 'مواد صديقة للبيئة وعمليات مسؤولة.',
    'sobre.btn': 'تواصل معنا',
    'feiras.tag': 'أين كنا', 'feiras.h2': 'المعارض التي شاركنا فيها',
    'cont.tag': 'تواصل معنا', 'cont.h2': 'هل نعمل معاً؟',
    'cont.p': 'املأ النموذج أو تحدث معنا مباشرةً. نرد في أقل من 24 ساعة.',
    'cont.morada': 'العنوان', 'cont.tel': 'الهاتف / واتساب', 'cont.email': 'البريد الإلكتروني',
    'cont.horario': 'ساعات العمل', 'cont.wa': 'تحدث على واتساب',
    'cont.hours.text': 'الاثنين إلى الجمعة: 08h00 – 17h00<br />عطل نهاية الأسبوع والأعياد: عند الطلب',
    'cont.fn': 'الاسم *', 'cont.fe': 'الشركة *', 'cont.ft': 'الهاتف *', 'cont.fem': 'البريد الإلكتروني',
    'cont.fs': 'الخدمة المطلوبة *', 'cont.fm': 'الرسالة *',
    'cont.fph.n': 'اسمك', 'cont.fph.e': 'اسم الشركة',
    'cont.fph.t': '+244 9XX XXX XXX', 'cont.fph.em': 'email@company.com',
    'cont.fph.m': 'صف مشروعك أو طلب عرض السعر...',
    'cont.opts': ['اختر خدمة','جناح للمعرض','طباعة كبيرة','هدايا مؤسسية','منسوجات مخصصة','طباعة صغيرة','فعالية مؤسسية','خدمات سمعية بصرية','معدات حماية مخصصة','النجارة والأثاث','الطباعة التحريرية','أخرى'],
    'cont.submit': 'إرسال طلب عرض السعر',
    'cont.success': '✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.',
    'foot.p': 'حيث تلتقي الإبداعية بالتميز في الاتصال البصري. لواندا، أنغولا.',
    'foot.slogan': '"تساءل، ابتكر، جرّب"',
    'foot.serv': 'الخدمات', 'foot.emp': 'الشركة', 'foot.sobre': 'من نحن',
    'foot.processo': 'كيف نعمل', 'foot.contacto': 'التواصل',
    'foot.copy': '© {year} Factory Ideas. جميع الحقوق محفوظة. | ألفالادي، لواندا، أنغولا',
    'wa.msg': 'مرحباً Factory Ideas! 👋\n\n*الاسم:* {nome}\n*الشركة:* {empresa}\n*الهاتف:* {telefone}\n{email}*الخدمة:* {servico}\n\n*الرسالة:*\n{mensagem}',
  }
};

// ===== LANGUAGE ENGINE =====
let currentLang = localStorage.getItem('fi_lang') || 'pt';

function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('fi_lang', lang);

  // RTL for Arabic
  const isRTL = lang === 'ar';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');

  const t = TRANSLATIONS[lang];

  // textContent elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // innerHTML elements (contain HTML tags like <br>, <em>)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // placeholder attributes
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
  });

  // service select options
  const select = document.getElementById('servicoSelect');
  if (select && t['cont.opts']) {
    const currentVal = select.value;
    select.innerHTML = t['cont.opts'].map((opt, i) =>
      `<option value="${i === 0 ? '' : opt}"${i === 0 ? '' : ''}>${opt}</option>`
    ).join('');
    select.value = currentVal;
  }

  // footer copyright (contains the year span)
  const copyEl = document.getElementById('footerCopy');
  if (copyEl && t['foot.copy']) {
    const year = new Date().getFullYear();
    copyEl.innerHTML = t['foot.copy'].replace('{year}', `<span id="year">${year}</span>`);
  }

  // active lang button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

// Apply saved language on load
setLang(currentLang);

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
function fecharMenu() {
  navLinks.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
hamburger.addEventListener('click', () => {
  const aberto = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', aberto);
  document.body.style.overflow = aberto ? 'hidden' : '';
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', fecharMenu);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) fecharMenu();
});

// ===== PORTFOLIO FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeIn 0.4s ease';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const nome = data.get('nome') || '';
  const empresa = data.get('empresa') || '';
  const telefone = data.get('telefone') || '';
  const email = data.get('email') || '';
  const servico = data.get('servico') || '';
  const mensagem = data.get('mensagem') || '';

  // Save message to localStorage for admin panel
  try {
    const mensagens = JSON.parse(localStorage.getItem('fi_mensagens')) || [];
    mensagens.push({
      id: Date.now(),
      nome: nome,
      empresa: empresa,
      telefone: telefone,
      email: email,
      servico: servico,
      mensagem: mensagem,
      data: new Date().toISOString(),
      lida: false
    });
    localStorage.setItem('fi_mensagens', JSON.stringify(mensagens));
    // Save contact to client database (deduplication)
    const contactos = JSON.parse(localStorage.getItem('fi_contactos')) || [];
    const emailKey = email.trim().toLowerCase();
    const telKey = telefone.trim().replace(/[^0-9]/g, '');
    let existing = null;
    if (emailKey) existing = contactos.find(c => (c.email || '').trim().toLowerCase() === emailKey);
    if (!existing && telKey) existing = contactos.find(c => (c.telefone || '').trim().replace(/[^0-9]/g, '') === telKey);
    if (existing) {
      if (nome) existing.nome = nome;
      if (empresa) existing.empresa = empresa;
      if (telefone) existing.telefone = telefone;
      if (email) existing.email = email;
      existing.totalMensagens = (existing.totalMensagens || 1) + 1;
      existing.ultimoContacto = new Date().toISOString();
      if (servico && existing.servicos && !existing.servicos.includes(servico)) existing.servicos.push(servico);
    } else {
      contactos.push({
        id: Date.now() + 1,
        nome: nome, empresa: empresa, telefone: telefone, email: email,
        servicos: servico ? [servico] : [],
        totalMensagens: 1,
        primeiroContacto: new Date().toISOString(),
        ultimoContacto: new Date().toISOString()
      });
    }
    localStorage.setItem('fi_contactos', JSON.stringify(contactos));
  } catch (err) {
    console.warn('Erro ao guardar mensagem localmente:', err);
  }

  // Enviar para o servidor (api/contact.php → data/mensagens.json + email)
  const submitBtn = form.querySelector('button[type="submit"], [type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  const originalSuccess = formSuccess.innerHTML;
  const showResult = (ok) => {
    if (!ok) {
      formSuccess.textContent = 'Não foi possível enviar a mensagem. Por favor contacte-nos por WhatsApp ou email.';
    }
    formSuccess.style.display = 'block';
    setTimeout(() => { formSuccess.style.display = 'none'; formSuccess.innerHTML = originalSuccess; }, 6000);
    if (submitBtn) submitBtn.disabled = false;
  };
  fetch('/api/contact.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, empresa, telefone, email, servico, mensagem, website: data.get('website') || '' })
  })
    .then(r => r.json().then(j => ({ ok: r.ok && j && j.ok })))
    .then(res => { if (res.ok) form.reset(); showResult(res.ok); })
    .catch(() => showResult(false));
});

// ===== SYNC ADMIN DATA TO SITE =====
(function syncAdminData() {
  // Feiras — render from localStorage if admin has modified them
  try {
    const feirasData = JSON.parse(localStorage.getItem('fi_feiras'));
    if (feirasData) {
      const feirasList = document.querySelector('.feiras-list');
      if (feirasList) {
        const visibleFeiras = feirasData.filter(f => f.visible !== false);
        feirasList.innerHTML = visibleFeiras.map(f => `<div class="feira">${f.name}</div>`).join('');
      }
    }
  } catch(e) {}

  // Clientes — render from localStorage if admin has modified them
  try {
    const clientesData = JSON.parse(localStorage.getItem('fi_clientes'));
    if (clientesData) {
      const clientesGrid = document.querySelector('.clientes-grid');
      if (clientesGrid) {
        const visibleClientes = clientesData.filter(c => c.visible !== false);
        clientesGrid.innerHTML = visibleClientes.map(c => {
          if (c.logo) {
            return `<div class="client-card"><img src="${c.logo}" alt="${c.name}" /></div>`;
          }
          const initials = c.name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
          const color = c.color || '#F5C800';
          return `<div class="client-card"><div style="width:50px;height:50px;border-radius:8px;background:${color};display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;font-size:0.9rem;">${initials}</div></div>`;
        }).join('');
      }
    }
  } catch(e) {}
})();

// ===== COPYRIGHT YEAR =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== SCROLL ANIMATIONS =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .portfolio-item, .step, .feat, .feira').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      link.style.color = (scrollY >= top && scrollY < top + height) ? 'var(--yellow)' : '';
    }
  });
});

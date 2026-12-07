// ─── TAB 6 — PREVIEW LIMITATIONS & SOURCES ───────────────────────────────────

function limRender() {
  const hero = [
    ['AWS', tx('only cloud in preview — others planned', 'única cloud no preview — outras planejadas', "única nube en la vista previa; otras previstas")],
    [tx('10 regions', '10 regiões', "10 regiones"), tx('AWS regions with Infinite support · 1 region per cluster', 'regiões AWS com Infinite · 1 região por cluster', "Regiones de AWS compatibles con Infinite · 1 región por clúster")],
    ['M10–M60', tx('General · Low-CPU M40–M60', 'General · Low-CPU M40–M60', "General · Low-CPU M40–M60")],
    ['128 TB', tx('logical data per replica set (HA shard)', 'dados lógicos por replica set (HA shard)', "datos lógicos por replica set (HA shard)")],
    [tx('7 compute nodes', '7 nós de compute', "7 nodos de compute"), tx('2 electable + up to 5 read-only/analytics', '2 elegíveis + até 5 read-only/analytics', "2 elegibles + hasta 5 read-only/analytics")],
    ['9.0+', tx('MongoDB version, always latest', 'versão do MongoDB, sempre a mais recente', "Versión de MongoDB, siempre la más reciente")],
  ];
  $('lim-hero').innerHTML = hero.map(([b, s]) => `<div class="h"><div class="big">${b}</div><div class="sm">${s}</div></div>`).join('');
  const regions = INF_REGIONS.map(([r, n]) => `<code>${r}</code> ${n}`).join(' · ');

  const slaItems = [
    ['yes', tx('<b>The MongoDB Atlas SLA also applies during the Atlas Infinite Public Preview.</b> Eligible clusters must be <b>M10 or above</b> and have been up for <b>at least 24 hours</b>.', '<b>O SLA do MongoDB Atlas também se aplica durante o Public Preview do Atlas Infinite.</b> Os clusters elegíveis devem ser <b>M10 ou superior</b> e estar em funcionamento há <b>pelo menos 24 horas</b>.', '<b>El SLA de MongoDB Atlas también se aplica durante la vista previa pública de Atlas Infinite.</b> Los clústeres elegibles deben ser <b>M10 o superiores</b> y llevar <b>al menos 24 horas</b> en funcionamiento.'), ['D1', 'D24']],
    ['lim', tx('Monthly uptime below <b>99.995%</b> may qualify for service credits, subject to the SLA’s claim requirements and exclusions.', 'Disponibilidade mensal abaixo de <b>99,995%</b> pode dar direito a créditos de serviço, conforme os requisitos de solicitação e as exclusões do SLA.', 'Una disponibilidad mensual inferior al <b>99,995%</b> puede dar derecho a créditos de servicio, según los requisitos de solicitud y las exclusiones del SLA.'), ['D24']],
  ];

  // Shared by Essentials and Deep dive: availability plus the limits that affect use.
  const searchItems = [
    ['yes', tx('<b>Atlas Search and Vector Search are supported.</b> Run full-text, similarity and hybrid searches on your operational data. Indexes stay in sync automatically, using the same drivers, APIs and Atlas tools as on Atlas Core.', '<b>Atlas Search e Vector Search são suportados.</b> Faça buscas textuais, por similaridade e híbridas nos dados do banco. Os índices acompanham os dados automaticamente, com os mesmos drivers, APIs e ferramentas do Atlas Core.', '<b>Atlas Search y Vector Search son compatibles.</b> Realiza búsquedas de texto, por similitud e híbridas sobre los datos de la base. Los índices se sincronizan automáticamente, con los mismos drivers, APIs y herramientas de Atlas Core.'), ['B8', 'D1']],
    ['lim', tx('<b>Indexes on database nodes:</b> Search and Vector Search indexes have a combined <b>10 GB limit per compute node</b>. At that limit, replication into the search indexes pauses.', '<b>Índices nos nós do banco:</b> os índices de Search e Vector Search têm limite combinado de <b>10 GB por nó de compute</b>. Nesse limite, a replicação para os índices de busca é pausada.', '<b>Índices en los nodos de la base:</b> los índices de Search y Vector Search tienen un límite combinado de <b>10 GB por nodo de compute</b>. Al alcanzarlo, se pausa la replicación hacia los índices de búsqueda.'), ['D22']],
    ['yes', tx('<b>Automatic migration is on by default.</b> When these indexes exceed <b>8 GB per node</b>, Atlas adds <b>Dedicated Search Nodes</b> in the same region to isolate search workloads. They incur additional cost. You can turn off automatic migration.', '<b>A migração automática vem ativada.</b> Quando esses índices ultrapassam <b>8 GB por nó</b>, o Atlas adiciona <b>Search Nodes dedicados</b> na mesma região para isolar as buscas. Eles têm custo adicional. Você pode desativar a migração automática.', '<b>La migración automática viene activada.</b> Cuando estos índices superan <b>8 GB por nodo</b>, Atlas añade <b>Search Nodes dedicados</b> en la misma región para aislar las búsquedas. Tienen un costo adicional. Puedes desactivar la migración automática.'), ['D22']],
  ];

  const groups = [
    ['🌎', tx('Topology & clouds', 'Topologia e clouds', "Topología y nubes"), [
      ['no', tx('<b>Multi-region clusters</b> — all nodes of an Atlas Infinite cluster deploy in the same region.', '<b>Clusters multi-region</b> — todos os nós de um cluster Atlas Infinite ficam na mesma região.', "<b>Clústeres con varias regiones</b>: todos los nodos de un clúster Atlas Infinite se despliegan en la misma región."), ['D1', 'D6']],
      ['no', tx('<b>Multi-cloud clusters</b> — Atlas Infinite deploys on AWS only during the preview.', '<b>Clusters multi-cloud</b> — o Atlas Infinite roda apenas na AWS durante o preview.', "<b>Clústeres con varias nubes</b>: Atlas Infinite solo se despliega en AWS durante la vista previa."), ['D1', 'B1']],
      ['plan', tx('<b>Other cloud providers</b> and <b>Atlas for Government</b> — currently planned for the future.', '<b>Outros cloud providers</b> e <b>Atlas for Government</b> — planejados para o futuro.', "<b>Otros proveedores de nube</b> y <b>Atlas for Government</b>: actualmente previstos para el futuro."), ['B1']],
      ['lim', tx(`<b>10 AWS regions:</b> ${regions}.`, `<b>10 regiões AWS:</b> ${regions}.`, `<b>10 regiones de AWS:</b> ${regions}.`), ['D12']],
      ['no', tx('<b>Changing cloud provider or region</b> after creating the cluster.', '<b>Trocar de cloud provider ou região</b> depois de criar o cluster.', "<b>Cambiar de proveedor de nube o región</b> después de crear el clúster."), ['D3']],
      ['no', tx('<b>Sharded clusters</b> — no horizontal write scaling yet.', '<b>Clusters shardeados</b> — ainda sem escala horizontal de escrita.', "<b>Clústeres con sharding</b>: aún no hay escalado horizontal de escrituras."), ['D1']],
      ['no', tx('<b>Global Clusters</b> — and therefore no global writes.', '<b>Global Clusters</b> — e, portanto, sem global writes.', "<b>Global Clusters</b>: y, por lo tanto, sin escrituras globales."), ['D1']],
      ['no', tx('<b>Additional electable nodes</b> — always 2 (primary + standby).', '<b>Nós elegíveis adicionais</b> — sempre 2 (primário + standby).', "<b>Nodos elegibles adicionales</b>: siempre son 2 (primario + standby)."), ['D6']],
    ]],
    ['🔎', tx('Search & AI', 'Search e IA', "Búsqueda e IA"), [
      ...searchItems,
      ['lim', tx('After Atlas automatically adds Search Nodes, <b>removing them requires dropping all search indexes first</b>.', 'Depois que o Atlas adiciona Search Nodes automaticamente, <b>removê-los exige excluir todos os índices de busca primeiro</b>.', 'Después de que Atlas añada Search Nodes automáticamente, <b>para quitarlos debes eliminar primero todos los índices de búsqueda</b>.'), ['D22']],
      ['no', tx('<b>MongoDB MCP Server</b> and <b>MongoDB Agent Skills</b>.', '<b>MongoDB MCP Server</b> e <b>MongoDB Agent Skills</b>.', "<b>MongoDB MCP Server</b> y <b>MongoDB Agent Skills</b>."), ['D1']],
      ['lim', tx('<b>AI Cluster Assistant</b> is aware of Atlas Infinite clusters but lacks full context on their capabilities.', 'O <b>AI Cluster Assistant</b> reconhece clusters Atlas Infinite, mas sem contexto completo das capacidades.', "<b>AI Cluster Assistant</b> reconoce los clústeres Atlas Infinite, pero no tiene todo el contexto sobre sus capacidades."), ['D1']],
    ], 'B8'],
    ['⚙', tx('Cluster & operations', 'Cluster e operação', "Clúster y operaciones"), [
      ['lim', tx('<b>Tiers:</b> M10–M60 General and M40–M60 Low-CPU; M80 and larger not supported.', '<b>Tiers:</b> M10–M60 General e M40–M60 Low-CPU; M80 ou maiores não suportados.', "<b>Niveles:</b> M10–M60 General y M40–M60 Low-CPU; M80 y superiores no son compatibles."), ['D1', 'D3']],
      ['no', tx('<b>Edition is fixed at creation</b> — you can\'t convert a cluster between Atlas Core and Atlas Infinite.', '<b>A edição é definida na criação</b> — não é possível converter um cluster entre Atlas Core e Atlas Infinite.', "<b>La edición se fija al crear el clúster</b>: no se puede convertir un clúster entre Atlas Core y Atlas Infinite."), ['D1', 'D11']],
      ['lim', tx('<b>MongoDB 9.x</b>, always “Latest Version With Auto Upgrades”.', '<b>MongoDB 9.x</b>, sempre “Latest Version With Auto Upgrades”.', "<b>MongoDB 9.x</b>, siempre “Latest Version With Auto Upgrades”."), ['D1', 'D11']],
      ['lim', tx('<b>Default write concern</b> is <code>w:"majority"</code>; the Atlas UI does not allow changing it.', 'O <b>write concern padrão</b> é <code>w:"majority"</code>; a interface do Atlas não permite alterá-lo.', "El <b>write concern predeterminado</b> es <code>w:\"majority\"</code>; la interfaz de Atlas no permite cambiarlo."), ['D2', 'D20']],
      ['no', tx('<b>Locally attached NVMe</b> storage.', 'Storage <b>NVMe local</b>.', "Storage <b>NVMe conectado localmente</b>."), ['D1']],
      ['lim', tx('Manage through the Atlas UI, Admin API or Terraform. In the CLI, use <code>atlas api clusters createCluster</code> / <code>updateCluster</code>; <code>atlas clusters create</code> / <code>update</code> lack the required Atlas Infinite fields.', 'Gerencie pela UI do Atlas, Admin API ou Terraform. No CLI, use <code>atlas api clusters createCluster</code> / <code>updateCluster</code>; <code>atlas clusters create</code> / <code>update</code> não expõem os campos necessários do Atlas Infinite.', "Administra desde la interfaz de Atlas, Admin API o Terraform. En la CLI, usa <code>atlas api clusters createCluster</code> / <code>updateCluster</code>; <code>atlas clusters create</code> / <code>update</code> no incluyen los campos necesarios para Atlas Infinite."), ['D3', 'D11', 'D20']],
      ['no', tx('<b>Atlas Kubernetes Operator</b>.', '<b>Atlas Kubernetes Operator</b>.', "<b>Atlas Kubernetes Operator</b>."), ['D1', 'D15']],
      ['no', tx('<b>MongoDB logs</b>: no downloads or syncs to external services.', '<b>Logs do MongoDB</b>: sem download nem sync para serviços externos.', "<b>Logs de MongoDB</b>: sin descargas ni sincronización con servicios externos."), ['D1']],
      ['lim', tx('<b>mongostat</b> reports incomplete metrics; <b>mongotop --locks</b> returns an error.', '<b>mongostat</b> traz métricas incompletas; <b>mongotop --locks</b> retorna erro.', "<b>mongostat</b> informa métricas incompletas; <b>mongotop --locks</b> devuelve un error."), ['D1']],
      ['no', tx('<b>Atlas Charts</b> and <b>MongoDB for VS Code</b>.', '<b>Atlas Charts</b> e <b>MongoDB for VS Code</b>.', "<b>Atlas Charts</b> y <b>MongoDB for VS Code</b>."), ['D1']],
    ]],
    ['💾', tx('Data & storage', 'Dados e storage', "Datos y storage"), [
      ['no', tx('<b>Online Archive</b>.', '<b>Online Archive</b>.', "<b>Online Archive</b>."), ['D1', 'D16']],
      ['lim', tx('Writes <b>may be throttled before</b> reaching the max storage limit, to preserve availability.', 'Escritas <b>podem sofrer throttling antes</b> de atingir o limite máximo de storage, para preservar a disponibilidade.', "Las escrituras <b>pueden limitarse antes</b> de alcanzar el límite máximo de storage, para preservar la disponibilidad."), ['D4']],
      ['yes', tx('Supported: <b>Atlas Data Federation</b>, <b>Atlas Stream Processing</b>, <b>SQL Interface</b> (enabled directly on the cluster), <b>PrivateLink</b>, mongosh and Compass.', 'Suportados: <b>Atlas Data Federation</b>, <b>Atlas Stream Processing</b>, <b>SQL Interface</b> (direto no cluster), <b>PrivateLink</b>, mongosh e Compass.', "Compatible: <b>Atlas Data Federation</b>, <b>Atlas Stream Processing</b>, <b>SQL Interface</b> (activada directamente en el clúster), <b>PrivateLink</b>, mongosh y Compass."), ['D1']],
    ]],
    ['🗄', tx('Backup', 'Backup', "Backup"), [
      ['lim', tx('Point-in-time restore within the <b>24-hour</b> continuous window; snapshots retained up to 3 years.', 'Restore point-in-time dentro da janela contínua de <b>24 horas</b>; snapshots retidos por até 3 anos.', "Restauración a un punto en el tiempo dentro de la ventana continua de <b>24 horas</b>; instantáneas retenidas hasta 3 años."), ['D3', 'D20', 'D1']],
      ['no', tx('No collection-level restore, cross-region snapshot copies, snapshot download / local restore, or archived-snapshot import.', 'Sem restore por coleção, cópia de snapshots entre regiões, download de snapshot / restore local ou importação de snapshots arquivados.', "Sin restauración por colección, copias de instantáneas entre regiones, descarga de instantáneas / restauración local ni importación de instantáneas archivadas."), ['D1']],
      ['no', tx('No <b>cross-organization</b> restores. For customer-managed keys (CMK), the docs disagree about cross-project restores; verify target eligibility in Atlas.', 'Sem restore <b>entre organizações</b>. Para chaves do cliente (CMK), a documentação diverge sobre restore entre projetos; confirme a elegibilidade do destino no Atlas.', "Sin restauraciones <b>entre organizaciones</b>. Para claves administradas por el cliente (CMK), la documentación discrepa sobre restauraciones entre proyectos; comprueba en Atlas si el destino es elegible."), ['D1', 'D9']],
      ['no', tx('No backup/restore or live migration <b>between Atlas Core and Atlas Infinite</b>.', 'Sem backup/restore ou live migration <b>entre Atlas Core e Atlas Infinite</b>.', "Sin backup/restauración ni migración en vivo <b>entre Atlas Core y Atlas Infinite</b>."), ['D1']],
    ]],
    ['🔐', tx('Migration & security', 'Migração e segurança', "Migración y seguridad"), [
      ['no', tx('<b>Live migration</b> (mongosync-based pull) into Atlas Infinite.', '<b>Live migration</b> (pull baseado em mongosync) para o Atlas Infinite.', "<b>Migración en vivo</b> (pull basado en mongosync) hacia Atlas Infinite."), ['D14', 'D1']],
      ['lim', tx('Load data with <b>mongodump/mongorestore</b> (needs a write freeze; restoring into Infinite does not support <code>--oplogReplay</code>), <b>mongoimport</b> or bulk writes. You can use <code>mongodump --oplog</code> when exporting from Infinite.', 'Carregue dados com <b>mongodump/mongorestore</b> (exige congelar escritas; restaurar no Infinite não suporta <code>--oplogReplay</code>), <b>mongoimport</b> ou bulk writes. É possível usar <code>mongodump --oplog</code> ao exportar do Infinite.', 'Carga datos con <b>mongodump/mongorestore</b> (requiere detener las escrituras; restaurar en Infinite no admite <code>--oplogReplay</code>), <b>mongoimport</b> o escrituras masivas. Puedes usar <code>mongodump --oplog</code> al exportar desde Infinite.'), ['D10', 'D1']],
      ['lim', tx('<b>Customer-managed keys</b> only via AWS KMS (no Azure Key Vault / Google Cloud KMS).', '<b>Chaves gerenciadas pelo cliente</b> apenas via AWS KMS (sem Azure Key Vault / Google Cloud KMS).', "<b>Claves administradas por el cliente</b> solo mediante AWS KMS (sin Azure Key Vault / Google Cloud KMS)."), ['D1']],
      ['yes', tx('<b>Encryption is mandatory</b>: data is encrypted on the compute node before it reaches the storage layer, which can\'t read it.', '<b>Criptografia obrigatória</b>: os dados são criptografados no nó de compute antes de chegar à camada de storage, que não consegue lê-los.', "<b>El cifrado es obligatorio</b>: los datos se cifran en el nodo de compute antes de llegar a la capa de storage, que no puede leerlos."), ['D1', 'D19']],
    ]],
    ['🧭', tx('Choosing during the preview', 'Como escolher durante o preview', "Elegir durante la vista previa"), [
      ['lim', tx('MongoDB positions <b>Atlas Core as the default for production</b> while Infinite is in public preview; Infinite is an opt-in choice for spiky, unpredictable workloads.', 'A MongoDB posiciona o <b>Atlas Core como padrão para produção</b> enquanto o Infinite está em public preview; o Infinite é uma escolha opcional para workloads com picos e imprevisíveis.', "MongoDB presenta <b>Atlas Core como la opción predeterminada para producción</b> mientras Infinite esté en vista previa pública; Infinite es una opción voluntaria para cargas con picos e impredecibles."), ['B7']],
      ['yes', tx('Pick Core when you need multi-region, multi-cloud, sharding or fixed, predictable capacity.', 'Escolha o Core quando precisar de multi-region, multi-cloud, sharding ou capacidade fixa e previsível.', "Elige Core cuando necesites varias regiones, varias nubes, sharding o capacidad fija y predecible."), ['B6', 'B7']],
    ]],
  ];
  const ico = { no: '✕', lim: '!', yes: '✓', plan: '→' };
  const renderItems = items => items.map(([k, h, ids]) => `<div class="lim-item"><span class="ico ${k}">${ico[k]}</span><span>${h}${src(...ids)}</span></div>`).join('');
  $('lim-sla').innerHTML = `<div class="announcement-heading"><div class="card-title">${tx('SLA during the Public Preview', 'SLA durante o Public Preview', 'SLA durante la vista previa pública')}</div>${announcementMeta('D23')}</div>${renderItems(slaItems)}`;
  $('lim-search').innerHTML = `<div class="announcement-heading"><div class="card-title">${tx('Search and Vector Search are now available', 'Search e Vector Search agora disponíveis', 'Search y Vector Search ya disponibles')}</div>${announcementMeta('B8')}</div>${renderItems(searchItems)}`;
  // Essentials: the restrictions that matter most when positioning Atlas Infinite
  const key = [
    ['no', tx('Multi-region clusters', 'Clusters multi-region', "Clústeres con varias regiones")],
    ['no', tx('Multi-cloud (AWS only for now)', 'Multi-cloud (por enquanto só AWS)', "Varias nubes (solo AWS por ahora)")],
    ['no', tx('Sharded & Global Clusters', 'Clusters shardeados e Global Clusters', "Clústeres con sharding y Global Clusters")],
    ['lim', tx('Tiers M10–M60 (no M80+)', 'Tiers M10–M60 (sem M80+)', "Niveles M10–M60 (sin M80 o superior)")],
    ['no', tx('Online Archive · Kubernetes Operator', 'Online Archive · Kubernetes Operator', "Online Archive · Kubernetes Operator")],
    ['no', tx('Live migration from Atlas Core', 'Live migration a partir do Atlas Core', "Migración en vivo desde Atlas Core")],
    ['plan', tx('Other clouds & Atlas for Government: planned', 'Outras clouds e Atlas for Government: planejados', "Otras nubes y Atlas for Government: previstos")],
  ];
  $('lim-basic').innerHTML = `<div class="card-title">${tx('Not available yet in the public preview', 'Ainda não disponível no public preview', "Todavía no disponible en la vista previa pública")}</div>
    <div class="mini-list">${key.map(([k, t]) => `<div class="lim-item"><span class="ico ${k}">${ico[k]}</span><span><b>${t}</b></span></div>`).join('')}</div>`;

  $('lim-grid').innerHTML = groups.map(([i, t, items, announcement]) => `<div class="card lim-group" style="margin-bottom:0"><div class="announcement-heading"><h3>${i} ${t}</h3>${announcement ? announcementMeta(announcement) : ''}</div>
    ${renderItems(items)}</div>`).join('');

  $('src-list').innerHTML = Object.entries(SOURCES).map(([id, s]) =>
    `<li><span class="sid">${src(id)}</span><a href="${s.url}" target="_blank" rel="noopener">${s.t}</a></li>`).join('');
}

function footRender() {
  $('foot').innerHTML = tx(
    `Educational, unofficial tool · based on MongoDB public documentation, blog posts and press releases · SLA and import/export guidance reviewed on December 7, 2026; Search/Vector Search on November 25, 2026 · Atlas Infinite is in Public Preview and may change · simplified illustrations are labelled as such · see <a href="javascript:switchTab('lim')">sources</a>`,
    `Ferramenta educativa e não oficial · baseada em documentação pública, posts de blog e press releases da MongoDB · SLA e orientações de importação/exportação revisados em 7 de dezembro de 2026; Search/Vector Search em 25 de novembro de 2026 · o Atlas Infinite está em Public Preview e pode mudar · ilustrações simplificadas estão sinalizadas · veja as <a href="javascript:switchTab('lim')">fontes</a>`, `Herramienta educativa no oficial · basada en documentación pública, blogs y comunicados de MongoDB · SLA y guía de importación/exportación revisados el 7 de diciembre de 2026; Search/Vector Search el 25 de noviembre de 2026 · Atlas Infinite está en vista previa pública y puede cambiar · las ilustraciones simplificadas se identifican como tales · consulta las <a href="javascript:switchTab('lim')">fuentes</a>`);
}

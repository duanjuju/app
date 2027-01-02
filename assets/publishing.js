// Keep the selected platform when the site's other columns replace this section.
let publishingGuideCache;
function publishingGuide() {
  if (publishingGuideCache) return publishingGuideCache;

  function rates(label, headers, rows) {
    return `<table aria-label="${label}">
      <thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([name, ...values]) => `<tr><th scope="row">${name}</th>${values
        .map((value, i) => `<td data-label="${headers[i + 1]}">${value}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
  }

  const domestic = [
    {
      id: 'douyin', name: '抖音 / 红果', metric: '有效播放与时长',
      steps: [
        ['上传短剧', '点抖音 App 底部「＋」，上传视频进入发布页。'],
        ['关联剧集', '在「添加标签」中选「短剧」，搜索<strong>完整剧名</strong>，关联对应剧集。可见范围设为「公开」，关闭同城，以免关联失效。'],
        ['添加话题', '输入 <b>#关键词</b> 后点选，或点「添加话题」搜索。选 3–5 个贴合题材的话题，少用无关的热门标签。'],
        ['核对备案号', '发布前备好备案号。真人剧优先，霸总、重生、逆袭等同质化题材可能被降低推荐权重。通过备案不保证获得流量。'],
      ],
      earnings: [
        ['红果播放分账', `按每万次<strong>有效播放</strong>估算。单价未公开，行业报价呈逐月下降趋势。
          ${rates('红果每万次有效播放参考收入', ['合作或剧集类型', '每万次参考收入'], [
            ['独家', '约 5–7 元'], ['非独家', '约 4–5 元'],
            ['真人剧', '可达 8–10 元'], ['AI 剧', '中位数约 3 元'],
          ])}`],
        ['广告分账', '<strong>新增观看时长 × 动态单价</strong>。平台按广告净收益调整单价，具体价格未公开。行业估算中，平台约占 60%–70%，内容方约占 30%–40%，普通 AI 漫剧的内容方可能仅得 20% 左右。'],
        ['付费分账', '真人付费内容的分成比例从 70% 提至 <strong>80%</strong>。'],
      ],
    },
    {
      id: 'kuaishou', name: '快手星芒', metric: '有效播放阶梯计价',
      steps: [
        ['从星火计划接任务', '进入「创作者中心 → 全部服务 → 星火计划」，选定短剧，点「发布作品去赚钱」。直接从首页上传无法挂载推广任务，也拿不到佣金。'],
        ['二次剪辑', '可重组片段、变速、加字幕、配音、滤镜或转场。直接搬运原片会被判违规，无法获得佣金，还可能被限流或封号。'],
        ['把指定话题放在首位', '第一个话题用 <b>#快来看短剧</b>，以便挂载短剧链接。再加 3–5 个热门话题，如 #短剧推广、#热门短剧、#剧名。'],
        ['确认挂载', '发布前打开「作者服务」，确认系统已自动挂载当前短剧。'],
      ],
      earnings: [
        ['播放分账', `自然观看<strong>至少 6 秒</strong>计入有效播放，按累计有效播放量分档累进。
          ${rates('快手累计有效播放分账', ['累计有效播放', '每千次单价'], [
            ['前 1,000 万次', '15 元'], ['超过 1,000 万至 6,000 万次的部分', '20 元'], ['超过 6,000 万次的部分', '25 元'],
          ])}
          <p>剧目有效播放达到 5,000 万次，单月另有 20 万元现金奖励。8 亿元分账池按有效播放自动月结，无需申请。</p>`],
        ['广告分账', '每千次有效播放的价格（CPM）与上表相同。快手公开档位，红果按新增观看时长和动态单价计算广告分成。'],
        ['额外激励', '机构同期首发优质剧集可获投流返点和现金激励。个人创作者用原生账号上传，有独立激励通道。孵化金需评审，流量激励和分账池也各自独立。'],
      ],
    },
    {
      id: 'tencent', name: '腾讯视频', metric: '会员时长与票房',
      steps: [
        ['实名投稿', '竖屏短剧先完成实名认证，再从「创作中心 → 短剧投稿」提交，约 48 小时收到反馈。'],
        ['竖屏短剧', '独家定制，每集 1–3 分钟，至少 50 集，总时长不低于 70 分钟。'],
        ['横屏分账剧', '每集超过 5 分钟，总时长超过 60 分钟。剧情需连贯，不能把互不相关的独立故事合并发行。'],
        ['检查关联账号', '腾讯系账号互通，处罚可能多端同步。小程序账号违规可能导致主账号连带限流，情节严重时会被封禁。签约和运营前都要核对。'],
      ],
      earnings: [
        ['竖屏 · 会员时长', '按 2026 年参考口径，会员有效观看约 <strong>2 元 / 小时</strong>。独家分成 100%，非独家 70%。另有厂牌、剧本和后验播出激励。'],
        ['横屏 · 票房阶梯', '纯分账项目，票房超过 100 万元的部分额外激励 15%。「保底 + 分账」项目，超过 1,000 万元的部分额外奖励 10%。票房破 1,000 万元，分账期可延长至 1 年。'],
        ['免费短剧 · 广告分账', `按有效播放量分档，表中单价为每千次有效播放收入（CPM）。
          ${rates('腾讯视频免费短剧广告 CPM', ['有效播放量', '首播', '非首播'], [
            ['不超过 100 万次', '4 元', '3 元'], ['超过 100 万至 1,000 万次', '6 元', '5 元'],
            ['超过 1,000 万至 2,000 万次', '8 元', '6 元'], ['超过 2,000 万次', '10 元', '7 元'],
          ])}<p>单部激励上限 50 万元，单账号不设上限。竖屏看小时、横屏看票房，同样的播放量无法直接比较收入。</p>`],
      ],
    },
    {
      id: 'iqiyi', name: '爱奇艺', metric: '净收入阶梯分成',
      steps: [
        ['选择投稿入口', '个人和机构都可从官网或创作中心投稿。竖屏、横屏短剧每集 1–5 分钟，真人短剧总时长至少 100 分钟，AI 短剧和 AI 漫剧按 60 分钟准备。横屏分账剧另有总时长超过 60 分钟的要求，先确认所选合作类别。'],
        ['确认频道与画质', '成片至少 1080P。AI 生成内容要在画面中标明。AI 仿真人选短剧频道，非真人形象选漫剧频道。提交时即确定分类，选错会影响分账。'],
        ['准备封面和推荐语', '横版 16:9、竖版 3:4 封面各至少一张。「一句话推荐」为必填项，内容不能与标题相同。'],
        ['上传版权证明', '个人提交的版权证明需签名并按手印。AI 作品还要提供工程文件截图，添加完整剧名水印。'],
      ],
      earnings: [
        ['收入分账', `2026 年 2 月起的主模式按<strong>平台净收入 × 各档比例</strong>分段计算。下表适用于首播独家项目。
          ${rates('爱奇艺首播独家收入分账', ['平台净收入', '该部分分成比例'], [
            ['前 100 万元', '90%'], ['超过 100 万至 1,000 万元的部分', '100%'], ['超过 1,000 万元的部分', '130%'],
          ])}
          <p>独家非首播按 90%，非独家首播按 70%，非独家非首播按 50%。高档比例仅适用于超出门槛的部分，不能直接用播放量乘单价推算。</p>`],
        ['会员时长分账', '独家项目按会员有效观看时长分级，200 万小时以内为 1 元 / 小时，逐步提高到 600 万小时以上的 3 元 / 小时。非独家统一为 1 元 / 小时。'],
        ['广告分账', '授权作品广告净收益 × <strong>70%</strong>。另有按千次播放计价的 CPM 模式，平台未公开单价，需在签约时确认。'],
      ],
    },
    {
      id: 'wechat', name: '绿泡泡', metric: '微信短剧小程序',
      steps: [
        ['企业供剧 · 申请类目', '微短剧类目需定向申请。进入「小程序后台 → 设置 → 基本设置 → 服务类目 → 文娱 → 微短剧」，上传企业资质。'],
        ['备案与提审', '平台初审和主管部门审批合计约 20 个工作日。重点微短剧报省局，周期较长，普通微短剧走平台备案。类目通过后系统自动开通「媒资管理」，再上传内容并提审。'],
        ['个人推剧 · 推广分佣', '个人可为他人的短剧引流并获得佣金，不能自行以供剧方身份上架。'],
        ['上线前核对版权', '剧本须原创或取得完整授权，画面素材、配音和肖像均不得侵权。版权审核是入库前提，内容通过审核后才能上线。'],
        ['视频号原生短剧', '企业号也可通过视频号助手发布并挂载短剧组件，无需经过小程序类目审核。视频号广告变现的独立激励最高可达 135%，与小程序分账分开核算。'],
      ],
      earnings: [
        ['人均观看时长分档', `微信短剧小程序采用应用内广告变现（IAA），无付费解锁（IAP）。2026 年第四季度激励政策自 10 月 16 日起执行，关键门槛为<strong>人均观看 10 分钟</strong>。
          ${rates('微信短剧小程序广告激励', ['档位', '入选条件', '现金分成', '广告金', '综合'], [
            ['基础档', '不足 10 分钟', '50%', '无', '50%'],
            ['达标档', '至少 10 分钟', '75%', '10%', '85%'],
            ['优质新剧', '7 日内上新并入选', '90%', '10%', '最高 100%'],
          ])}
          <p>优质新剧从当日变现流水前五名中选看剧时长最高的剧，单次入选最高激励 50 万元。联合发行的「最高 100%」包含 10% 广告金，平台不分广告收入，开发者自担投流成本。<strong>广告金只能投放，不能提现。</strong></p>`],
        ['广告流水与投流成本', '行业样本中，平台分账收入约占流水的 30%，广告纯收入约占 70%，品牌广告占比很小。应用内广告日流水约 1,600 万元，片方投流约 1,200 万–1,300 万元，投资回报率（ROI）约 1.2。'],
        ['估算案例 · 1,500 万次总播放', '某剧广告流水约 21 万元，人均观看不足 10 分钟，分成 50% 得 10.5 万元。扣除 8 万元投流成本，剩余 <strong>2.5 万元</strong>。绿泡泡的流量池规模小于红果，实际收入取决于流水、观看时长和成本，不能据此反推固定万播单价。'],
        ['公众号小说改编', '微信开放平台与视频号团队的原创文学 IP 改编项目，作者和承制方各分 5%。发行限绿泡泡短剧小程序和视频号原生短剧。优先发行期内在第三方上线，平台有权收回全部激励。'],
      ],
    },
  ];

  const tiktok = {
    id: 'tiktok', name: 'TikTok',
    steps: [
      ['Drama Center · 企业供剧', '仅公司可入驻。注册后提交营业执照、法人证件、授权书和地址证明。完成企业认证，填报供应商与付款信息，签约后上传。每部 30–300 集，平台机器翻译 17 种语言字幕、生成 5 种语言配音，再用各地区账号发布。广告（IAA）、付费（IAP）和平台激励按月结算。'],
      ['Paid Series · 个人付费合集', '约需 1 万粉丝，每个合集最多 80 条视频，单条 30 秒至 20 分钟。合集可定价 <strong>$0.99–$189.99</strong>。'],
      ['Minis Center · 品牌与发行方', '通过 TikTok 商务团队接入，覆盖 10 个市场。观众可以付费或观看广告解锁下一集。'],
      ['免费编号剧集 · 冷启动', '所有创作者均可参与。逐条标注「Ep 1」「Ep 2」，置顶第一集，每天或隔天更新。免费剧集直接收入有限，主要为付费内容和广告分账引流。'],
    ],
    earnings: [
      ['播放分润 · Drama Center / Minis', 'IAA 按每万次有效播放计价。独家约 <strong>$20</strong>，非独家约 <strong>$3–$4</strong>。单价波动很大，2026 年 2 月曾达 $40–$60，年中有 3 亿播放仅分得 4 万美元的案例，按总播放折合每万次约 $1.33。'],
      ['广告分成 · Creator Rewards', '个人账号需达到 1 万粉丝、近 30 天 10 万次播放。仅计入时长至少 1 分钟的视频，每千次合格播放收益（RPM）约 <strong>$0.50–$2.00</strong>，受市场和题材影响。北美、欧洲的单价通常较高，东南亚和南美相对较低。'],
    ],
  };

  const estimates = rates('TikTok 分润与 Creator Rewards 独立估算，单位为美元',
    ['总播放量', '有效播放', '独家分润', '非独家分润', '广告分成'], [
      ['10 万', '3 万', '$60', '$10.50', '$50–$200'],
      ['100 万', '30 万', '$600', '$105', '$500–$2,000'],
      ['500 万', '150 万', '$3,000', '$525', '$2,500–$10,000'],
      ['1,000 万', '300 万', '$6,000', '$1,050', '$5,000–$20,000'],
    ]);

  const icons = {
    publish: '<path d="M12 15V3m-5 5 5-5 5 5M4 14v4a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-4"/>',
    earnings: '<path d="M3 20h18M5 16v-4m6 4V9m6 7v-6M4 8l6-4 4 2 6-4m-4 0h4v4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/>',
    down: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
    next: '<path d="m9 6 6 6-6 6"/>',
  };
  const icon = key => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24">${icons[key]}</svg>`;
  const mark = id => `<svg aria-hidden="true" class="pub-mark"><use href="assets/publishing-icons.svg#${id}"></use></svg>`;
  const blocks = rows => rows.map(([title, text]) => `<li><h4>${title}</h4><div>${text}</div></li>`).join('');

  const guide = document.createElement('section');
  guide.className = 'pub';
  guide.setAttribute('aria-label', '发布规则与收益');
  guide.innerHTML = `
    <div class="pub-banner">
      <div>
        <h2>发布规则<span>与收益</span></h2>
        <p>收益仅供参考，以平台公告和合同为准。内容最后整理于 2027 年 1 月。</p>
      </div>
      <div class="pub-regions" role="group" aria-label="发行地区">
        <button type="button" data-region="cn" aria-pressed="true">国内平台</button>
        <button type="button" data-region="global" aria-pressed="false">海外平台</button>
      </div>
    </div>
    <div class="pub-body">
      <nav class="pub-platforms" aria-label="选择国内平台">
        ${domestic.map(({id, name, metric}, i) => `
          <button type="button" data-platform="${id}" aria-label="${name}" aria-pressed="${i === 0}" aria-controls="pub-content">
            ${mark(id)}<span>${name.replace(' / ', '/')}<small>${metric}</small></span>${icon('next')}
          </button>`).join('')}
      </nav>
      <div id="pub-content"></div>
    </div>
    <aside class="pub-advice">
      <h3>${icon('info')}通用提醒</h3>
      <p><strong>关注完播率和停留时长</strong>点赞、收藏会间接影响推荐，但不直接计入分账。可在剧情转折处设置悬念，让观众愿意继续看。</p>
      <p><strong>先看计价单位</strong>红果单价浮动，快手看有效播放，腾讯看时长或票房，爱奇艺看净收入，微信看人均时长。各平台单价不能直接比较。</p>
      <p><strong>签约前确认四项条款</strong>按什么口径结算？单价是否公开？是否自动结算？保底是否可回收？</p>
    </aside>
    <button type="button" class="pub-top" data-jump="top">${icon('down')}返回顶部</button>`;

  const platforms = guide.querySelector('.pub-platforms');
  const content = guide.querySelector('#pub-content');
  const domesticAdvice = guide.querySelector('.pub-advice');
  let selected = domestic[0];

  function display(item) {
    const overseas = item === tiktok;
    platforms.hidden = overseas;
    domesticAdvice.hidden = overseas;
    content.innerHTML = `
      ${overseas ? `<h3 class="pub-tiktok">${mark(item.id)}TikTok</h3>` : ''}
      <div class="pub-columns">
        <section class="pub-steps" aria-label="${item.name}发布规则">
          <h3>${icon('publish')}${overseas ? '四种发布路径' : '发布规则'}
            <button type="button" data-jump="earnings">查看收益${icon('down')}</button>
          </h3>
          <ol${overseas ? ' class="pub-paths"' : ''}>${blocks(item.steps)}</ol>
          ${overseas ? `
            <div class="pub-extra">
              <h4>话题与冷启动</h4>
              <p>每条视频用 3–5 个标签，包含 <b>#shortdrama</b>、1–2 个题材标签和品牌专属标签。不要使用 #fyp 或 #foryoupage。</p>
              <p>起步时先发 60–90 秒片段，前 3 秒用画面冲击或悬念吸引观众，结尾在关键转折处停下。完播率超过 50%、点赞率超过 5% 可作为潜力信号。</p>
            </div>` : ''}
        </section>
        <section class="pub-earnings" aria-label="${item.name}收益明细">
          <h3 tabindex="-1">${icon('earnings')}收益明细</h3>
          <ul>${blocks(item.earnings)}</ul>
          ${overseas ? `
            <div class="pub-estimates">
              <h4>按播放量估算收益（美元）</h4>
              <p>播放分润按总播放的 30% 计为有效播放，每万次独家 $20、非独家 $3.50。广告分成单独假设所有播放都合格，按每千次 $0.50–$2.00 估算。<strong>两种结果不能直接相加。</strong></p>
              ${estimates}
            </div>` : ''}
        </section>
      </div>
      ${overseas ? `
        <aside class="pub-advice">
          <h3>${icon('info')}激励与签约</h3>
          <p><strong>激励系数</strong>首发、独家、高评级内容曾有最高 20 倍额外收益激励，AI 仿真人剧也曾有 100 倍专项激励。独家剧 1,000 万次播放的基础估算为 $6,000，高激励下可能达数万美元。非独家不享受这类系数。</p>
          <p><strong>账号资格</strong>个人可申请 Creator Rewards，企业通过 Drama Center 或 Minis 发行。资格分别审核。符合条件的个人可同时获得创作者奖励和付费剧集收入，不能假定一个账号享有所有收益。</p>
          <p><strong>签约前确认</strong>非独家每万次约 $3.50，折合约 25 元人民币。签约前确认独家身份、评级、首发窗口、激励系数的适用条件、结算单价是否锁定，以及有效播放如何认定。</p>
        </aside>` : ''}`;
  }

  guide.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {region, platform, jump} = button.dataset;
    if (jump === 'earnings') {
      const heading = content.querySelector('.pub-earnings h3');
      heading.focus({preventScroll: true});
      heading.scrollIntoView({block: 'start'});
    } else if (jump === 'top') {
      guide.querySelector('.pub-regions [aria-pressed="true"]').focus({preventScroll: true});
      window.scrollTo(0, 0);
    } else if (region || platform) {
      if (button.getAttribute('aria-pressed') === 'true') return;
      button.parentElement.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      if (platform) selected = domestic.find(item => item.id === platform);
      const scrolled = guide.querySelector('.pub-body').getBoundingClientRect().top < 0;
      display(region === 'global' ? tiktok : selected);
      if (scrolled) guide.querySelector('.pub-body').scrollIntoView({block: 'start'});
    }
  });

  display(selected);
  publishingGuideCache = guide;
  return publishingGuideCache;
}

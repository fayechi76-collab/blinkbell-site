/**
 * BlinkBell marketing site — single edit point.
 *
 * Change copy, prices, Polar.sh checkout links, and installer URLs here.
 * - defaultLocale: "auto" follows the browser language, or pin "zh" / "en".
 * - An empty download URL shows a disabled “Installer coming soon” state.
 * - An empty checkout URL keeps the price visible and marks checkout as not open yet.
 * - Empty imprint strings render as yellow badges. Fill them before the public launch.
 */

export type Locale = 'en' | 'zh';

export interface Localed {
  en: string;
  zh: string;
}

export interface Block {
  heading: Localed;
  paragraphs: Localed[];
}

/** Verbatim statement for the About section. Do not reword. */
const aboutStatement: Localed = {
  zh: 'hi，你每天花多少时间在屏幕上？你的眼睛是否干涩胀痛？你是否感觉自己用眼过度？BlinkBell用起来吧，专门破解“看屏幕时容易忘记眨眼”这个问题，关注用眼健康，重塑卫生用眼好习惯。',
  en: "Hi, how much of your day do you spend on screens? Do your eyes feel dry, achy, or sore? Do you feel you're overusing your eyes? Give BlinkBell a try — built specifically to solve forgetting to blink while looking at screens, supporting eye wellness and helping you build healthier screen habits.",
};

/** Verbatim notice. Do not reword. */
const disclaimer: Localed = {
  zh: 'BlinkBell 旨在帮助长时间使用屏幕的群体关注用眼健康，建立健康用眼习惯，不用于任何医疗目的，也不能替代专业的眼科检查或医生意见。文献引用仅用于说明设计背景，不构成对任何健康效果的承诺。如果你持续感到眼部不适、视力变化或疼痛，请咨询眼科医生。',
  en: 'BlinkBell is designed to help people who spend long hours in front of screens pay attention to eye wellness and build healthier screen habits. It is not intended for any medical purpose and cannot replace a professional eye examination or medical advice. Cited literature is provided solely to explain the design background and does not constitute a promise of any health outcome. If you experience persistent eye discomfort, vision changes or pain, please consult an ophthalmologist or eye care professional.',
};

const literatureNote: Localed = {
  zh: '文献引用仅用于说明设计背景，不构成对任何健康效果的承诺。',
  en: 'Cited literature is provided solely to explain the design background and does not constitute a promise of any health outcome.',
};

const trialBody: Localed = {
  en: 'Basic is free forever. You can also try Pro free for 7 days on this computer, no card needed. On day 7, BlinkBell asks once, gently. If you don’t buy, it simply returns to Basic: no charge, no lock-out, and your settings stay as they are.',
  zh: '基础版永久免费。Pro 可在这台电脑上免费试用 7 天，无需银行卡。第 7 天，BlinkBell 只轻轻提醒你一次；不购买就自动回到基础版：不扣费、不锁定，你的设置照常保留。',
};

const finePrint: Localed = {
  en: 'Your one-time purchase covers the current version plus small compatibility fixes for your operating system. Future major versions are not promised. Your statutory rights are unaffected.',
  zh: '一次买断包含当前版本，以及适配操作系统的小型兼容性修补；不承诺包含日后的大版本。你依法享有的权利不受影响。',
};

/** Personal and trade details. Leave '' to show a yellow badge. */
const imprintValues = {
  name: '',
  street: '',
  postalCity: '',
  country: '',
  email: '',
  phone: '',
  legalForm: '',
  registerNumber: '',
  registerCourt: '',
  vatId: '',
  tradeAuthority: '',
  chamber: '',
  tradeRules: '',
  businessPurpose: '',
} as const;

export type ImprintKey = keyof typeof imprintValues;

export interface ImprintRow {
  key: ImprintKey;
  kind: 'text' | 'email' | 'phone';
  label: Localed;
  badge: Localed;
}

function imprintRow(
  key: ImprintKey,
  kind: ImprintRow['kind'],
  label: Localed,
  badge: Localed,
): ImprintRow {
  return { key, kind, label, badge };
}

export const siteConfig = {
  domain: 'https://blinkbell.app',
  defaultLocale: 'auto' as 'auto' | Locale,
  storageKey: 'blinkbell.lang',

  downloads: {
    macosUrl: '',
    windowsUrl: '',
  },

  pricing: {
    single: {
      eur: '€5.99',
      usd: '$5.99',
      checkoutUrl: '',
    },
    family: {
      eur: '€11.99',
      usd: '$11.99',
      checkoutUrl: '',
    },
  },

  polarUrl: 'https://polar.sh',
  dpaUrl: 'https://www.dsb.gv.at',

  imprintValues,

  imprintRows: [
    imprintRow('name', 'text', { en: 'Name', zh: '姓名' }, { en: 'Name to be added', zh: '姓名待补充' }),
    imprintRow(
      'street',
      'text',
      { en: 'Street address', zh: '街道地址' },
      { en: 'Street address to be added', zh: '街道地址待补充' },
    ),
    imprintRow(
      'postalCity',
      'text',
      { en: 'Postal code and city', zh: '邮编与城市' },
      { en: 'Postal code and city to be added', zh: '邮编与城市待补充' },
    ),
    imprintRow(
      'country',
      'text',
      { en: 'Country', zh: '国家或地区' },
      { en: 'Country to be added', zh: '国家或地区待补充' },
    ),
    imprintRow('email', 'email', { en: 'Email', zh: '电子邮箱' }, { en: 'Email to be added', zh: '邮箱待补充' }),
    imprintRow('phone', 'phone', { en: 'Telephone', zh: '电话' }, { en: 'Telephone to be added', zh: '电话待补充' }),
    imprintRow(
      'legalForm',
      'text',
      { en: 'Legal form', zh: '法律形式' },
      { en: 'Legal form to be added', zh: '法律形式待补充' },
    ),
    imprintRow(
      'registerNumber',
      'text',
      { en: 'Register number (Firmenbuchnummer)', zh: '登记号（Firmenbuchnummer）' },
      { en: 'Register number to be added', zh: '登记号待补充' },
    ),
    imprintRow(
      'registerCourt',
      'text',
      { en: 'Register court', zh: '登记法院' },
      { en: 'Register court to be added', zh: '登记法院待补充' },
    ),
    imprintRow(
      'vatId',
      'text',
      { en: 'VAT ID (UID)', zh: '增值税号（UID）' },
      { en: 'VAT ID to be added', zh: '增值税号待补充' },
    ),
    imprintRow(
      'tradeAuthority',
      'text',
      { en: 'Trade authority (Gewerbebehörde)', zh: '营业主管机关（Gewerbebehörde）' },
      { en: 'Trade authority to be added', zh: '营业主管机关待补充' },
    ),
    imprintRow(
      'chamber',
      'text',
      { en: 'Chamber (Wirtschaftskammer)', zh: '商会（Wirtschaftskammer）' },
      { en: 'Chamber to be added', zh: '商会待补充' },
    ),
    imprintRow(
      'tradeRules',
      'text',
      { en: 'Applicable trade rules', zh: '适用的营业法规' },
      { en: 'Trade rules to be added', zh: '营业法规待补充' },
    ),
    imprintRow(
      'businessPurpose',
      'text',
      { en: 'Business purpose', zh: '营业内容' },
      { en: 'Business purpose to be added', zh: '营业内容待补充' },
    ),
  ],

  copy: {
    brand: 'BlinkBell',
    brandZh: '眨眼铃',

    nav: {
      aria: { en: 'Sections', zh: '页面区块' },
      features: { en: 'How it works', zh: '功能' },
      about: { en: 'About', zh: '关于' },
      evidence: { en: 'Research', zh: '依据' },
      pricing: { en: 'Pricing', zh: '价格' },
      download: { en: 'Download', zh: '下载' },
      langGroup: { en: 'Language', zh: '语言' },
      skip: { en: 'Skip to content', zh: '跳到正文' },
      menu: { en: 'Menu', zh: '菜单' },
      menuClose: { en: 'Close', zh: '关闭' },
    },

    hero: {
      eyebrow: { en: 'Eye comfort & blinking habit companion', zh: '眼部舒适与眨眼习惯助手' },
      title: {
        en: 'Bring blinking back to your rhythm.',
        zh: '让眨眼，回到你的节奏里。',
      },
      open: {
        en: 'BlinkBell keeps a quiet beat in the corner of your screen, about 17 a minute. Catch it in your peripheral vision, blink along, and carry on with what you’re doing.',
        zh: 'BlinkBell 在屏幕一角打着一个安静的节拍，约每分钟 17 次。余光看见，自然跟上，手上的事不用停。',
      },
      animal: {
        en: 'Kids at home? Switch it on and try it together.',
        zh: '家里有小朋友？可以和他们一起打开试试。',
      },
      note: {
        en: 'Basic is free forever · Try Pro for 7 days, no card needed',
        zh: '基础版永久免费 · Pro 免费试用 7 天，无需银行卡',
      },
      mac: { en: 'Download for macOS', zh: '下载 macOS 版' },
      windows: { en: 'Download for Windows', zh: '下载 Windows 版' },
      pending: { en: 'Installer coming soon', zh: '安装包即将发布' },
      seeHow: { en: 'See how it works', zh: '看它怎么工作' },
      copyLink: { en: 'Copy link for your computer', zh: '复制链接发到电脑' },
      copied: { en: 'Link copied', zh: '链接已复制' },
    },

    stage: {
      title: { en: 'Notes', zh: '备忘' },
      lines: {
        en: ['Finish the chapter.', 'Reply before lunch.', 'Shut the laptop on time.'],
        zh: ['把这一章看完。', '午饭前回完邮件。', '到点就合上电脑。'],
      },
      blur: { en: 'Preview blur', zh: '预览模糊' },
      animals: { en: 'Animal Effects', zh: '动物特效' },
      off: { en: 'Off', zh: '关' },
      on: { en: 'On', zh: '开' },
      caption: {
        en: 'Always on top · clicks pass through · about 17 blinks a minute',
        zh: '置顶显示 · 不挡点击 · 约 17 次/分',
      },
      blink: { en: 'Blink once', zh: '让演示眨一下' },
      pauseBeat: { en: 'Pause beat', zh: '暂停节拍' },
      resumeBeat: { en: 'Resume beat', zh: '继续节拍' },
      beatLabel: { en: 'Peripheral Beat', zh: '余光节拍' },
      animalPreview: { en: 'Animal Effects preview', zh: '动物特效示意' },
    },

    privacyStrip: {
      en: 'No camera. Doesn’t read your screen. What you do never leaves this computer. No pop-ups or interruptions during normal use.',
      zh: '不用摄像头。不读取屏幕内容。你在做什么，不会传出这台电脑。正常使用过程中不弹窗、不打断。',
    },

    features: {
      kicker: { en: 'How it works', zh: '工作方式' },
      title: { en: 'Three quiet things.', zh: '安静地，做三件事。' },
      items: [
        {
          index: '01',
          title: { en: 'Peripheral Beat', zh: '余光节拍' },
          body: {
            en: 'It stays on top, and your clicks pass straight through it, so you keep working in your app. It beats about 17 times a minute without stealing focus.',
            zh: '始终显示在最上层，点击会直接穿过它，键盘输入仍留在你正在用的软件里。约每分钟 17 次，不抢焦点。',
          },
        },
        {
          index: '02',
          title: { en: 'Screen-blur reminder', zh: '屏幕模糊提醒' },
          body: {
            en: 'The screen softly blurs for a moment, then comes back into focus. Basic includes 1 preset. Pro lets you adjust strength, frequency and hours.',
            zh: '画面轻轻虚一下，再清晰回来。基础版含 1 个预设；Pro 可调强度、频率和时段。',
          },
        },
        {
          index: '03',
          title: { en: 'Animal Effects', zh: '动物特效' },
          body: {
            en: 'A frog, a puppy, a bunny and a cat. Off by default; switch them on when you want a livelier screen. Basic includes the basic levels. Pro adds parent settings: a time limit and a PIN.',
            zh: '青蛙、小狗、兔子、小猫。默认关闭，想热闹一点时再打开。基础版含基础关卡；Pro 增加家长设置：时长与密码。',
          },
        },
      ],
    },

    about: {
      kicker: { en: 'About', zh: '关于' },
      statement: aboutStatement,
    },

    evidence: {
      kicker: { en: 'Design notes', zh: '设计依据' },
      title: { en: 'Why 17 a minute?', zh: '节拍为什么是 17 次？' },
      note: literatureNote,
      whyLead: {
        en: 'It follows the natural blink rate of a person at quiet rest. Each box below is one minute.',
        zh: '它参照人在安静休息时的自然眨眼节奏。下图每一格代表一分钟。',
      },
      readLabel: { en: 'Reading', zh: '阅读时' },
      restLabel: { en: 'At quiet rest', zh: '安静休息' },
      talkLabel: { en: 'In conversation', zh: '交谈时' },
      perMin: { en: '/ min', zh: '次' },
      chartNote: {
        en: 'Averages for 150 healthy volunteers aged 5–87:',
        zh: '150 名 5–87 岁健康受试者的平均值：',
      },
      show: { en: 'Show the four studies', zh: '展开四篇文献' },
      hide: { en: 'Hide the studies', zh: '收起文献' },
      papers: [
        {
          name: 'Bentivoglio 1997',
          journal: 'Movement Disorders',
          pmid: '9399231',
          href: 'https://pubmed.ncbi.nlm.nih.gov/9399231/',
          finding: {
            zh: '150 名 5–87 岁的健康受试者：安静休息时平均约 17 次/分，交谈时约 26 次/分，阅读时约 4.5 次/分。',
            en: '150 healthy volunteers aged 5–87: on average about 17 blinks a minute at quiet rest, 26 in conversation and 4.5 while reading.',
          },
        },
        {
          name: 'Tsubota & Nakamori 1993',
          journal: 'N Engl J Med',
          pmid: '8426634',
          href: 'https://pubmed.ncbi.nlm.nih.gov/8426634/',
          finding: {
            zh: '104 名办公室职员：放松时 22±9 次/分，读书时 10±6，看显示器上的文字时 7±7。',
            en: '104 office workers: 22±9 blinks a minute when relaxed, 10±6 reading a book, 7±7 viewing text on a display.',
          },
        },
        {
          name: 'Hirota et al. 2013',
          journal: 'Optom Vis Sci',
          pmid: '23770659',
          href: 'https://pubmed.ncbi.nlm.nih.gov/23770659/',
          finding: {
            zh: '11 名受试者（平均约 21 岁）玩 60 分钟电脑游戏：总眨眼频率变化很小；作者认为，不完整的眨眼会影响泪膜稳定。样本很小，只能作为线索。',
            en: '11 people (mean age 21) played a computer game for 60 minutes. Total blink rate changed very little; the authors concluded that incomplete blinks contribute to tear-film instability. A very small sample: a lead, not proof.',
          },
        },
        {
          name: 'Wolffsohn et al. 2023 (TFOS Lifestyle)',
          journal: 'Ocul Surf',
          pmid: '37062428',
          href: 'https://pubmed.ncbi.nlm.nih.gov/37062428/',
          finding: {
            zh: '综述认为，屏幕相关的眼表问题加重，主要与眨眼变少且不完整、屈光或双眼视功能问题、任务的认知负荷，以及屏幕位置、大小、亮度和眩光有关。改善眨眼、优化环境、定期休息“可能有帮助”，但各类干预总体尚未确立；阻挡蓝光看起来没有效果。BlinkBell 不做蓝光滤镜。',
            en: 'Review: screen-related worsening of eye-surface problems is mainly attributed to fewer and less complete blinks, refractive or binocular vision issues, the mental demand of the task, and screen position, size, brightness and glare. Better blinking, a better work set-up and regular breaks “may help”, but interventions are not well established. Blue-light blocking does not appear effective. BlinkBell is not a blue-light filter.',
          },
        },
      ],
    },

    pricing: {
      kicker: { en: 'One-time', zh: '一次买断' },
      title: { en: 'Pay once. No subscription.', zh: '付一次，不订阅。' },
      lead: { en: 'Prices include VAT where it applies.', zh: '价格含税（如适用）。' },
      trialTitle: { en: 'Try Pro free for 7 days, no card', zh: 'Pro 免费试用 7 天，无需银行卡' },
      trial: trialBody,
      freeName: { en: 'Basic', zh: '基础版' },
      freePrice: { en: 'Free', zh: '免费' },
      freeDetail: { en: 'Free forever', zh: '永久免费' },
      singleName: { en: 'Single', zh: '单设备版' },
      familyName: { en: 'Family 3-Pack', zh: '家庭版（3 台）' },
      oneDevice: { en: '1 device', zh: '1 台设备' },
      threeDevices: { en: '3 devices', zh: '3 台设备' },
      oneTime: { en: 'One-time purchase', zh: '一次买断' },
      buySingle: { en: 'Buy Single', zh: '购买单设备版' },
      buyFamily: { en: 'Buy Family 3-Pack', zh: '购买家庭版' },
      checkoutSoon: { en: 'Checkout coming soon', zh: '即将开放购买' },
      included: { en: 'No payment needed', zh: '无需付费' },
      tableTitle: { en: 'Basic vs Pro', zh: '基础版与 Pro 有什么不同' },
      colBasic: { en: 'Basic', zh: '基础版' },
      colPro: { en: 'Pro', zh: 'Pro' },
      proTrial: { en: '7-day trial', zh: '7 天试用' },
      yes: { en: 'Included', zh: '包含' },
      no: { en: 'Not included', zh: '不含' },
      fine: finePrint,
      perDevice: { en: 'About €4.00 per device', zh: '每台约 €4.00' },
      rows: [
        {
          label: { en: 'Peripheral Beat (~17/min)', zh: '余光节拍（约 17 次/分）' },
          basic: { en: '✓', zh: '✓' },
          pro: { en: '✓', zh: '✓' },
        },
        {
          label: { en: 'Screen blur reminder', zh: '屏幕模糊提醒' },
          basic: { en: '1 preset', zh: '1 个预设' },
          pro: { en: 'Adjustable strength, frequency and hours', zh: '强度、频率、时段均可调' },
        },
        {
          label: { en: 'Do not disturb', zh: '免打扰' },
          basic: { en: 'Pauses for fullscreen and video', zh: '全屏或播放视频时暂停' },
          pro: { en: 'Per-app list and working hours', zh: '按应用名单和工作时段设置' },
        },
        {
          label: { en: 'Animal Effects (off by default)', zh: '动物特效（默认关闭）' },
          basic: { en: 'Basic levels', zh: '基础关卡' },
          pro: { en: 'Parent settings: time limit and PIN', zh: '家长设置：时长与密码' },
        },
        {
          label: { en: 'Adaptive rhythm (10–25/min)', zh: '自适应节奏（10–25 次/分）' },
          basic: { en: '—', zh: '—' },
          pro: { en: '✓', zh: '✓' },
        },
      ],
    },

    download: {
      kicker: { en: 'Desktop', zh: '桌面版' },
      title: { en: 'Download', zh: '下载' },
      lead: {
        en: 'Native apps for macOS and Windows that sit quietly in your menu bar or system tray.',
        zh: '支持 macOS 与 Windows 的原生应用，常驻菜单栏或系统托盘。',
      },
      macTitle: { en: 'macOS', zh: 'macOS' },
      winTitle: { en: 'Windows', zh: 'Windows' },
      macFile: '.dmg',
      winFile: '.exe',
      macAction: { en: 'Download .dmg', zh: '下载 .dmg' },
      winAction: { en: 'Download .exe', zh: '下载 .exe' },
      pending: { en: 'Installer coming soon', zh: '安装包即将发布' },
      pendingHelp: {
        en: 'The download link will appear here once the installer is released.',
        zh: '正式安装包发布后，下载链接会出现在这里。',
      },
      mobile: { en: 'iOS and Android versions are coming soon.', zh: 'iOS 与 Android 版本即将推出。' },
    },

    faq: {
      kicker: { en: 'FAQ', zh: '问答' },
      title: { en: 'Questions', zh: '常见问题' },
      items: [
        {
          q: {
            en: 'Does BlinkBell use my camera or send my activity anywhere?',
            zh: 'BlinkBell 会用摄像头吗？会把我在做的事传出去吗？',
          },
          a: [
            {
              en: 'No camera. BlinkBell doesn’t read your screen, doesn’t collect what you do, and sends none of it over the network. Your settings stay on your computer. If you buy Pro, Polar.sh handles payment as Merchant of Record, and your license key is checked with Polar online.',
              zh: '不用摄像头。BlinkBell 不读取屏幕内容，不采集你在做的事，也不把这些传上网。设置保存在你的电脑里。如果你购买 Pro，付款由记录商户（Merchant of Record）Polar.sh 处理，许可密钥会联网交给 Polar 校验。',
            },
          ],
        },
        {
          q: { en: 'How does the 7-day trial work?', zh: '7 天试用怎么算？' },
          a: [trialBody],
        },
        {
          q: { en: 'Is Pro a subscription?', zh: 'Pro 是订阅吗？' },
          a: [
            {
              en: 'No. Single ({singleEur} / {singleUsd}, 1 device) and Family 3-Pack ({familyEur} / {familyUsd}, 3 devices) are both one-time purchases. Basic stays free.',
              zh: '不是。单设备版（{singleEur} / {singleUsd}，1 台设备）和家庭版（{familyEur} / {familyUsd}，3 台设备）都是一次性付费。基础版一直免费。',
            },
          ],
        },
        {
          q: { en: 'Is BlinkBell a medical product?', zh: 'BlinkBell 是医疗产品吗？' },
          a: [disclaimer],
        },
      ],
    },

    disclaimer,
    noticeTitle: { en: 'Notice', zh: '说明' },

    footer: {
      privacy: { en: 'Privacy Notice', zh: '隐私说明' },
      terms: { en: 'Terms', zh: '使用条款' },
      imprint: { en: 'Impressum', zh: '法律信息' },
      rights: { en: '© 2026 BlinkBell', zh: '© 2026 BlinkBell' },
    },

    pages: {
      home: {
        title: { en: 'BlinkBell · Blinking Habit Companion', zh: 'BlinkBell 眨眼铃 · 眨眼习惯助手' },
        description: {
          en: 'BlinkBell is a calm desktop companion for macOS and Windows: a quiet beat in the corner of your screen, about 17 times a minute, a screen-blur reminder, and Animal Effects that stay off until you turn them on.',
          zh: 'BlinkBell 眨眼铃，macOS 与 Windows 上的眨眼习惯助手：屏幕一角约每分钟 17 次的余光节拍、屏幕模糊提醒，以及默认关闭的动物特效。',
        },
        path: '/',
      },
      privacy: {
        title: { en: 'Privacy Notice · BlinkBell', zh: '隐私说明 · BlinkBell' },
        description: {
          en: 'BlinkBell uses no camera, doesn’t collect what you do, and sends none of it over the network. Purchases are handled by Polar.sh.',
          zh: 'BlinkBell 不用摄像头，不采集你在做的事，也不把这些传上网。购买由 Polar.sh 处理。',
        },
        path: '/privacy/',
      },
      terms: {
        title: { en: 'Terms · BlinkBell', zh: '使用条款 · BlinkBell' },
        description: {
          en: 'Basic is free. Pro is a one-time purchase for 1 or 3 devices, with a 7-day free trial and no card needed.',
          zh: '基础版免费。Pro 一次买断，分 1 台和 3 台两种，可免费试用 7 天，无需银行卡。',
        },
        path: '/terms/',
      },
      imprint: {
        title: { en: 'Impressum · BlinkBell', zh: '法律信息 · BlinkBell' },
        description: {
          en: 'Provider information for BlinkBell under § 5 of the Austrian E-Commerce Act (ECG).',
          zh: '根据奥地利电子商务法（ECG）第 5 条列出的 BlinkBell 提供者信息。',
        },
        path: '/imprint/',
      },
    },

    legal: {
      openFields: {
        en: 'Yellow fields are still open. Fill them in before the site goes public.',
        zh: '黄色项尚未填写，请在网站公开前补齐。',
      },
      privacyIntro: {
        en: 'This notice explains how BlinkBell handles information. The provider is the person or business named in the Impressum.',
        zh: '本说明介绍 BlinkBell 如何处理信息。提供者即“法律信息”页所列的个人或商号。',
      },
      privacy: [
        {
          heading: { en: 'The desktop app', zh: '桌面应用' },
          paragraphs: [
            {
              en: 'BlinkBell runs on your computer. It does not use a camera or read what is on your screen. It does not collect what you do or send that over the network. Your settings stay on that computer.',
              zh: 'BlinkBell 在你的电脑上运行。它不使用摄像头，不读取屏幕内容，不采集你在做的事，也不把这些传上网。设置保存在这台电脑上。',
            },
          ],
        },
        {
          heading: { en: 'The 7-day trial', zh: '7 天试用' },
          paragraphs: [trialBody],
        },
        {
          heading: { en: 'This website', zh: '本网站' },
          paragraphs: [
            {
              en: 'This site presents the product and offers downloads. Your language choice is saved in your browser’s localStorage. The site uses no analytics and sets no tracking cookies.',
              zh: '本网站用于介绍产品和提供下载。你选择的语言保存在浏览器的 localStorage 中。本网站不使用访问统计，也不设置跟踪 Cookie。',
            },
          ],
        },
        {
          heading: { en: 'Purchases and license validation', zh: '购买与许可校验' },
          paragraphs: [
            {
              en: 'If you buy Pro, Polar.sh handles the payment as Merchant of Record ({polarUrl}), under its own terms and privacy notice. BlinkBell does not receive your card number. Your license key is validated with Polar so that Pro can be switched on for the number of devices you bought, 1 or 3.',
              zh: '如果你购买 Pro，付款由记录商户（Merchant of Record，即法律上的销售方）Polar.sh 处理（{polarUrl}），适用 Polar 自己的条款与隐私说明。BlinkBell 不会收到你的银行卡号。许可密钥会交由 Polar 校验，以便按你购买的设备数量（1 台或 3 台）启用 Pro。',
            },
          ],
        },
        {
          heading: { en: 'How long records are kept', zh: '记录保存多久' },
          paragraphs: [
            {
              en: 'BlinkBell keeps no separate customer database for the app. Polar retains purchase records under its own rules.',
              zh: 'BlinkBell 不为本应用另建客户数据库。购买记录由 Polar 按其规则保存。',
            },
          ],
        },
        {
          heading: { en: 'Your rights', zh: '你的权利' },
          paragraphs: [
            {
              en: 'You may ask to access, correct, erase, restrict or receive a copy of personal data that we or Polar hold about you, and you may object to its processing. You may also lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40-42, 1030 Wien): {dpaUrl}',
              zh: '对于我们或 Polar 持有的与你有关的个人数据，你可以要求查阅、更正、删除、限制处理或获取副本，也可以对处理提出异议。你还可以向奥地利数据保护局投诉（Österreichische Datenschutzbehörde，Barichgasse 40-42, 1030 Wien）：{dpaUrl}',
            },
          ],
        },
      ] as Block[],
      terms: [
        {
          heading: { en: 'The agreement', zh: '协议' },
          paragraphs: [
            {
              en: 'These terms cover the BlinkBell desktop app and this website. The provider is named in the Impressum. When you use BlinkBell, these terms apply, together with the notice at the bottom of each page.',
              zh: '本条款适用于 BlinkBell 桌面应用和本网站，提供者见“法律信息”页。使用 BlinkBell 时，本条款与每页底部的说明一并适用。',
            },
          ],
        },
        {
          heading: { en: 'Basic and Pro', zh: '基础版与 Pro' },
          paragraphs: [
            {
              en: 'Basic is free forever and includes the Peripheral Beat, 1 screen-blur preset, pausing for fullscreen and video, and the basic levels of Animal Effects. Pro is a one-time purchase, not a subscription: Single at {singleEur} ({singleUsd}) for 1 device, or Family 3-Pack at {familyEur} ({familyUsd}) for 3 devices.',
              zh: '基础版永久免费，包含余光节拍、1 个屏幕模糊预设、全屏或播放视频时暂停，以及动物特效基础关卡。Pro 为一次买断，不是订阅：单设备版 {singleEur}（{singleUsd}），限 1 台设备；家庭版 {familyEur}（{familyUsd}），限 3 台设备。',
            },
          ],
        },
        {
          heading: { en: 'The 7-day trial', zh: '7 天试用' },
          paragraphs: [trialBody],
        },
        {
          heading: { en: 'Payment', zh: '付款' },
          paragraphs: [
            {
              en: 'Polar.sh, as Merchant of Record, handles checkout, tax and payment records: {polarUrl}. BlinkBell does not store your card details.',
              zh: '结算、税费与付款记录由记录商户 Polar.sh 处理：{polarUrl}。BlinkBell 不保存你的银行卡信息。',
            },
          ],
        },
        {
          heading: { en: 'Updates', zh: '更新' },
          paragraphs: [finePrint],
        },
        {
          heading: { en: 'The notice', zh: '说明' },
          paragraphs: [
            {
              en: 'The notice in the footer forms part of these terms.',
              zh: '页脚中的说明是本条款的一部分。',
            },
            disclaimer,
          ],
        },
        {
          heading: { en: 'Law', zh: '法律' },
          paragraphs: [
            {
              en: 'These terms are governed by Austrian law. If you are a consumer, the protections that apply where you live remain in place, as do any rights that cannot legally be excluded.',
              zh: '本条款适用奥地利法律。如果你是消费者，你居住地的消费者保护规定仍然适用；法律不允许排除的权利不受影响。',
            },
          ],
        },
      ] as Block[],
      imprintTitle: { en: 'Impressum', zh: '法律信息' },
      imprintLead: {
        en: 'Information according to § 5 of the Austrian E-Commerce Act (ECG).',
        zh: '根据奥地利电子商务法（ECG）第 5 条提供的信息。',
      },
      contactTitle: { en: 'Contact', zh: '联系' },
    },
  },
} as const;

export type PageId = 'home' | 'privacy' | 'terms' | 'imprint';

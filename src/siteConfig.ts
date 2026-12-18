/**
 * BlinkBell marketing site — single edit point.
 *
 * Change copy, prices, Polar.sh checkout links, and installer URLs here.
 * - defaultLocale: "auto" follows the browser language, or pin "zh", "en", or "de".
 * - An empty download URL shows a disabled “Installer coming soon” state.
 * - An empty checkout URL keeps the price visible and marks checkout as not open yet.
 * - Public contact email is contactEmail. The imprint lists only the pre-launch fields.
 */

export type Locale = 'en' | 'zh' | 'de';

export interface Localed {
  en: string;
  zh: string;
  de: string;
}

export interface Block {
  heading: Localed;
  paragraphs: Localed[];
}

/** Verbatim statement for the About section. Do not reword. */
const aboutStatement: Localed = {
  zh: 'hi，你每天花多少时间在屏幕上？你的眼睛是否干涩胀痛？你是否感觉自己用眼过度？BlinkBell用起来吧，专门破解“看屏幕时容易忘记眨眼”这个问题，关注用眼健康，重塑卫生用眼好习惯。',
  en: "Hi, how much of your day do you spend on screens? Do your eyes feel dry, achy, or sore? Do you feel you're overusing your eyes? Give BlinkBell a try — built specifically to solve forgetting to blink while looking at screens, supporting eye wellness and helping you build healthier screen habits.",
  de: 'Hi, wie viel deines Tages verbringst du vor dem Bildschirm? Fühlen sich deine Augen trocken, müde oder wund an? Hast du das Gefühl, sie zu überanstrengen? Probier BlinkBell aus — gemacht dafür, dass du beim Blick auf den Bildschirm das Blinzeln nicht vergisst, für mehr Augenwohl und ruhigere Bildschirmgewohnheiten.',
};

/** Verbatim notice. Do not reword. */
const disclaimer: Localed = {
  zh: 'BlinkBell 旨在帮助长时间使用屏幕的群体关注用眼健康，建立健康用眼习惯，不用于任何医疗目的，也不能替代专业的眼科检查或医生意见。文献引用仅用于说明设计背景，不构成对任何健康效果的承诺。如果你持续感到眼部不适、视力变化或疼痛，请咨询眼科医生。',
  en: 'BlinkBell is designed to help people who spend long hours in front of screens pay attention to eye wellness and build healthier screen habits. It is not intended for any medical purpose and cannot replace a professional eye examination or medical advice. Cited literature is provided solely to explain the design background and does not constitute a promise of any health outcome. If you experience persistent eye discomfort, vision changes or pain, please consult an ophthalmologist or eye care professional.',
  de: 'BlinkBell soll Menschen, die lange vor dem Bildschirm sitzen, helfen, auf ihr Augenwohl zu achten und ruhigere Bildschirmgewohnheiten aufzubauen. Es ist nicht für einen medizinischen Zweck gedacht und ersetzt weder eine Untersuchung beim Augenarzt noch einen ärztlichen Rat. Zitierte Literatur dient nur dazu, den Entwurf zu erklären, und ist kein Versprechen auf eine Wirkung für die Gesundheit. Wenn Beschwerden an den Augen, Veränderungen des Sehens oder Schmerzen anhalten, sprich bitte mit einem Augenarzt.',
};

const literatureNote: Localed = {
  zh: '文献引用仅用于说明设计背景，不构成对任何健康效果的承诺。',
  en: 'Cited literature is provided solely to explain the design background and does not constitute a promise of any health outcome.',
  de: 'Zitierte Literatur dient nur dazu, den Entwurf zu erklären, und ist kein Versprechen auf eine Wirkung für die Gesundheit.',
};

const trialBody: Localed = {
  en: 'Basic is free forever. You can also try Pro free for 7 days on this computer, no card needed. On day 7, BlinkBell asks once, gently. If you don’t buy, it simply returns to Basic: no charge, no lock-out, and your settings stay as they are.',
  zh: '基础版永久免费。Pro 可在这台电脑上免费试用 7 天，无需银行卡。第 7 天，BlinkBell 只轻轻提醒你一次；不购买就自动回到基础版：不扣费、不锁定，你的设置照常保留。',
  de: 'Basis bleibt für immer kostenlos. Pro kannst du auf diesem Computer 7 Tage kostenlos ausprobieren, ohne Karte. Am 7. Tag fragt BlinkBell einmal, leise. Wenn du nicht kaufst, kehrt es einfach zu Basis zurück: keine Abbuchung, keine Sperre, und deine Einstellungen bleiben.',
};

const finePrint: Localed = {
  en: 'Your one-time purchase covers the current version plus small compatibility fixes for your operating system. Future major versions are not promised. Your statutory rights are unaffected.',
  zh: '一次买断包含当前版本，以及适配操作系统的小型兼容性修补；不承诺包含日后的大版本。你依法享有的权利不受影响。',
  de: 'Dein einmaliger Kauf umfasst die aktuelle Version sowie kleine Anpassungen an dein Betriebssystem. Künftige große Versionen sind nicht zugesagt. Deine gesetzlichen Rechte bleiben unberührt.',
};

export interface ImprintField {
  kind: 'text' | 'email';
  label: Localed;
  value: Localed;
}

export const siteConfig = {
  domain: 'https://blinkbell.app',
  defaultLocale: 'auto' as 'auto' | Locale,
  storageKey: 'blinkbell.lang',

  downloads: {
    windowsUrl:
      'https://github.com/fayechi76-collab/blinkbell-site/releases/download/v1.0.2/BlinkBell-v1.0.2-win-x64.zip',
    macosUrl:
      'https://github.com/fayechi76-collab/blinkbell-site/releases/download/v1.0.2/BlinkBell-v1.0.2-mac-arm64.zip',
    macosIntelUrl:
      'https://github.com/fayechi76-collab/blinkbell-site/releases/download/v1.0.2/BlinkBell-v1.0.2-mac-x64.zip',
    androidUrl:
      'https://github.com/fayechi76-collab/blinkbell-site/releases/download/v1.0.2/BlinkBell-v1.0.2-android.apk',
    releaseNotesUrl: 'https://github.com/fayechi76-collab/blinkbell-site/releases/tag/v1.0.2',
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
  contactEmail: 'support@blinkbell.app',

  imprintFields: [
    {
      kind: 'text',
      label: { en: 'Provider', zh: '项目名称', de: 'Anbieter' },
      value: { en: 'BlinkBell', zh: 'BlinkBell', de: 'BlinkBell' },
    },
    {
      kind: 'text',
      label: { en: 'Location', zh: '所在地', de: 'Ort' },
      value: { en: '4020 Linz, Austria', zh: '奥地利林茨（4020 Linz, Austria）', de: '4020 Linz, Österreich' },
    },
    {
      kind: 'email',
      label: { en: 'Email', zh: '电子邮箱', de: 'E-Mail' },
      value: { en: 'support@blinkbell.app', zh: 'support@blinkbell.app', de: 'support@blinkbell.app' },
    },
    {
      kind: 'text',
      label: { en: 'Status', zh: '当前状态', de: 'Stand' },
      value: {
        en: 'Independent software project (pre-launch)',
        zh: '独立软件项目（发布前展示阶段）',
        de: 'Unabhängiges Softwareprojekt (vor der Veröffentlichung)',
      },
    },
  ] as ImprintField[],

  copy: {
    brand: 'BlinkBell',

    nav: {
      aria: { en: 'Sections', zh: '页面区块', de: 'Bereiche' },
      features: { en: 'How it works', zh: '功能', de: 'So funktioniert es' },
      about: { en: 'About', zh: '关于', de: 'Über' },
      evidence: { en: 'Research', zh: '依据', de: 'Studien' },
      pricing: { en: 'Pricing', zh: '价格', de: 'Preise' },
      download: { en: 'Download', zh: '下载', de: 'Download' },
      langGroup: { en: 'Language', zh: '语言', de: 'Sprache' },
      skip: { en: 'Skip to content', zh: '跳到正文', de: 'Zum Inhalt' },
      menu: { en: 'Menu', zh: '菜单', de: 'Menü' },
      menuClose: { en: 'Close', zh: '关闭', de: 'Schließen' },
    },

    hero: {
      eyebrow: { en: 'Eye comfort & blinking habit companion', zh: '眼部舒适与眨眼习惯助手', de: 'Begleiter für Augenkomfort und Blinzelgewohnheit' },
      title: {
        en: 'Bring blinking back to your rhythm.',
        zh: '让眨眼，回到你的节奏里。',
        de: 'Bring das Blinzeln zurück in deinen Rhythmus.',
      },
      open: {
        en: 'BlinkBell keeps a quiet beat in the corner of your screen, about 17 a minute. Catch it in your peripheral vision, blink along, and carry on with what you’re doing.',
        zh: 'BlinkBell 在屏幕一角打着一个安静的节拍，约每分钟 17 次。余光看见，自然跟上，手上的事不用停。',
        de: 'BlinkBell hält einen leisen Takt in der Ecke deines Bildschirms, etwa 17 Mal in der Minute. Du siehst ihn aus dem Augenwinkel, blinzelst mit und machst weiter.',
      },
      animal: {
        en: 'Kids at home? Switch it on and try it together.',
        zh: '家里有小朋友？可以和他们一起打开试试。',
        de: 'Kinder zu Hause? Schaltet es ein und probiert es zusammen.',
      },
      note: {
        en: 'Basic is free forever · Try Pro for 7 days, no card needed',
        zh: '基础版永久免费 · Pro 免费试用 7 天，无需银行卡',
        de: 'Basis bleibt für immer kostenlos · Pro 7 Tage testen, ohne Karte',
      },
      mac: { en: 'Download for macOS', zh: '下载 macOS 版', de: 'Für macOS herunterladen' },
      windows: { en: 'Download for Windows', zh: '下载 Windows 版', de: 'Für Windows herunterladen' },
      pending: { en: 'Installer coming soon', zh: '安装包即将发布', de: 'Installation folgt' },
      available: { en: 'macOS and Windows downloads', zh: 'macOS 与 Windows 下载', de: 'Downloads für macOS und Windows' },
      seeHow: { en: 'See how it works', zh: '看它怎么工作', de: 'So funktioniert es' },
      copyLink: { en: 'Copy link for your computer', zh: '复制链接发到电脑', de: 'Link für deinen Computer kopieren' },
      copied: { en: 'Link copied', zh: '链接已复制', de: 'Link kopiert' },
    },

    stage: {
      title: { en: 'Notes', zh: '备忘', de: 'Notizen' },
      lines: {
        en: ['Finish the chapter.', 'Reply before lunch.', 'Shut the laptop on time.'],
        zh: ['把这一章看完。', '午饭前回完邮件。', '到点就合上电脑。'],
        de: ['Das Kapitel zu Ende lesen.', 'Vor dem Mittagessen antworten.', 'Den Laptop pünktlich zuklappen.'],
      },
      blur: { en: 'Preview blur', zh: '预览模糊', de: 'Unschärfe ansehen' },
      animals: { en: 'Animal Effects', zh: '动物特效', de: 'Tiereffekte' },
      off: { en: 'Off', zh: '关', de: 'Aus' },
      on: { en: 'On', zh: '开', de: 'Ein' },
      caption: {
        en: 'Always on top · clicks pass through · about 17 blinks a minute',
        zh: '置顶显示 · 不挡点击 · 约 17 次/分',
        de: 'Immer oben · Klicks gehen durch · etwa 17 Mal pro Minute',
      },
      blink: { en: 'Blink once', zh: '让演示眨一下', de: 'Einmal blinzeln' },
      pauseBeat: { en: 'Pause beat', zh: '暂停节拍', de: 'Takt pausieren' },
      resumeBeat: { en: 'Resume beat', zh: '继续节拍', de: 'Takt weiter' },
      beatLabel: { en: 'Peripheral Beat', zh: '余光节拍', de: 'Takt im Augenwinkel' },
      animalPreview: { en: 'Animal Effects preview', zh: '动物特效示意', de: 'Vorschau der Tiereffekte' },
    },

    promises: {
      kicker: { en: 'Built for quiet trust', zh: '安静的信任', de: 'Ruhiges Vertrauen' },
      title: {
        en: 'Four promises for your privacy & comfort',
        zh: '关于隐私与舒适的四个承诺',
        de: 'Vier Versprechen für Privatsphäre & Komfort',
      },
      items: [
        {
          icon: 'camera',
          title: { en: 'No camera', zh: '不用摄像头', de: 'Keine Kamera' },
          body: {
            en: 'The app never switches your camera on.',
            zh: '应用不会打开你的摄像头。',
            de: 'Die App schaltet deine Kamera nicht ein.',
          },
        },
        {
          icon: 'eye',
          title: { en: "Doesn't read your screen", zh: '不读取屏幕内容', de: 'Liest den Bildschirm nicht' },
          body: {
            en: 'What is on your display stays unread.',
            zh: '屏幕上的内容不会被读取。',
            de: 'Was auf dem Display steht, wird nicht gelesen.',
          },
        },
        {
          icon: 'lock',
          title: { en: 'Stays on this computer', zh: '不出这台电脑', de: 'Bleibt auf diesem Computer' },
          body: {
            en: 'What you do never leaves this computer.',
            zh: '你在做什么，不会传出这台电脑。',
            de: 'Was du tust, verlässt diesen Computer nicht.',
          },
        },
        {
          icon: 'bell',
          title: { en: 'No pop-ups', zh: '不弹窗、不打断', de: 'Keine Pop-ups' },
          body: {
            en: 'No pop-ups or interruptions during normal use.',
            zh: '正常使用时不弹窗，也不打断你。',
            de: 'Im normalen Gebrauch keine Fenster und keine Unterbrechung.',
          },
        },
      ],
    },

    features: {
      kicker: { en: 'How it works', zh: '工作方式', de: 'So funktioniert es' },
      title: { en: 'Three quiet things.', zh: '安静地，做三件事。', de: 'Drei leise Dinge.' },
      items: [
        {
          index: '01',
          title: { en: 'Peripheral Beat', zh: '余光节拍', de: 'Takt im Augenwinkel' },
          body: {
            en: 'It stays on top, and your clicks pass straight through it, so you keep working in your app. It beats about 17 times a minute without stealing focus.',
            zh: '始终显示在最上层，点击会直接穿过它，键盘输入仍留在你正在用的软件里。约每分钟 17 次，不抢焦点。',
            de: 'Er bleibt oben, und deine Klicks gehen hindurch, damit du in deiner App weiterarbeitest. Er schlägt etwa 17 Mal in der Minute, ohne den Fokus zu nehmen.',
          },
        },
        {
          index: '02',
          title: { en: 'Screen-blur reminder', zh: '屏幕模糊提醒', de: 'Unschärfe-Erinnerung' },
          body: {
            en: 'The screen softly blurs for a moment, then comes back into focus. Basic includes 1 preset. Pro lets you adjust strength, frequency and hours.',
            zh: '画面轻轻虚一下，再清晰回来。基础版含 1 个预设；Pro 可调强度、频率和时段。',
            de: 'Der Bildschirm wird kurz weich und dann wieder klar. Basis enthält 1 Voreinstellung. Bei Pro stellst du Stärke, Häufigkeit und Stunden ein.',
          },
        },
        {
          index: '03',
          title: { en: 'Animal Effects', zh: '动物特效', de: 'Tiereffekte' },
          body: {
            en: 'A frog, a puppy, a bunny and a cat. Off by default; switch them on when you want a livelier screen. Basic includes the basic levels. Pro adds parent settings: a time limit and a PIN.',
            zh: '青蛙、小狗、兔子、小猫。默认关闭，想热闹一点时再打开。基础版含基础关卡；Pro 增加家长设置：时长与密码。',
            de: 'Ein Frosch, ein Welpe, ein Hase und eine Katze. Standardmäßig aus; schalte sie ein, wenn der Bildschirm lebendiger sein soll. Basis enthält die einfachen Stufen. Pro ergänzt Elterneinstellungen: ein Zeitlimit und eine PIN.',
          },
        },
      ],
    },

    about: {
      kicker: { en: 'About', zh: '关于', de: 'Über' },
      statement: aboutStatement,
    },

    evidence: {
      kicker: { en: 'Design notes', zh: '设计依据', de: 'Zum Entwurf' },
      title: { en: 'Why 17 a minute?', zh: '节拍为什么是 17 次？', de: 'Warum 17 Mal in der Minute?' },
      note: literatureNote,
      whyLead: {
        en: 'It follows the natural blink rate of a person at quiet rest. Each box below is one minute.',
        zh: '它参照人在安静休息时的自然眨眼节奏。下图每一格代表一分钟。',
        de: 'Er folgt dem natürlichen Blinzelrhythmus eines Menschen in ruhiger Pause. Jedes Feld unten ist eine Minute.',
      },
      readLabel: { en: 'Reading', zh: '阅读时', de: 'Beim Lesen' },
      restLabel: { en: 'At quiet rest', zh: '安静休息', de: 'In ruhiger Pause' },
      talkLabel: { en: 'In conversation', zh: '交谈时', de: 'Im Gespräch' },
      perMin: { en: '/ min', zh: '次', de: '/ Min.' },
      chartNote: {
        en: 'Averages for 150 healthy volunteers aged 5–87:',
        zh: '150 名 5–87 岁健康受试者的平均值：',
        de: 'Mittelwerte von 150 gesunden Freiwilligen im Alter von 5–87 Jahren:',
      },
      refsTitle: { en: 'References', zh: '参考文献', de: 'Quellen & Studien' },
      refsLead: {
        en: 'The blink-rate figures above come from these published studies:',
        zh: '以上关于屏幕前眨眼频率下降的数字，参考自以下公开研究：',
        de: 'Die obigen Angaben zur Blinzelfrequenz am Bildschirm stammen aus diesen veröffentlichten Studien:',
      },
      show: { en: 'Show the three studies', zh: '展开三篇文献', de: 'Die drei Studien zeigen' },
      hide: { en: 'Hide the studies', zh: '收起文献', de: 'Studien einklappen' },
      papers: [
        {
          name: 'Bentivoglio 1997',
          journal: 'Movement Disorders',
          pmid: '9399231',
          href: 'https://pubmed.ncbi.nlm.nih.gov/9399231/',
          finding: {
            zh: '150 名 5–87 岁的健康受试者：安静休息时平均约 17 次/分，交谈时约 26 次/分，阅读时约 4.5 次/分。',
            en: '150 healthy volunteers aged 5–87: on average about 17 blinks a minute at quiet rest, 26 in conversation and 4.5 while reading.',
            de: '150 gesunde Freiwillige im Alter von 5–87: im Schnitt etwa 17 Blinzler pro Minute in ruhiger Pause, 26 im Gespräch und 4,5 beim Lesen.',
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
            de: '104 Menschen im Büro: 22±9 Blinzler pro Minute in Ruhe, 10±6 beim Lesen eines Buchs, 7±7 beim Lesen von Text auf einem Display.',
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
            de: '11 Menschen (Durchschnittsalter 21) spielten 60 Minuten ein Computerspiel. Die gesamte Blinzelfrequenz änderte sich kaum. Die Autorinnen und Autoren kamen zu dem Schluss, dass unvollständiges Blinzeln den Tränenfilm weniger stabil macht. Eine sehr kleine Gruppe: ein Hinweis, kein Beweis.',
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
            de: 'Überblick: stärkere Beschwerden der Augenoberfläche am Bildschirm hängen vor allem mit seltenerem und unvollständigerem Blinzeln zusammen, mit Fragen der Sehstärke oder des beidäugigen Sehens, mit der geistigen Last der Aufgabe und mit Position, Größe, Helligkeit und Blendung des Bildschirms. Besseres Blinzeln, ein besserer Arbeitsplatz und regelmäßige Pausen „können helfen“, doch solche Schritte sind insgesamt noch nicht gut belegt. Blaulicht zu sperren scheint nichts zu bewirken. BlinkBell ist kein Blaulichtfilter.',
          },
        },
      ],
    },

    pricing: {
      kicker: { en: 'One-time', zh: '一次买断', de: 'Einmalig' },
      title: { en: 'Pay once. No subscription.', zh: '付一次，不订阅。', de: 'Einmal zahlen. Kein Abo.' },
      lead: { en: 'Prices include VAT where it applies.', zh: '价格含税（如适用）。', de: 'Preise enthalten die Steuer, wo sie anfällt.' },
      trialTitle: { en: 'Try Pro free for 7 days, no card', zh: 'Pro 免费试用 7 天，无需银行卡', de: 'Pro 7 Tage testen, ohne Karte' },
      trial: trialBody,
      freeName: { en: 'Basic', zh: '基础版', de: 'Basis' },
      freePrice: { en: 'Free', zh: '免费', de: 'Kostenlos' },
      freeDetail: { en: 'Free forever', zh: '永久免费', de: 'Für immer kostenlos' },
      singleName: { en: 'Single', zh: '单设备版', de: 'Einzelgerät' },
      familyName: { en: 'Family 3-Pack', zh: '家庭版（3 台）', de: 'Familie, 3 Geräte' },
      oneDevice: { en: '1 device', zh: '1 台设备', de: '1 Gerät' },
      threeDevices: { en: '3 devices', zh: '3 台设备', de: '3 Geräte' },
      oneTime: { en: 'One-time purchase', zh: '一次买断', de: 'Einmaliger Kauf' },
      buySingle: { en: 'Buy Single', zh: '购买单设备版', de: 'Einzelgerät kaufen' },
      buyFamily: { en: 'Buy Family 3-Pack', zh: '购买家庭版', de: 'Familie kaufen' },
      checkoutSoon: { en: 'Checkout coming soon', zh: '即将开放购买', de: 'Kauf demnächst' },
      included: { en: 'No payment needed', zh: '无需付费', de: 'Keine Zahlung nötig' },
      tableTitle: { en: 'Basic vs Pro', zh: '基础版与 Pro 有什么不同', de: 'Basis und Pro' },
      colBasic: { en: 'Basic', zh: '基础版', de: 'Basis' },
      colPro: { en: 'Pro', zh: 'Pro', de: 'Pro' },
      proTrial: { en: '7-day trial', zh: '7 天试用', de: '7 Tage testen' },
      yes: { en: 'Included', zh: '包含', de: 'Enthalten' },
      no: { en: 'Not included', zh: '不含', de: 'Nicht enthalten' },
      fine: finePrint,
      perDevice: { en: 'About €4.00 per device', zh: '每台约 €4.00', de: 'Etwa 4,00 € pro Gerät' },
      rows: [
        {
          label: { en: 'Peripheral Beat (~17/min)', zh: '余光节拍（约 17 次/分）', de: 'Takt im Augenwinkel (etwa 17/Min.)' },
          basic: { en: '✓', zh: '✓', de: '✓' },
          pro: { en: '✓', zh: '✓', de: '✓' },
        },
        {
          label: { en: 'Screen blur reminder', zh: '屏幕模糊提醒', de: 'Unschärfe-Erinnerung' },
          basic: { en: '1 preset', zh: '1 个预设', de: '1 Voreinstellung' },
          pro: { en: 'Adjustable strength, frequency and hours', zh: '强度、频率、时段均可调', de: 'Stärke, Häufigkeit und Stunden einstellbar' },
        },
        {
          label: { en: 'Do not disturb', zh: '免打扰', de: 'Nicht stören' },
          basic: { en: 'Pauses for fullscreen and video', zh: '全屏或播放视频时暂停', de: 'Pause bei Vollbild und Video' },
          pro: { en: 'Per-app list and working hours', zh: '按应用名单和工作时段设置', de: 'Liste je App und Arbeitszeiten' },
        },
        {
          label: { en: 'Animal Effects (off by default)', zh: '动物特效（默认关闭）', de: 'Tiereffekte (standardmäßig aus)' },
          basic: { en: 'Basic levels', zh: '基础关卡', de: 'Einfache Stufen' },
          pro: { en: 'Parent settings: time limit and PIN', zh: '家长设置：时长与密码', de: 'Elterneinstellungen: Zeitlimit und PIN' },
        },
        {
          label: { en: 'Adaptive rhythm (10–25/min)', zh: '自适应节奏（10–25 次/分）', de: 'Angepasster Rhythmus (10–25/Min.)' },
          basic: { en: '—', zh: '—', de: '—' },
          pro: { en: '✓', zh: '✓', de: '✓' },
        },
      ],
    },

    download: {
      kicker: { en: 'Desktop', zh: '桌面版', de: 'Desktop' },
      title: { en: 'Download', zh: '下载', de: 'Download' },
      lead: {
        en: 'Native apps for macOS and Windows that sit quietly in your menu bar or system tray.',
        zh: '支持 macOS 与 Windows 的原生应用，常驻菜单栏或系统托盘。',
        de: 'Native Apps für macOS und Windows, die leise in der Menüleiste oder im Infobereich bleiben.',
      },
      macTitle: { en: 'macOS (Apple Silicon)', zh: 'macOS（Apple 芯片）', de: 'macOS (Apple Silicon)' },
      winTitle: { en: 'Windows', zh: 'Windows', de: 'Windows' },
      macFile: '.zip',
      winFile: '.zip',
      macAction: { en: 'Download .zip', zh: '下载 .zip', de: 'ZIP herunterladen' },
      winAction: { en: 'Download .zip', zh: '下载 .zip', de: 'ZIP herunterladen' },
      androidTitle: { en: 'Android', zh: 'Android', de: 'Android' },
      androidFile: '.apk',
      intelLink: { en: 'macOS (Intel)', zh: 'macOS（Intel）', de: 'macOS (Intel)' },
      getDesktop: { en: 'Download the desktop app', zh: '下载桌面版', de: 'Desktop-App herunterladen' },
      unsignedBefore: {
        en: 'These builds are unsigned. First-launch steps are on the ',
        zh: '这些版本未签名。首次打开的步骤见',
        de: 'Diese Versionen sind nicht signiert. Die Schritte für den ersten Start stehen auf der ',
      },
      releaseLink: { en: 'release page', zh: '发布页', de: 'Release-Seite' },
      unsignedAfter: { en: '.', zh: '。', de: '.' },
      pending: { en: 'Installer coming soon', zh: '安装包即将发布', de: 'Installation folgt' },
      pendingHelp: {
        en: 'The download link will appear here once the installer is released.',
        zh: '正式安装包发布后，下载链接会出现在这里。',
        de: 'Der Download-Link erscheint hier, sobald die Datei veröffentlicht ist.',
      },
      mobile: {
        en: 'Android 8.0+ is available now as an .apk. An iOS version is planned for later.',
        zh: 'Android 8.0 及以上版本现已提供 .apk 安装包，iOS 版本计划稍后推出。',
        de: 'Android ab 8.0 gibt es jetzt als .apk. Eine iOS-Version ist für später geplant.',
      },
    },

    faq: {
      kicker: { en: 'First launch', zh: '第一次打开', de: 'Erster Start' },
      title: { en: 'FAQ', zh: '常见问题', de: 'Häufige Fragen' },
      items: [
        {
          q: {
            en: 'macOS says “BlinkBell.app Not Opened”, or Windows SmartScreen appears. How do I open it?',
            zh: 'macOS 显示「BlinkBell.app 未打开」，或 Windows 弹出 SmartScreen。怎么打开？',
            de: 'macOS meldet „BlinkBell.app nicht geöffnet“, oder Windows SmartScreen erscheint. Wie öffne ich es?',
          },
          a: [
            {
              en: 'These early v1.0.2 builds are unsigned. They are not yet notarized by Apple or signed for Windows. You only do this once.',
              zh: '这些早期的 v1.0.2 版本尚未签名，也还没有经过 Apple 公证或 Windows 签名。下面的步骤只需做一次。',
              de: 'Diese frühen v1.0.2-Versionen sind nicht signiert. Sie sind noch nicht von Apple notarisiert und nicht für Windows signiert. Die Schritte unten brauchst du nur einmal.',
            },
            {
              en: 'macOS: click Done. Do not move BlinkBell to the Trash. Then open System Settings → Privacy & Security, scroll to Security, and click Open Anyway next to BlinkBell.app.',
              zh: 'macOS：点 Done，不要丢进废纸篓。然后打开系统设置 → 隐私与安全性，滚到安全性，点 BlinkBell.app 旁边的 Open Anyway。',
              de: 'macOS: auf Done klicken und BlinkBell nicht in den Papierkorb legen. Dann Systemeinstellungen → Datenschutz & Sicherheit öffnen, bis Sicherheit scrollen und neben BlinkBell.app auf Open Anyway klicken.',
            },
            {
              en: 'Windows: click More info, then Run anyway.',
              zh: 'Windows：点 More info，再点 Run anyway。',
              de: 'Windows: auf More info klicken, dann auf Run anyway.',
            },
            {
              en: 'Android: when installing the .apk, allow “Install unknown apps” for your browser or file manager, then grant “Display over other apps” on first launch.',
              zh: 'Android：安装 .apk 时，请允许浏览器或文件管理器“安装未知应用”；首次打开时，请授予“显示在其他应用上层”权限。',
              de: 'Android: Erlaube beim Installieren der .apk „Unbekannte Apps installieren“ für deinen Browser oder Dateimanager und gib beim ersten Start „Über anderen Apps einblenden“ frei.',
            },
          ],
        },
        {
          q: {
            en: 'Does BlinkBell use my camera, read my screen, or send what I do online?',
            zh: 'BlinkBell 会用摄像头、读取屏幕，或把我在做的事传上网吗？',
            de: 'Nutzt BlinkBell meine Kamera, liest es den Bildschirm oder schickt es ins Netz, was ich tue?',
          },
          a: [
            {
              en: 'No. There is no camera and no reading of your screen. What you do stays on this computer. BlinkBell does not send activity or telemetry.',
              zh: '不会。不用摄像头，也不读取屏幕。你在做什么，留在这台电脑上。BlinkBell 不上传活动记录，也不做遥测。',
              de: 'Nein. Keine Kamera und kein Lesen des Bildschirms. Was du tust, bleibt auf diesem Computer. BlinkBell schickt keine Aktivitätsdaten und keine Telemetrie.',
            },
          ],
        },
        {
          q: {
            en: 'Will it interrupt meetings, typing, or full-screen video with pop-ups?',
            zh: '开会、打字或全屏看视频时，会弹窗打断吗？',
            de: 'Unterbricht es Besprechungen, Tippen oder ein Video im Vollbild mit Fenstern?',
          },
          a: [
            {
              en: 'No. The beat stays in the corner, and clicks pass through it. Full-screen video pauses the reminder. There are no pop-up windows, and nothing takes the keyboard. If sound is on, a full blink can play a soft chime.',
              zh: '不会。节拍留在角落，点击会穿过它。全屏播放视频时，提醒会暂停。没有弹窗，也不会抢走键盘。如果打开了声音，一次完整眨眼可以带一声很轻的提示音。',
              de: 'Nein. Der Takt bleibt in der Ecke, und Klicks gehen hindurch. Ein Video im Vollbild pausiert die Erinnerung. Es gibt keine Pop-up-Fenster, und nichts nimmt die Tastatur. Wenn Ton an ist, kann ein voller Lidschlag einen leisen Klang spielen.',
            },
          ],
        },
        {
          q: {
            en: 'What is the difference between Free and one-time Pro?',
            zh: '免费版和一次买断的 Pro 有什么不同？',
            de: 'Was unterscheidet die kostenlose Version von Pro zum Einmalkauf?',
          },
          a: [
            {
              en: 'The core blink reminder is free. Pro is a one-time purchase, not a subscription. It adds extra customization: strength, timing, hours, and the fuller Animal Effects.',
              zh: '核心的眨眼提醒是免费的。Pro 是一次买断，不是订阅。它增加更多可调项：强度、节奏、时段，以及更完整的动物特效。',
              de: 'Die zentrale Blinzel-Erinnerung ist kostenlos. Pro ist ein einmaliger Kauf, kein Abo. Es ergänzt weitere Einstellungen: Stärke, Takt, Stunden und die erweiterten Tiereffekte.',
            },
          ],
        },
        {
          q: {
            en: 'Which systems are supported?',
            zh: '支持哪些系统？',
            de: 'Welche Systeme werden unterstützt?',
          },
          a: [
            {
              en: 'Available now: macOS on Apple Silicon, macOS on Intel, Windows 10 or 11, and Android 8.0 or later. iOS is planned for later.',
              zh: '现已支持 Apple 芯片的 macOS、Intel 芯片的 macOS、Windows 10 或 11，以及 Android 8.0 及以上版本。iOS 版本计划稍后推出。',
              de: 'Jetzt verfügbar: macOS mit Apple Silicon, macOS mit Intel, Windows 10 oder 11 und Android ab 8.0. iOS ist für später geplant.',
            },
          ],
        },
      ],
    },

    disclaimer,
    noticeTitle: { en: 'Notice', zh: '说明', de: 'Hinweis' },

    footer: {
      privacy: { en: 'Privacy Notice', zh: '隐私说明', de: 'Datenschutz' },
      terms: { en: 'Terms', zh: '使用条款', de: 'Nutzungsbedingungen' },
      imprint: { en: 'Impressum', zh: '法律信息', de: 'Impressum' },
      rights: { en: '© 2026 BlinkBell', zh: '© 2026 BlinkBell', de: '© 2026 BlinkBell' },
    },

    pages: {
      home: {
        title: { en: 'BlinkBell · Blinking Habit Companion', zh: 'BlinkBell 眨眼铃 · 眨眼习惯助手', de: 'BlinkBell · Blinzelgewohnheit' },
        description: {
          en: 'BlinkBell is a calm desktop companion for macOS and Windows: a quiet beat in the corner of your screen, about 17 times a minute, a screen-blur reminder, and Animal Effects that stay off until you turn them on.',
          zh: 'BlinkBell 眨眼铃，macOS 与 Windows 上的眨眼习惯助手：屏幕一角约每分钟 17 次的余光节拍、屏幕模糊提醒，以及默认关闭的动物特效。',
          de: 'BlinkBell ist ein ruhiger Desktop-Begleiter für macOS und Windows: ein leiser Takt in der Ecke des Bildschirms, etwa 17 Mal in der Minute, eine Unschärfe-Erinnerung und Tiereffekte, die aus bleiben, bis du sie einschaltest.',
        },
        path: '/',
      },
      privacy: {
        title: { en: 'Privacy Notice · BlinkBell', zh: '隐私说明 · BlinkBell', de: 'Datenschutz · BlinkBell' },
        description: {
          en: 'BlinkBell uses no camera, doesn’t collect what you do, and sends none of it over the network. Purchases are handled by Polar.sh.',
          zh: 'BlinkBell 不用摄像头，不采集你在做的事，也不把这些传上网。购买由 Polar.sh 处理。',
          de: 'BlinkBell nutzt keine Kamera, sammelt nicht, was du tust, und schickt nichts davon ins Netz. Käufe laufen über Polar.sh.',
        },
        path: '/privacy/',
      },
      terms: {
        title: { en: 'Terms · BlinkBell', zh: '使用条款 · BlinkBell', de: 'Nutzungsbedingungen · BlinkBell' },
        description: {
          en: 'Basic is free. Pro is a one-time purchase for 1 or 3 devices, with a 7-day free trial and no card needed.',
          zh: '基础版免费。Pro 一次买断，分 1 台和 3 台两种，可免费试用 7 天，无需银行卡。',
          de: 'Basis ist kostenlos. Pro ist ein einmaliger Kauf für 1 oder 3 Geräte, mit 7 Tagen zum Ausprobieren und ohne Karte.',
        },
        path: '/terms/',
      },
      imprint: {
        title: { en: 'Impressum · BlinkBell', zh: '法律信息 · BlinkBell', de: 'Impressum · BlinkBell' },
        description: {
          en: 'Provider information for BlinkBell under § 5 of the Austrian E-Commerce Act (ECG).',
          zh: '根据奥地利电子商务法（ECG）第 5 条列出的 BlinkBell 提供者信息。',
          de: 'Anbieterangaben zu BlinkBell nach § 5 des österreichischen E-Commerce-Gesetzes (ECG).',
        },
        path: '/imprint/',
      },
    },

    legal: {
      imprintLater: {
        en: 'Full statutory operator details under § 5 ECG will be published prior to commercial release.',
        zh: '正式商业发布前将按奥地利电子商务法（ECG §5）补全完整运营主体信息。',
        de: 'Die vollständigen Angaben zur verantwortlichen Stelle nach § 5 ECG werden vor der kommerziellen Veröffentlichung ergänzt.',
      },
      privacyIntro: {
        en: 'This notice explains how BlinkBell handles information. The provider is the person or business named in the Impressum.',
        zh: '本说明介绍 BlinkBell 如何处理信息。提供者即“法律信息”页所列的个人或商号。',
        de: 'Dieser Hinweis erklärt, wie BlinkBell mit Informationen umgeht. Anbieter ist die Person oder das Unternehmen im Impressum.',
      },
      privacy: [
        {
          heading: { en: 'The desktop app', zh: '桌面应用', de: 'Die Desktop-App' },
          paragraphs: [
            {
              en: 'BlinkBell runs on your computer. It does not use a camera or read what is on your screen. It does not collect what you do or send that over the network. Your settings stay on that computer.',
              zh: 'BlinkBell 在你的电脑上运行。它不使用摄像头，不读取屏幕内容，不采集你在做的事，也不把这些传上网。设置保存在这台电脑上。',
              de: 'BlinkBell läuft auf deinem Computer. Es nutzt keine Kamera und liest nicht, was auf dem Bildschirm steht. Es sammelt nicht, was du tust, und schickt das auch nicht ins Netz. Deine Einstellungen bleiben auf diesem Computer.',
            },
          ],
        },
        {
          heading: { en: 'The 7-day trial', zh: '7 天试用', de: 'Die 7 Tage zum Ausprobieren' },
          paragraphs: [trialBody],
        },
        {
          heading: { en: 'This website', zh: '本网站', de: 'Diese Website' },
          paragraphs: [
            {
              en: 'This site presents the product and offers downloads. Your language choice is saved in your browser’s localStorage. The site uses no analytics and sets no tracking cookies.',
              zh: '本网站用于介绍产品和提供下载。你选择的语言保存在浏览器的 localStorage 中。本网站不使用访问统计，也不设置跟踪 Cookie。',
              de: 'Diese Website stellt das Produkt vor und bietet Downloads an. Deine Sprachwahl bleibt im localStorage des Browsers. Die Website nutzt keine Besuchsstatistik und setzt keine Tracking-Cookies.',
            },
          ],
        },
        {
          heading: { en: 'Purchases and license validation', zh: '购买与许可校验', de: 'Kauf und Lizenzprüfung' },
          paragraphs: [
            {
              en: 'If you buy Pro, Polar.sh handles the payment as Merchant of Record ({polarUrl}), under its own terms and privacy notice. BlinkBell does not receive your card number. Your license key is validated with Polar so that Pro can be switched on for the number of devices you bought, 1 or 3.',
              zh: '如果你购买 Pro，付款由记录商户（Merchant of Record，即法律上的销售方）Polar.sh 处理（{polarUrl}），适用 Polar 自己的条款与隐私说明。BlinkBell 不会收到你的银行卡号。许可密钥会交由 Polar 校验，以便按你购买的设备数量（1 台或 3 台）启用 Pro。',
              de: 'Wenn du Pro kaufst, übernimmt Polar.sh die Zahlung als rechtlicher Verkäufer (Merchant of Record, {polarUrl}), nach seinen eigenen Bedingungen und seinem Datenschutzhinweis. BlinkBell erhält deine Kartennummer nicht. Dein Lizenzschlüssel wird bei Polar geprüft, damit Pro für die gekaufte Zahl der Geräte eingeschaltet werden kann, 1 oder 3.',
            },
          ],
        },
        {
          heading: { en: 'How long records are kept', zh: '记录保存多久', de: 'Wie lange Angaben bleiben' },
          paragraphs: [
            {
              en: 'BlinkBell keeps no separate customer database for the app. Polar retains purchase records under its own rules.',
              zh: 'BlinkBell 不为本应用另建客户数据库。购买记录由 Polar 按其规则保存。',
              de: 'BlinkBell führt für die App keine eigene Kundendatenbank. Polar bewahrt Kaufunterlagen nach seinen eigenen Regeln auf.',
            },
          ],
        },
        {
          heading: { en: 'Your rights', zh: '你的权利', de: 'Deine Rechte' },
          paragraphs: [
            {
              en: 'You may ask to access, correct, erase, restrict or receive a copy of personal data that we or Polar hold about you, and you may object to its processing. You may also lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40-42, 1030 Wien): {dpaUrl}',
              zh: '对于我们或 Polar 持有的与你有关的个人数据，你可以要求查阅、更正、删除、限制处理或获取副本，也可以对处理提出异议。你还可以向奥地利数据保护局投诉（Österreichische Datenschutzbehörde，Barichgasse 40-42, 1030 Wien）：{dpaUrl}',
              de: 'Du kannst Auskunft, Berichtigung, Löschung, Einschränkung oder eine Kopie der personenbezogenen Daten verlangen, die wir oder Polar über dich haben, und der Verarbeitung widersprechen. Du kannst dich auch bei der österreichischen Datenschutzbehörde beschweren (Österreichische Datenschutzbehörde, Barichgasse 40-42, 1030 Wien): {dpaUrl}',
            },
          ],
        },
      ] as Block[],
      terms: [
        {
          heading: { en: 'The agreement', zh: '协议', de: 'Die Vereinbarung' },
          paragraphs: [
            {
              en: 'These terms cover the BlinkBell desktop app and this website. The provider is named in the Impressum. When you use BlinkBell, these terms apply, together with the notice at the bottom of each page.',
              zh: '本条款适用于 BlinkBell 桌面应用和本网站，提供者见“法律信息”页。使用 BlinkBell 时，本条款与每页底部的说明一并适用。',
              de: 'Diese Bedingungen gelten für die BlinkBell-Desktop-App und diese Website. Der Anbieter steht im Impressum. Wenn du BlinkBell nutzt, gelten diese Bedingungen zusammen mit dem Hinweis unten auf jeder Seite.',
            },
          ],
        },
        {
          heading: { en: 'Basic and Pro', zh: '基础版与 Pro', de: 'Basis und Pro' },
          paragraphs: [
            {
              en: 'Basic is free forever and includes the Peripheral Beat, 1 screen-blur preset, pausing for fullscreen and video, and the basic levels of Animal Effects. Pro is a one-time purchase, not a subscription: Single at {singleEur} ({singleUsd}) for 1 device, or Family 3-Pack at {familyEur} ({familyUsd}) for 3 devices.',
              zh: '基础版永久免费，包含余光节拍、1 个屏幕模糊预设、全屏或播放视频时暂停，以及动物特效基础关卡。Pro 为一次买断，不是订阅：单设备版 {singleEur}（{singleUsd}），限 1 台设备；家庭版 {familyEur}（{familyUsd}），限 3 台设备。',
              de: 'Basis bleibt für immer kostenlos und enthält den Takt im Augenwinkel, 1 Unschärfe-Voreinstellung, Pause bei Vollbild und Video sowie die einfachen Stufen der Tiereffekte. Pro ist ein einmaliger Kauf, kein Abo: Einzelgerät zu {singleEur} ({singleUsd}) für 1 Gerät, oder Familie mit 3 Geräten zu {familyEur} ({familyUsd}) für 3 Geräte.',
            },
          ],
        },
        {
          heading: { en: 'The 7-day trial', zh: '7 天试用', de: 'Die 7 Tage zum Ausprobieren' },
          paragraphs: [trialBody],
        },
        {
          heading: { en: 'Payment', zh: '付款', de: 'Zahlung' },
          paragraphs: [
            {
              en: 'Polar.sh, as Merchant of Record, handles checkout, tax and payment records: {polarUrl}. BlinkBell does not store your card details.',
              zh: '结算、税费与付款记录由记录商户 Polar.sh 处理：{polarUrl}。BlinkBell 不保存你的银行卡信息。',
              de: 'Polar.sh übernimmt als rechtlicher Verkäufer (Merchant of Record) Kasse, Steuer und Zahlungsunterlagen: {polarUrl}. BlinkBell speichert deine Kartendaten nicht.',
            },
          ],
        },
        {
          heading: { en: 'Updates', zh: '更新', de: 'Aktualisierungen' },
          paragraphs: [finePrint],
        },
        {
          heading: { en: 'The notice', zh: '说明', de: 'Der Hinweis' },
          paragraphs: [
            {
              en: 'The notice in the footer forms part of these terms.',
              zh: '页脚中的说明是本条款的一部分。',
              de: 'Der Hinweis in der Fußzeile ist Teil dieser Bedingungen.',
            },
            disclaimer,
          ],
        },
        {
          heading: { en: 'Law', zh: '法律', de: 'Recht' },
          paragraphs: [
            {
              en: 'These terms are governed by Austrian law. If you are a consumer, the protections that apply where you live remain in place, as do any rights that cannot legally be excluded.',
              zh: '本条款适用奥地利法律。如果你是消费者，你居住地的消费者保护规定仍然适用；法律不允许排除的权利不受影响。',
              de: 'Es gilt österreichisches Recht. Wenn du Verbraucher bist, bleiben die Schutzregeln an deinem Wohnort bestehen, ebenso Rechte, die sich gesetzlich nicht ausschließen lassen.',
            },
          ],
        },
      ] as Block[],
      imprintTitle: { en: 'Impressum', zh: '法律信息', de: 'Impressum' },
      imprintLead: {
        en: 'Information according to § 5 of the Austrian E-Commerce Act (ECG).',
        zh: '根据奥地利电子商务法（ECG）第 5 条提供的信息。',
        de: 'Angaben nach § 5 des österreichischen E-Commerce-Gesetzes (ECG).',
      },
      contactTitle: { en: 'Contact', zh: '联系', de: 'Kontakt' },
    },
  },
} as const;

export type PageId = 'home' | 'privacy' | 'terms' | 'imprint';

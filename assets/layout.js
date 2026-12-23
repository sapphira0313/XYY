(async () => {
  const sections = [
    ["home", "主页"],
    ["translate", "翻译"],
    ["document", "文档"],
    ["plugin", "插件"],
    ["tool", "工具"],
    ["email", "邮箱"],
    ["foreign-ai", "国外AI"],
    ["domestic-ai", "国内AI"],
    ["design-image", "图片素材"],
    ["design-video", "视频素材"],
    ["social", "社媒"],
  ];
  const removedSections = ["video-ai", "image-ai", "music-ai", "note-ai", "design-ai"];
  const sectionNames = Object.fromEntries(sections);
  const sectionDescriptions = {
    home: "跨境电商与常用运营入口",
    translate: "多语言翻译与文本转换服务",
    document: "文档、笔记与任务协作工具",
    plugin: "电商选品、关键词与卖家社区",
    tool: "开发、设计与日常效率工具",
    email: "常用邮件收发与管理服务",
    "foreign-ai": "海外主流人工智能助手",
    "domestic-ai": "国内 AI 对话与智能助手",
    "design-image": "免费图片与正版视觉素材",
    "design-video": "视频片段与创意制作素材",
    social: "社交网络、内容与即时通讯",
  };
  const siteDescriptions = {
    领星ERP: "跨境电商店铺运营与数据管理平台",
    蛙蛙工具: "在线效率工具与实用计算服务",
    AMZ123工具: "亚马逊卖家工具导航与运营服务",
    Alexa: "Amazon 账户与购物服务入口",
    "Amazon US": "亚马逊美国站购物与卖家入口",
    "Amazon CA": "亚马逊加拿大站购物与卖家入口",
    "Amazon DE": "亚马逊德国站购物与卖家入口",
    "Amazon UK": "亚马逊英国站购物与卖家入口",
    "Google 翻译": "支持多语言互译的在线翻译服务",
    "DeepL 翻译": "提供自然流畅翻译的语言工具",
    有道翻译: "在线文本翻译与词典查询服务",
    百度翻译: "多语种文本、文档在线翻译工具",
    记事本: "轻量在线文本记录与编辑工具",
    飞书文档: "团队文档、知识库与在线协作",
    "微软 ToDo": "个人任务清单与日程管理工具",
    谷歌文档: "在线创建、编辑与协作文档",
    Word: "Microsoft 在线文字处理与文档编辑",
    Notion: "整合笔记、文档和项目的工作空间",
    企业微信文档: "企业团队在线文档与协作空间",
    石墨文档: "多人实时协作的在线文档工具",
    "WPS 云文档": "文档云端存储、编辑与协作",
    NotebookLM: "基于资料的 AI 阅读与研究助手",
    卖家精灵: "亚马逊选品、关键词与竞品分析",
    西柚找词: "电商关键词挖掘与搜索词分析",
    "SIF 关键词": "亚马逊关键词反查与流量分析",
    Amz123: "跨境电商资讯与卖家服务导航",
    知无不言: "跨境电商卖家交流与经验分享社区",
    雨果网: "跨境电商行业资讯与运营内容",
    智汇网: "跨境广告数据分析与运营工具",
    GitHub: "代码托管、版本协作与开源社区",
    "Cloudflare Pages": "静态网站托管与边缘部署平台",
    阿里图标: "图标素材搜索、管理与项目协作",
    iTab: "个性化浏览器新标签页与网址导航",
    "17TRACK": "国际快递与包裹物流轨迹查询",
    "Emoji 大全": "表情符号搜索、复制与释义查询",
    文字加粗: "生成可复制的粗体与特殊文字样式",
    Xmind: "思维导图与结构化笔记工具",
    体积重计算: "快速计算货物体积重量与运费参考",
    知鸟导航: "常用 AI、设计与效率网站导航",
    Gmail: "Google 邮件收发与收件箱管理",
    Outlook: "Microsoft 邮箱与日历管理服务",
    网易邮箱: "网易电子邮箱登录与邮件管理",
    Gemini: "Google 多模态 AI 助手与问答工具",
    ChatGPT: "OpenAI 对话、写作与分析助手",
    Claude: "面向写作、分析与编程的 AI 助手",
    Llama: "Meta AI 助手与生成式 AI 服务",
    Grok: "xAI 对话助手与实时信息问答",
    豆包: "字节跳动 AI 对话与创作助手",
    DeepSeek: "智能问答、推理与代码辅助工具",
    通义千问: "阿里云 AI 对话与内容生成助手",
    Kimi: "长文本阅读、搜索与写作 AI 助手",
    ChatGLM: "智谱 AI 对话与智能问答服务",
    MiniMax: "多模态对话、写作与语音 AI 助手",
    Unsplash: "精选高质量免费摄影图片",
    Pexels: "免费照片与视频素材库",
    Pixabay: "免费图片、插画、音乐与视频资源",
    Freepik: "矢量插画、设计模板与创意素材",
    Burst: "适合电商与品牌使用的免费图库",
    Kaboompics: "生活方式、室内与商业摄影图片",
    Gratisography: "风格鲜明的创意免费摄影素材",
    StockSnap: "可浏览下载的免费高清图库",
    "ISO Republic": "免费商用照片与视频素材",
    觅元素: "PNG 免抠图片与平面设计素材",
    爱制作素材网: "平面设计与创意制作素材",
    壹图网: "正版图片、插画与视觉素材",
    汇图网: "创意设计作品与正版图库资源",
    Shutterstock: "全球商业图片、插画与视频素材",
    "Adobe Stock": "Adobe 创意工具配套正版素材库",
    "Getty Images": "新闻纪实与商业摄影图库",
    Depositphotos: "免版税图片、视频与设计资源",
    iStockphoto: "精选免版税图片、插画与视频",
    全景创意: "正版图片与创意视觉内容平台",
    "123RF": "免版税照片、矢量图与视频素材",
    Dreamstime: "商业图库与创意视觉素材资源",
    拍信: "正版摄影图片与视觉创意素材",
    "Yandex Images": "按关键词搜索网络图片",
    "Pexels Videos": "可免费使用的视频片段素材",
    "Pixabay Videos": "免费影片、动画与视频素材",
    Mixkit: "免费库存视频、音乐与模板素材",
    Coverr: "适用于网页与创作的免费短视频",
    Videvo: "视频片段、动效与音效素材库",
    Mazwai: "精选高品质免费电影风格视频",
    "Ignite Motion": "免费动态背景与视频素材",
    Splitshire: "摄影师精选照片与视频素材",
    "Motion Elements": "视频、动效、音乐与模板素材",
    制片帮素材网: "影视制作、剪辑与创作素材服务",
    新片场: "影视创作社区与视频作品平台",
    "Envato Elements": "订阅制创意模板、视频与音频素材",
    Artgrid: "面向影视创作的高品质视频素材",
    Storyblocks: "视频片段、音频与创意模板库",
    "Motion Array": "视频模板、转场与后期制作资源",
    Filmpac: "影视制作级视频片段素材库",
    Facebook: "社交动态、社群与好友连接平台",
    YouTube: "在线视频观看、发布与创作者平台",
    "X(Twitter)": "实时动态、讨论与信息分享平台",
    Instagram: "图片、短视频与创作者社交平台",
    Pinterest: "发现、收藏与整理灵感图片",
    Reddit: "主题社区讨论与用户内容平台",
    Quora: "问题解答与知识经验分享社区",
    TikTok: "短视频内容创作与发现平台",
    WhatsApp: "跨平台即时消息与语音通话服务",
    LinkedIn: "职业社交、招聘与行业交流平台",
    Telegram: "云端即时通讯与公开频道平台",
    Snapchat: "即时分享照片、视频与动态",
    Discord: "兴趣社群语音、文字与活动平台",
    Tumblr: "多媒体博客与兴趣内容社区",
  };
  const sectionIconColors = {
    home: "#5961f9",
    translate: "#0f9f9a",
    document: "#4285f4",
    plugin: "#dc8b2f",
    tool: "#68707d",
    email: "#df6477",
    "foreign-ai": "#8b5cf6",
    "domestic-ai": "#e0a12f",
    "design-image": "#24966b",
    "design-video": "#e66d52",
    social: "#3274c5",
  };
  const sectionIcons = {
    home: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    translate: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    document: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    plugin: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
    tool: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
    email: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    "foreign-ai": "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    "domestic-ai": "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    "design-image": "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
    "design-video": "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z",
    social: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  };
  const editsStorageKey = "zhiniaoNavigationEdits";
  const readEdits = () => {
    const saved = localStorage.getItem(editsStorageKey);
    if (!saved) {
      return {
        sections: {},
        sites: {},
        customSections: [],
        deletedSections: [],
        customSites: [],
        deletedSites: [],
      };
    }
    try {
      const edits = JSON.parse(saved);
      return {
        sections: edits.sections || {},
        sites: edits.sites || {},
        customSections: edits.customSections || [],
        deletedSections: edits.deletedSections || [],
        customSites: edits.customSites || [],
        deletedSites: edits.deletedSites || [],
      };
    } catch (error) {
      console.error("Failed to parse saved navigation edits:", error);
    return {
      sections: {},
      sites: {},
      customSections: [],
      deletedSections: [],
      customSites: [],
      deletedSites: [],
    };
    }
  };
  let edits = readEdits();
  const writeTokenStorageKey = "zhiniaoNavigationPassword";
  let pendingLocalUpload = false;
  let cloudStatus = { state: "loading", message: "正在连接 Cloudflare Pages…" };
  const setCloudStatus = (state, message) => {
    cloudStatus = { state, message };
    const status = document.querySelector(".navigation-cloud-status");
    if (!status) return;
    if (status.dataset.state !== state) status.dataset.state = state;
    if (status.textContent !== message) status.textContent = message;
    if (status.title !== message) status.title = message;
  };
  const getNavigationPassword = () => {
    let token = sessionStorage.getItem(writeTokenStorageKey);
    if (!token) {
      token = window.prompt("请输入写入密码（仅在当前标签页有效）：")?.trim();
      if (!token) throw new Error("已取消密码验证。");
      sessionStorage.setItem(writeTokenStorageKey, token);
    }
    return token;
  };
  let cloudSaveQueue = Promise.resolve();
  const requestCloudSave = () => {
    const body = JSON.stringify({ edits });
    cloudSaveQueue = cloudSaveQueue.catch(() => {}).then(async () => {
      const token = getNavigationPassword();
      const response = await fetch("/api/navigation", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Navigation-Password": token,
        },
        body,
        signal: AbortSignal.timeout(8000),
      });
      if (response.status === 401) sessionStorage.removeItem(writeTokenStorageKey);
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        const error = new Error(result.error || `Cloudflare Pages returned ${response.status}.`);
        error.status = response.status;
        throw error;
      }
    });
    return cloudSaveQueue;
  };
  try {
    const response = await fetch("/api/navigation", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      const error = new Error(result.error || `Cloudflare Pages returned ${response.status}.`);
      error.status = response.status;
      throw error;
    }
    const remote = await response.json();
    if (remote.edits) {
      edits = remote.edits;
      localStorage.setItem(editsStorageKey, JSON.stringify(edits));
      setCloudStatus("saved", "已从 Cloudflare Pages 读取最新数据");
    } else if (localStorage.getItem(editsStorageKey)) {
      pendingLocalUpload = true;
      setCloudStatus("pending", "本机数据待上传（点击同步）");
    } else {
      setCloudStatus("saved", "已连接 Cloudflare Pages");
    }
  } catch (error) {
    console.error("Could not load navigation data from Cloudflare Pages:", error);
    pendingLocalUpload = Boolean(localStorage.getItem(editsStorageKey));
    setCloudStatus(
      error.status === 401 ? "error" : pendingLocalUpload ? "pending" : "offline",
      error.status === 401
        ? "密码错误，请刷新重试"
        : pendingLocalUpload
          ? "云端未连接（点击重试同步）"
          : "云端未连接，使用本机缓存",
    );
  }

  sections.forEach(([id], index) => {
    if (edits.sections[id]) sections[index][1] = edits.sections[id];
  });
  edits.customSections.forEach(({ id, name }) => {
    if (id && name && !sections.some(([sectionId]) => sectionId === id)) {
      sections.push([id, name]);
      sectionIconColors[id] = "#5961f9";
      sectionIcons[id] = "M3 7h18M5 7V5h14v2m-14 0v12h14V7";
    }
  });

  const searchEngines = [
    ["baidu", "百度"],
    ["google", "Google"],
    ["bing", "必应"],
    ["duckduckgo", "DuckDuckGo"],
  ];
  const searchEngineDomains = {
    百度: "www.baidu.com",
    Google: "www.google.com",
    必应: "www.bing.com",
    DuckDuckGo: "duckduckgo.com",
  };
  const iconifyAliases = {
    "Google 翻译": "googletranslate",
    "微软 ToDo": "microsoft",
    "谷歌文档": "googledocs",
    "企业微信文档": "wechat",
    "网易邮箱": "netease",
    ChatGPT: "openai",
    Claude: "claude",
    Gemini: "googlegemini",
    Llama: "meta",
    "X(Twitter)": "x",
  };

  const fallback = (name) => {
    const text = String(name || "鸟")
      .replace(/\s+/g, "")
      .slice(0, 2);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="12" fill="#eef0ff"/>
      <text x="32" y="38" text-anchor="middle" font-family="Arial, sans-serif"
        font-size="${text.length > 1 ? 22 : 26}" font-weight="700" fill="#5961f9">${text}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  const iconSources = (img) => {
    const site = img.closest(".nav-item");
    const name = img.alt || site?.querySelector(".nav-name")?.textContent || "site";
    const customIcon = normalizeIconUrl(img.dataset.customIcon || "");
    let domain = "";
    let host = "";
    try {
      host = new URL(site?.href || "").hostname.replace(/^www\./, "");
      const labels = host.split(".");
      const multipartSuffixes = ["co.uk", "com.cn", "com.au", "co.jp", "com.br"];
      const suffix = labels.slice(-2).join(".");
      domain = labels.slice(-(multipartSuffixes.includes(suffix) ? 3 : 2), -1)[0] || "";
    } catch {
      domain = "";
    }

    const slug = (iconifyAliases[name] || domain || name)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const officialFavicon = host
      ? `${new URL(site.href).origin}/favicon.ico`
      : "";
    if (customIcon) {
      return [
        customIcon,
        officialFavicon,
        `https://thesvg.org/icons/${slug}/default.svg`,
        `https://www.google.com/s2/favicons?domain=${host}&sz=64`,
      ].filter(Boolean);
    }
    return [
      officialFavicon,
      `https://thesvg.org/icons/${slug}/default.svg`,
      `https://www.google.com/s2/favicons?domain=${host}&sz=64`,
    ].filter(Boolean);
  };

  const refreshIconSources = (img) => {
    const signature = JSON.stringify([
      img.closest(".nav-item")?.href || "",
      img.alt,
      img.dataset.customIcon || "",
    ]);
    if (img.dataset.iconSignature === signature) return;

    const sources = iconSources(img);
    img.dataset.iconSources = JSON.stringify(sources);
    img.dataset.iconSourceIndex = "0";
    img.dataset.iconSignature = signature;
    if (sources.length) img.src = sources[0];
  };

  const descriptionFor = (site) => {
    const name = site.querySelector(".nav-name")?.textContent.trim() || "";
    const sectionId = site.closest("[id^='section-']")?.id.replace("section-", "");
    if (site.dataset.customSiteId) return site.dataset.customDescription || "常用网站快捷入口";
    return siteDescriptions[name] || sectionDescriptions[sectionId] || "常用网站快捷入口";
  };

  const saveEdits = () => {
    localStorage.setItem(editsStorageKey, JSON.stringify(edits));
  };

  const normalizeIconUrl = (value) => {
    if (!value) return "";
    try {
      const url = new URL(value);
      const segments = url.pathname.split("/").filter(Boolean);
      if (
        url.hostname === "github.com" &&
        segments.length >= 5 &&
        segments[2] === "blob"
      ) {
        url.hostname = "raw.githubusercontent.com";
        url.pathname = `/${segments[0]}/${segments[1]}/${segments.slice(3).join("/")}`;
        url.searchParams.delete("raw");
      }
      return url.href;
    } catch {
      return value;
    }
  };

  const sectionKeyForSite = (site) =>
    site.dataset.customSiteId ||
    `${site.dataset.groupId || ""}:${site.dataset.index || site.getAttribute("href") || ""}`;

  const createSiteCard = (siteData) => {
    const site = document.createElement("a");
    site.className = "nav-item";
    site.href = siteData.url;
    site.target = "_blank";
    site.rel = "noopener noreferrer";
    site.dataset.customSiteId = siteData.id;
    site.dataset.customIcon = siteData.icon || "";
    site.dataset.customDescription = siteData.description || "";
    site.innerHTML = `
      <div class="nav-icon-wrapper"><img class="nav-icon" alt=""></div>
      <span class="nav-name"></span>
      <span class="nav-description"></span>`;
    site.querySelector(".nav-name").textContent = siteData.name;
    site.querySelector(".nav-description").textContent = siteData.description;
    const icon = site.querySelector(".nav-icon");
    icon.alt = siteData.name;
    icon.dataset.customIcon = siteData.icon || "";
    return site;
  };

  const makeIconButton = (label, className, handler) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.setAttribute("aria-label", label);
    button.addEventListener("click", handler);
    return button;
  };

  const saveStructure = async (onError) => {
    let localSaved = false;
    try {
      saveEdits();
      localSaved = true;
    } catch (error) {
      console.error("Failed to save navigation locally:", error);
    }

    try {
      await requestCloudSave();
      pendingLocalUpload = false;
      setCloudStatus("saved", "已保存至 Cloudflare Pages");
    } catch (error) {
      console.error("Failed to save navigation to Cloudflare Pages:", error);
      pendingLocalUpload = localSaved;
      const message = error.status === 401
        ? "管理员令牌无效，请重新授权"
        : error.status === 503
          ? "云端写入未配置令牌，仅保存在此设备"
          : "云端保存失败，仅保存在此设备";
      setCloudStatus(localSaved ? "pending" : "error", `${message}${localSaved ? "（点击重试）" : ""}`);
      if (!localSaved) {
        onError?.("本机和 Cloudflare Pages 均未能保存，请稍后重试。");
        return false;
      }
    }
    return true;
  };

  const wrapSiteCards = (root) => {
    root.querySelectorAll(".nav-grid").forEach((grid) => {
      [...grid.querySelectorAll(":scope > .nav-item")].forEach((site) => {
        const shell = document.createElement("div");
        shell.className = "nav-card-shell";
        site.before(shell);
        shell.append(site);
      });

      grid.querySelectorAll(".nav-card-shell").forEach((shell) => {
        const site = shell.querySelector(":scope > .nav-item");
        if (!site || shell.querySelector(".nav-card-delete")) return;
        const button = makeIconButton("删除图标", "nav-card-delete", async () => {
          const name = site.querySelector(".nav-name")?.textContent.trim() || "此图标";
          if (!window.confirm(`删除“${name}”？`)) return;
          const key = sectionKeyForSite(site);
          const alreadyDeleted = edits.deletedSites.includes(key);
          if (!alreadyDeleted) edits.deletedSites.push(key);
          if (!await saveStructure()) {
            if (!alreadyDeleted) edits.deletedSites.pop();
            return;
          }
          repair(document);
        });
        button.textContent = "×";
        button.title = "删除图标";
        shell.append(button);
      });
    });
  };

  const applySiteEdits = (root) => {
    root.querySelectorAll(".nav-item").forEach((site) => {
      const originalUrl = site.dataset.editKey || site.getAttribute("href");
      if (!originalUrl) return;
      site.dataset.editKey = originalUrl;
      const edit = edits.sites[originalUrl];
      if (!edit) return;

      if (edit.url && site.getAttribute("href") !== edit.url) site.href = edit.url;
      const name = site.querySelector(".nav-name");
      if (name && name.textContent !== edit.name) name.textContent = edit.name;
      const description = site.querySelector(".nav-description");
      if (description && typeof edit.description === "string" && description.textContent !== edit.description) {
        description.textContent = edit.description;
      }
      const img = site.querySelector(".nav-icon");
      if (img) {
        if (img.alt !== edit.name) img.alt = edit.name;
        img.dataset.customIcon = edit.icon || "";
        refreshIconSources(img);
      }
    });
  };

  const renderSectionNames = (root) => {
    root.querySelectorAll(".section-link").forEach((button) => {
      const section = sections.find(([id]) => id === button.dataset.sectionLink);
      const label = button.querySelector("span");
      if (section && label && label.textContent !== section[1]) label.textContent = section[1];
    });
    root.querySelectorAll(".group-content > div[id^='section-'] h3").forEach((heading) => {
      const sectionId = heading.parentElement?.id?.replace("section-", "");
      const name = edits.sections[sectionId] || sections.find(([id]) => id === sectionId)?.[1] || sectionNames[sectionId];
      if (name && heading.textContent !== name) heading.textContent = name;
    });
  };

  const editor = document.createElement("dialog");
  editor.className = "navigation-editor";
  editor.innerHTML = `
    <form method="dialog" class="navigation-editor-form">
      <h2 class="navigation-editor-title"></h2>
      <div class="navigation-editor-fields"></div>
      <p class="navigation-editor-error" role="alert"></p>
      <div class="navigation-editor-actions">
        <button type="button" class="navigation-editor-cancel">取消</button>
        <button type="submit" class="navigation-editor-save">保存</button>
      </div>
    </form>`;
  document.body.append(editor);
  let sectionTracking = false;
  let activeSectionFrame = 0;

  const scrollToSection = (section) => {
    section?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  const updateActiveSection = () => {
    const allSections = [...document.querySelectorAll(".group-content > div[id^='section-']")];
    if (!allSections.length) return;
    let active = allSections[0];
    const threshold = window.innerWidth <= 800 ? 244 : 220;
    allSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= threshold) active = section;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      active = allSections[allSections.length - 1];
    }
    const activeId = active.id.replace("section-", "");
    document.querySelectorAll(".section-link").forEach((button) => {
      button.classList.toggle("active", button.dataset.sectionLink === activeId);
    });
  };

  const observeSections = () => {
    if (!sectionTracking) {
      const scheduleUpdate = () => {
        if (activeSectionFrame) return;
        activeSectionFrame = requestAnimationFrame(() => {
          activeSectionFrame = 0;
          updateActiveSection();
        });
      };
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate);
      sectionTracking = true;
    }
    updateActiveSection();
  };

  const openEditor = (kind, target) => {
    const form = editor.querySelector("form");
    const title = editor.querySelector(".navigation-editor-title");
    const fields = editor.querySelector(".navigation-editor-fields");
    const error = editor.querySelector(".navigation-editor-error");
    const availableSections = sections.filter(([id]) =>
      !removedSections.includes(id) && !edits.deletedSections.includes(id)
    );
    const activeSectionId = document.querySelector(".section-link.active")?.dataset.sectionLink;
    const values =
      kind === "section"
        ? { name: target.textContent.trim() }
        : kind === "new-section"
          ? { name: "" }
          : kind === "new-site"
            ? {
                name: "",
                description: "",
                url: "",
                icon: "",
                sectionId: availableSections.some(([id]) => id === activeSectionId)
                  ? activeSectionId
                  : availableSections[0]?.[0] || "",
              }
        : {
            name: target.querySelector(".nav-name")?.textContent.trim() || "",
              description: target.querySelector(".nav-description")?.textContent.trim() || "",
            url: target.href,
            icon: target.querySelector(".nav-icon")?.dataset.customIcon || "",
          };
    const fieldList =
      kind === "section" || kind === "new-section"
        ? [["name", "分组名称", "text"]]
        : kind === "new-site"
          ? [
              ["sectionId", "添加到分组", "select"],
              ["name", "图标名称", "text"],
              ["description", "网站介绍", "textarea"],
              ["url", "网站地址", "url"],
              ["icon", "图标地址（支持图片直链或 GitHub 文件页）", "url"],
            ]
        : [
            ["name", "图标名称", "text"],
            ["description", "网站介绍", "textarea"],
            ["url", "网站地址", "url"],
            ["icon", "图标地址（支持图片直链或 GitHub 文件页）", "url"],
          ];

    title.textContent =
      kind === "section" ? "编辑分组名称" :
      kind === "new-section" ? "新增分组" :
      kind === "new-site" ? "新增图标" : "编辑网站图标";
    fields.replaceChildren(
      ...fieldList.map(([key, labelText, type]) => {
        const label = document.createElement("label");
        label.className = "navigation-editor-field";
        const caption = document.createElement("span");
        caption.textContent = labelText;
        const input = document.createElement(
          type === "textarea" ? "textarea" : type === "select" ? "select" : "input",
        );
        input.name = key;
        if (type !== "textarea" && type !== "select") input.type = type;
        if (type === "select") {
          input.replaceChildren(
            ...availableSections.map(([id, name]) => {
              const option = document.createElement("option");
              option.value = id;
              option.textContent = edits.sections[id] || name;
              return option;
            }),
          );
        }
        input.value = values[key] || "";
        input.required = key !== "icon";
        label.append(caption, input);
        return label;
      }),
    );
    error.textContent = "";
    form.onsubmit = async (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const name = String(data.name || "").trim();
      if (!name) {
        error.textContent = "名称不能为空。";
        return;
      }

      if (kind === "new-section") {
        const id = `custom-${crypto.randomUUID()}`;
        edits.customSections.push({ id, name });
        sections.push([id, name]);
        sectionIconColors[id] = "#5961f9";
        sectionIcons[id] = "M3 7h18M5 7V5h14v2m-14 0v12h14V7";
        edits.sections[id] = name;
        if (!await saveStructure((message) => { error.textContent = message; })) {
          edits.customSections.pop();
          sections.pop();
          delete edits.sections[id];
          return;
        }
      } else if (kind === "section") {
        const sectionId = target.parentElement?.id?.replace("section-", "");
        const section = sections.find(([id]) => id === sectionId);
        if (!section) return;
        section[1] = name;
        edits.sections[sectionId] = name;
      } else {
        const originalUrl = kind === "new-site" ? "" : target.dataset.editKey || target.getAttribute("href");
        const sectionId = kind === "new-site" ? String(data.sectionId || "") : "";
        const validHttpUrl = (value) => {
          try {
            const parsed = new URL(value);
            return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
          } catch {
            return "";
          }
        };
        const url = validHttpUrl(String(data.url || "").trim());
        const iconInput = String(data.icon || "").trim();
        const description = String(data.description || "").trim();
        const validIcon = iconInput ? validHttpUrl(iconInput) : "";
        if (!url || (iconInput && !validIcon)) {
          error.textContent = "网站地址和图标地址必须是有效的 HTTP 或 HTTPS 链接。";
          return;
        }
        if (kind === "new-site" &&
          !availableSections.some(([id]) => id === sectionId)) {
          error.textContent = "请选择一个有效分组，或先创建分组。";
          return;
        }
        const icon = normalizeIconUrl(validIcon);
        if (kind === "new-site") {
          const id = `custom-site-${crypto.randomUUID()}`;
          edits.customSites.push({
            id,
            sectionId,
            name,
            description,
            url,
            icon,
          });
          if (!await saveStructure((message) => { error.textContent = message; })) {
            edits.customSites.pop();
            return;
          }
        } else {
          edits.sites[originalUrl] = { name, description, url, icon };
        }
      }

      if (kind !== "new-section" && kind !== "new-site" &&
        !await saveStructure((message) => { error.textContent = message; })) return;
      repair(document);
      editor.close();
    };
    editor.showModal();
  };

  editor.querySelector(".navigation-editor-cancel").addEventListener("click", () => editor.close());
  document.addEventListener("dblclick", (event) => {
    const heading = event.target.closest(".group-content h3");
    if (!heading) return;
    event.preventDefault();
    openEditor("section", heading);
  });

  document.addEventListener("contextmenu", (event) => {
    const heading = event.target.closest(".group-content h3");
    if (heading) {
      event.preventDefault();
      openEditor("section", heading);
      return;
    }
    if (event.target.closest(".nav-icon, .nav-name")) {
      const site = event.target.closest(".nav-item");
      if (site) {
        event.preventDefault();
        openEditor("site", site);
      }
    }
  });

  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!(img instanceof HTMLImageElement)) return;
      if (img.classList.contains("engine-icon-img")) {
        event.stopImmediatePropagation();
        if (img.src.startsWith("data:image/svg+xml")) return;
        if (!img.src.includes("google.com/s2/favicons")) {
          const label = img.alt ||
            img.closest(".search-engine-icon")?.getAttribute("aria-label")
              ?.replace("切换搜索引擎，当前为 ", "") ||
            "";
          const domain = searchEngineDomains[label];
          if (domain) {
            img.src = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
            return;
          }
        }
        img.src = fallback(img.alt || "搜");
        return;
      }
      if (!img.classList.contains("nav-icon")) return;
      event.stopImmediatePropagation();
      const sources = JSON.parse(img.dataset.iconSources || "[]");
      const nextIndex = Number(img.dataset.iconSourceIndex || 0) + 1;
      if (nextIndex < sources.length) {
        img.dataset.iconSourceIndex = String(nextIndex);
        img.src = sources[nextIndex];
      } else {
        img.src = fallback(img.alt);
      }
    },
    true,
  );

  const repair = (root) => {
    [...removedSections, ...edits.deletedSections].forEach((id) => {
      root.querySelector(`#section-${CSS.escape(id)}`)?.remove();
    });

    const content = root.querySelector(".group-content");
    if (content) {
      edits.customSections.forEach(({ id, name }) => {
        if (edits.deletedSections.includes(id) || content.querySelector(`#section-${CSS.escape(id)}`)) return;
        const section = document.createElement("div");
        section.id = `section-${id}`;
        const heading = document.createElement("h3");
        heading.className = "text-lg font-medium text-white mb-3 text-shadow-md";
        heading.textContent = name;
        const grid = document.createElement("div");
        grid.className = "nav-grid";
        section.append(heading, grid);
        content.append(section);
      });

      edits.deletedSites.forEach((key) => {
        root.querySelectorAll(".nav-item").forEach((site) => {
          if (sectionKeyForSite(site) === key) site.closest(".nav-card-shell")?.remove() || site.remove();
        });
      });

      edits.customSites.forEach((siteData) => {
        if (
          edits.deletedSections.includes(siteData.sectionId) ||
          edits.deletedSites.includes(siteData.id)
        ) return;
        const grid = content.querySelector(`#section-${CSS.escape(siteData.sectionId)} .nav-grid`);
        if (grid && !grid.querySelector(`[data-custom-site-id="${CSS.escape(siteData.id)}"]`)) {
          grid.append(createSiteCard(siteData));
        }
      });
    }

    renderSectionNames(root);

    const navigation = root.querySelector(".side-nav .flex-1");
    if (navigation) {
      const activeSections = sections.filter(([id]) =>
        !removedSections.includes(id) && !edits.deletedSections.includes(id)
      );
      const signature = JSON.stringify(activeSections);
      if (navigation.dataset.sectionLinks !== signature) {
        navigation.dataset.sectionLinks = signature;
      navigation.replaceChildren(
        ...activeSections.map(([id, name]) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "section-link";
          button.dataset.sectionLink = id;
          const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          icon.setAttribute("viewBox", "0 0 24 24");
          icon.setAttribute("fill", "none");
          icon.setAttribute("stroke", "currentColor");
          icon.setAttribute("stroke-width", "1.6");
          icon.setAttribute("stroke-linecap", "round");
          icon.setAttribute("stroke-linejoin", "round");
          icon.setAttribute("aria-hidden", "true");
          icon.style.color = sectionIconColors[id] || "#5961f9";
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", sectionIcons[id]);
          icon.append(path);
          button.append(icon);
          const label = document.createElement("span");
          label.textContent = name;
          button.append(label);
          button.addEventListener("click", () => {
            scrollToSection(root.querySelector(`#section-${CSS.escape(id)}`));
            navigation.querySelectorAll(".section-link").forEach((item) => {
              item.classList.toggle("active", item === button);
            });
          });
          return button;
        }),
      );
      }

      let addGroupButton = root.querySelector(".navigation-add-group");
      if (!addGroupButton) {
        addGroupButton = makeIconButton("+ 新增分组", "navigation-add-group", () => openEditor("new-section"));
        navigation.after(addGroupButton);
      }

      let addSiteButton = root.querySelector(".navigation-add-site");
      if (!addSiteButton) {
        addSiteButton = makeIconButton("+ 添加图标", "navigation-add-site", () => {
          const availableSections = sections.filter(([id]) =>
            !removedSections.includes(id) && !edits.deletedSections.includes(id)
          );
          if (!availableSections.length) {
            window.alert("请先创建一个分组。");
            return;
          }
          openEditor("new-site");
        });
      }
      addGroupButton.before(addSiteButton);
    }

    const topSection = root.querySelector(".top-section");
    if (topSection) {
      let toolbar = topSection.querySelector(".navigation-toolbar");
      if (!toolbar) {
        toolbar = document.createElement("div");
        toolbar.className = "navigation-toolbar";
        topSection.append(toolbar);
      }
      let status = toolbar.querySelector(".navigation-cloud-status");
      if (!status) {
        status = document.createElement("button");
        status.type = "button";
        status.className = "navigation-cloud-status";
        status.addEventListener("click", async () => {
          if (!pendingLocalUpload || status.disabled) return;
          status.disabled = true;
          try {
            await requestCloudSave();
            pendingLocalUpload = false;
            setCloudStatus("saved", "本机数据已同步至 Cloudflare Pages");
          } catch (error) {
            const message = error.status === 401
              ? "管理员令牌无效，请重新授权"
              : error.status === 503
                ? "云端写入未配置令牌"
                : "上传失败，请稍后重试";
            setCloudStatus("pending", `${message}（点击重试）`);
          } finally {
            status.disabled = false;
          }
        });
        toolbar.prepend(status);
      }
      setCloudStatus(cloudStatus.state, cloudStatus.message);
    }

    const searchContainer = root.querySelector(".search-container");
    if (searchContainer && !searchContainer.nextElementSibling?.classList.contains("search-engine-tabs")) {
      const tabs = document.createElement("div");
      tabs.className = "search-engine-tabs";
      tabs.setAttribute("role", "group");
      tabs.setAttribute("aria-label", "选择搜索引擎");
      const currentEngine = searchContainer
        .querySelector(".search-engine-icon")
        ?.getAttribute("aria-label")
        ?.replace("切换搜索引擎，当前为 ", "");

      searchEngines.forEach(([key, name]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-engine-tab";
        button.textContent = name;
        button.setAttribute("aria-pressed", String(currentEngine === name));
        if (currentEngine === name) button.classList.add("active");
        button.addEventListener("click", () => {
          let opened = false;
          const selectOption = () => {
            const option = [...root.querySelectorAll(".engine-option")].find(
              (item) => item.textContent.trim() === name,
            );
            if (option) {
              option.click();
              tabs.querySelectorAll(".search-engine-tab").forEach((tab) => {
                const active = tab === button;
                tab.classList.toggle("active", active);
                tab.setAttribute("aria-pressed", String(active));
              });
              return;
            }
            if (!opened) {
              opened = true;
              window.setTimeout(() => {
                searchContainer.querySelector(".search-engine-icon")?.click();
                window.setTimeout(selectOption, 50);
              }, 0);
            }
          };
          selectOption();
        });
        tabs.append(button);
      });

      searchContainer.after(tabs);
    }

    applySiteEdits(root);
    root.querySelectorAll(".nav-item").forEach((site) => {
      const name = site.querySelector(".nav-name");
      if (!name) return;
      let description = site.querySelector(".nav-description");
      if (!description) {
        description = document.createElement("span");
        description.className = "nav-description";
        name.after(description);
      }
      const originalUrl = site.dataset.editKey || site.getAttribute("href");
      const edit = edits.sites[originalUrl];
      const text =
        typeof edit?.description === "string" ? edit.description : descriptionFor(site);
      if (description.textContent !== text) description.textContent = text;
    });
    root.querySelectorAll("img").forEach((img) => {
      if (img.classList.contains("nav-icon")) refreshIconSources(img);
    });
    root.querySelectorAll(".group-content > div[id^='section-']").forEach((section) => {
      const sectionId = section.id.replace("section-", "");
      let actions = section.querySelector(":scope > .section-actions");
      if (!actions) {
        actions = document.createElement("div");
        actions.className = "section-actions";
        section.querySelector("h3")?.after(actions);
      }
      if (actions && !actions.dataset.sectionId) {
        actions.dataset.sectionId = sectionId;
        const deleteButton = makeIconButton("删除分组", "section-delete", async () => {
            const name = section.querySelector("h3")?.textContent.trim() || "此分组";
            if (!window.confirm(`删除“${name}”及其中的所有图标？`)) return;
            edits.deletedSections.push(sectionId);
            if (!await saveStructure()) {
              edits.deletedSections.pop();
              return;
            }
            repair(document);
          });
        deleteButton.textContent = "×";
        deleteButton.title = "删除分组";
        actions.append(deleteButton);
      }
    });
    wrapSiteCards(root);
    observeSections(root);
  };

  repair(document);
  const content = document.querySelector("#root .group-content");
  if (content) {
    new MutationObserver(() => repair(document)).observe(content, {
      childList: true,
      subtree: true,
    });
  }
})();

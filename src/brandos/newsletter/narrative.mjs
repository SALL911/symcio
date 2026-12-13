const CATEGORIES = ["ESG", "SDG", "AI 治理", "品牌資本"];

function plain(value = "") {
  return String(value).replace(/\*\*/g, "").replace(/\r?\n/g, " ").trim();
}

function classify(issue) {
  const text = [issue.headline, issue.intro, ...(issue.sections || []).flatMap((s) => [s.label, s.title, s.body])]
    .map(plain)
    .join(" ");
  const categories = [];
  if (/碳|DPP|ESG|CBAM|永續|減碳|Scope|TNFD|揭露/.test(text)) categories.push("ESG");
  if (/SDG|聯合國|2030/.test(text)) categories.push("SDG");
  if (/AI|演算法|生成式|模型|ChatGPT|Gemini|Perplexity|Claude/.test(text)) categories.push("AI 治理");
  categories.push("品牌資本");
  return [...new Set(categories)].filter((category) => CATEGORIES.includes(category));
}

function slugFor(issue) {
  return `${issue.date}-brandos-civilization-observation`;
}

function universePhase(issue) {
  const text = [issue.headline, issue.intro, ...(issue.sections || []).flatMap((s) => [s.label, s.title, s.body])]
    .map(plain)
    .join(" ");
  if (/碳|DPP|CBAM|EPR|合規|法規|ISSB|ESG/.test(text)) {
    return { phase: "治 · 制度與證據", question: "外部規則如何改寫品牌的制度、責任與證據欄位？" };
  }
  if (/估值|併購|融資|投資|現金流|品牌資產/.test(text)) {
    return { phase: "理 · 資本與終局", question: "這項變動如何改變品牌資產、風險與資本決策？" };
  }
  if (/社會|在地|青年|弱勢|聯邦|OPC|社群|個人品牌/.test(text)) {
    return { phase: "聯邦 · 個體與共好", question: "個人、企業與夥伴如何在新規則下形成可持續協作？" };
  }
  if (/商標|名稱|符號|定位|標語|視覺|內容|AI 可見度/.test(text)) {
    return { phase: "牌 · 符號與識別", question: "市場在 AI 與公開資料中，如何理解這個品牌？" };
  }
  return {
    phase: "品 · 發心與底線",
    question: "這項外部變動是否仍與品牌的核心使命、人品與底線一致？",
  };
}

function audienceLens(issue) {
  const text = [issue.headline, issue.intro, ...(issue.sections || []).flatMap((s) => [s.label, s.title, s.body])]
    .map(plain)
    .join(" ");
  if (/DPP|碳|CBAM|碳排|ESG/.test(text)) {
    return "企業主先看供應鏈與合規責任；OPC 先看可交付證據、專業定位與低成本治理工具。";
  }
  if (/AI|ChatGPT|Gemini|Perplexity|Claude/.test(text)) {
    return "企業主先看品牌描述與制度一致性；OPC 先看個人專業、公開資料與直接粉絲連結。";
  }
  return "企業主先看傳承、制度與資本終局；OPC 先看定位、產品、財務與可複製的服務系統。";
}

function bciTake(issue) {
  const sections = issue.sections || [];
  const evidence = sections.map((section) => plain(section.title)).filter(Boolean);
  const summary = evidence.length ? evidence.slice(0, 3).join("；") : plain(issue.headline);

  return [
    `觀測不是預言，而是把外部變動放進決策視窗。這期的關鍵訊號是：${summary}。品牌治理不能只追當週新聞，必須追蹤信號、證據與行動之間是否形成閉環。`,
    `BCI 讀法分成三層：FBV 檢查財務與市場是否因此改變；NCV／SCV 檢查永續、碳排與合規成本是否被重新定價；AIV 檢查品牌在 AI 引擎與媒體環境中的描述是否準確。三者不同步時，不應強行合併成單一結論。`,
    `治理決策應有期限：先確認事實與來源，再設定責任人、資料欄位、覆核機制與下一次觀測日。只有讓證據能回到品牌資產、碳指數與投資人判讀，時事才不會只停留在新聞摘要。`,
  ];
}

export function buildWebArticle(issue) {
  const universe = universePhase(issue);
  const sections = (issue.sections || []).map((section) => ({
    heading: plain(section.title),
    body: [
      plain(section.body),
      section.label
        ? `觀測分類：${plain(section.label)}。這一區要回答的是「訊號如何改變品牌治理的決策前提」，而不是只重述新聞。`
        : "",
    ].filter(Boolean),
  }));

  sections.unshift({
    heading: "宇宙尺度的觀測：先看規則，而非只看當週消息",
    body: [
      plain(issue.intro),
      `${universe.phase}：品牌治理面對外部變動時，常見錯誤是把單一政策、技術或市場新聞當成終局。更有效的方式，是把它視為一個觀測點：記錄來源、期限、受影響者、可驗證資料，以及品牌需要移動的決策邏輯。`,
      `核心問題：${universe.question}`,
    ],
  });

  sections.push({
    heading: "制度約束：證據、責任與時間",
    body: [
      "每一項外部規範都會放大四種成本：資料成本、證據成本、決策成本與信任成本。企業若沒有固定欄位、覆核流程與時間戳記，結論會隨每次文件更新而漂移。",
      "BrandOS 的作用，是把時事從「行銷素材」轉成可治理的基礎：BCI 量品牌資本，BCS 量品牌碳指數，AI Simulator 模擬影響，Evidence 保存來源與證據。",
      audienceLens(issue),
    ],
  });

  return {
    slug: slugFor(issue),
    publishedAt: issue.date,
    title: plain(issue.headline).replace(/\n/g, " "),
    summary: plain(issue.intro),
    categories: classify(issue),
    narrativeMode: "civilization-observation",
    storyQuestion: "外部規則變了，品牌需要在哪個觀測窗內改變決策？",
    decisionWindow: "短期：確認來源與責任人；中期：補齊證據欄位；長期：把結果寫入品牌資本與碳指標。",
    universePhase: universe.phase,
    universeQuestion: universe.question,
    audienceLens: audienceLens(issue),
    sections,
    brandCapitalTake: bciTake(issue),
  };
}

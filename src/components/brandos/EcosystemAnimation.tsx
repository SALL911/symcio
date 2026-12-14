"use client";

import { useEffect, useState } from "react";
import styles from "./EcosystemAnimation.module.css";

const STAGES = [
  {
    title: "讓自然邊界成為共治的起點",
    description:
      "中央山脈連起八大流域；每個流域匯集排放需求、地方組織與碳匯行動，形成最小共識網絡。",
  },
  {
    title: "三個節點，組成最小共識體",
    description:
      "排放端提出需求，組織端建立協作，碳匯端帶來在地行動；三方以共同資料標準降低合作成本。",
  },
  {
    title: "BrandOS 五層，逐步建立可信證據",
    description:
      "由數據底座、治理工作流、量測方法、應用服務到生態標準，將行動轉為可追溯、可檢視的治理成果。",
  },
  {
    title: "OPC 連結協作，ZJI 看見促成者",
    description:
      "協作與價值流動建立在證據之上；ZJI 以待共同驗證的框架，呈現誰促成連結、行動與治理成果。",
  },
  {
    title: "成果回到流域，讓下一輪更有力",
    description:
      "知識、資源與經驗回流地方節點，讓參與者能持續調整做法，沿著流域生長成共生網絡。",
  },
];

const WATERSHEDS = [
  { y: 106, name: "淡水河系" },
  { y: 144, name: "頭前溪" },
  { y: 176, name: "大安溪" },
  { y: 205, name: "大甲溪" },
  { y: 275, name: "濁水溪・曾文溪" },
  { y: 347, name: "高屏溪" },
  { y: 408, name: "蘭陽溪" },
  { y: 469, name: "花東流域" },
];

const LAYERS = [
  { level: "L5", name: "生態與標準" },
  { level: "L4", name: "應用服務" },
  { level: "L3", name: "量測方法論" },
  { level: "L2", name: "自動化系統" },
  { level: "L1", name: "數據底座" },
];

export function EcosystemAnimation() {
  const [activeStage, setActiveStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const stage = STAGES[activeStage];

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsPaused(true);
      }
    };

    if (motionPreference.matches) {
      setIsPaused(true);
    }

    motionPreference.addEventListener("change", handleMotionPreference);
    return () => motionPreference.removeEventListener("change", handleMotionPreference);
  }, []);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStage((currentStage) => (currentStage + 1) % STAGES.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [activeStage, isPaused]);

  const toggleMotion = () => setIsPaused((paused) => !paused);
  const selectStage = (stageIndex: number) => setActiveStage(stageIndex);

  return (
    <section className={styles.ecosystem} aria-labelledby="ecosystem-title">
      <div className={styles.shell}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowMark} aria-hidden="true" />
            SYMCIO × BRANDOS
          </p>
          <div className={styles.introCopy}>
            <p className={styles.kicker}>從自然流域，到可共治的品牌價值</p>
            <h2 id="ecosystem-title">
              讓地方的行動，
              <br />
              長成一個會回饋的生態系
            </h2>
            <p className={styles.lede}>
              以山脈為主幹、流域為枝節，串起需求、協作與碳匯；BrandOS
              將每一次行動化為可追溯的證據，再由 ZJI 回饋促成改變的人。
            </p>
          </div>
          <div className={styles.introMeta}>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>一張圖，看懂整體運作</span>
            <span className={styles.metaSeparator} aria-hidden="true" />
            <span>概念動畫・非即時數據</span>
          </div>
        </header>

        <div className={styles.diagramCard} data-paused={isPaused}>
          <div className={styles.diagramHeading}>
            <div>
              <p className={`${styles.eyebrow} ${styles.eyebrowLight}`}>THE LIVING SYSTEM</p>
              <h3>一條河流，如何連起一個治理宇宙？</h3>
            </div>
            <button
              className={styles.motionToggle}
              type="button"
              aria-pressed={isPaused}
              aria-label={isPaused ? "播放動畫" : "暫停動畫"}
              onClick={toggleMotion}
            >
              <span className={styles.motionIcon} aria-hidden="true">
                {isPaused ? "▶" : "Ⅱ"}
              </span>
              <span className={styles.motionLabel}>{isPaused ? "播放動畫" : "暫停動畫"}</span>
            </button>
          </div>

          <div
            className={styles.diagramScroll}
            role="region"
            aria-label="Symcio 生態系統運作圖，可左右滑動檢視"
            tabIndex={0}
          >
            <svg
              className={styles.systemDiagram}
              data-stage={activeStage}
              viewBox="0 0 1200 590"
              role="img"
              aria-labelledby="diagram-title diagram-description"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title id="diagram-title">Symcio 與 BrandOS 生態系統運作流程</title>
              <desc id="diagram-description">
                台灣八大流域中的排放端、組織端與碳匯端，透過 BrandOS 五層基礎設施建立證據與治理，再連結
                OPC 協作、ZJI 造局者指數與成果揭露，最後回饋地方節點。
              </desc>
              <defs>
                <linearGradient id="ecosystem-river-gradient" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#88b9a2" />
                  <stop offset="52%" stopColor="#e0c58c" />
                  <stop offset="100%" stopColor="#b6d5bd" />
                </linearGradient>
                <filter id="ecosystem-soft-glow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <marker
                  id="ecosystem-arrowhead"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M1 1 7 4 1 7" fill="none" stroke="#b9a06e" strokeWidth="1.5" />
                </marker>
              </defs>

              <g className={styles.diagramGuides} aria-hidden="true">
                <path d="M28 52H1172M28 530H1172" />
                <path d="M340 72V504M852 72V504" />
                <text x="54" y="82">01 / 地方流域</text>
                <text x="405" y="82">02 / BRANDOS 五層基礎</text>
                <text x="900" y="82">03 / 共治與回饋</text>
              </g>

              <g className={styles.watershedRoot}>
                <circle className={styles.rootHalo} cx="153" cy="275" r="85" />
                <circle className={styles.rootRing} cx="153" cy="275" r="67" />
                <path className={styles.mountainMark} d="m116 275 21-27 17 18 17-28 23 37" />
                <text className={styles.rootTitle} x="153" y="303" textAnchor="middle">台灣山脈</text>
                <text className={styles.rootCaption} x="153" y="323" textAnchor="middle">自然主幹・共生起點</text>
              </g>

              <g className={styles.watershedBranches} aria-hidden="true">
                <path d="M214 254C255 210 267 154 310 144" />
                <path d="M220 263C263 236 272 213 310 205" />
                <path d="M220 275H310" />
                <path d="M220 286C263 315 272 337 310 347" />
                <path d="M214 297C255 346 267 396 310 408" />
                <path d="M200 220C246 170 271 112 310 106" />
                <path d="M205 330C247 370 272 455 310 469" />
                <path d="M209 239C256 201 275 178 310 176" />
                {WATERSHEDS.map(({ y }) => (
                  <circle key={y} cx="310" cy={y} r="4" />
                ))}
              </g>

              <g className={styles.watershedLabels}>
                {WATERSHEDS.map(({ y, name }) => (
                  <text key={name} x="326" y={y + 5}>{name}</text>
                ))}
                <text className={styles.branchCount} x="55" y="444">8 個流域枝節・在地共治網絡</text>
                <text className={styles.branchCount} x="55" y="465">離島與海外節點：金門・澎湖・蘭嶼・矽谷</text>
              </g>

              <g className={styles.threeNodes}>
                <path className={styles.nodeLink} d="M490 183 535 276 490 369Z" />
                <circle className={`${styles.node} ${styles.nodeDemand}`} cx="490" cy="183" r="35" />
                <circle className={`${styles.node} ${styles.nodePlatform}`} cx="535" cy="276" r="35" />
                <circle className={`${styles.node} ${styles.nodeSupply}`} cx="490" cy="369" r="35" />
                <text x="490" y="179" textAnchor="middle">需求</text>
                <text className={styles.nodeSub} x="490" y="196" textAnchor="middle">排放端</text>
                <text x="535" y="272" textAnchor="middle">協作</text>
                <text className={styles.nodeSub} x="535" y="289" textAnchor="middle">組織端</text>
                <text x="490" y="365" textAnchor="middle">碳匯</text>
                <text className={styles.nodeSub} x="490" y="382" textAnchor="middle">供給端</text>
                <text className={styles.triadLabel} x="535" y="438" textAnchor="middle">三節點最小共識體</text>
                <text className={styles.triadNote} x="535" y="456" textAnchor="middle">Demand × Platform × Supply</text>
              </g>

              <path className={`${styles.flowPath} ${styles.flowIn}`} d="M425 275H500" />
              <path id="ecosystem-river-flow" className={styles.flowPath} d="M574 275H648" />
              <path
                id="ecosystem-flow-to-governance"
                className={`${styles.flowPath} ${styles.flowPathSecondary}`}
                d="M835 275H905"
              />
              <path
                id="ecosystem-feedback-motion"
                className={styles.feedbackPath}
                d="M1080 414C1080 494 882 500 725 500H188C130 500 117 466 128 412"
                markerEnd="url(#ecosystem-arrowhead)"
              />

              <g className={styles.brandosStack}>
                <rect className={styles.stackOutline} x="648" y="112" width="188" height="326" rx="18" />
                {LAYERS.map(({ level, name }, index) => {
                  const y = 139 + index * 55;
                  return (
                    <g key={level} className={styles.stackLayer}>
                      <rect className={`${styles.layerRect} ${styles[`layer${level.slice(1)}`]}`} x="669" y={y} width="146" height="43" rx="8" />
                      <text className={styles.layerNumber} x="686" y={y + 27}>{level}</text>
                      <text className={styles.layerName} x="722" y={y + 27}>{name}</text>
                    </g>
                  );
                })}
                <text className={styles.stackCaption} x="742" y="423" textAnchor="middle">把行動變成可追溯證據</text>
              </g>

              <g className={styles.governanceNodes}>
                <circle className={`${styles.orbit} ${styles.orbitOne}`} cx="1018" cy="260" r="89" />
                <circle className={`${styles.orbit} ${styles.orbitTwo}`} cx="1018" cy="260" r="60" />
                <path className={styles.orbitSpoke} d="M1018 171V349M929 260H1107" />
                <circle className={styles.governanceCenter} cx="1018" cy="260" r="29" />
                <text className={styles.governanceCenterLabel} x="1018" y="264" textAnchor="middle">共治</text>
                <rect className={styles.orbitCard} x="925" y="127" width="112" height="37" rx="18" />
                <text className={styles.orbitLabel} x="981" y="151" textAnchor="middle">OPC 協作</text>
                <rect className={`${styles.orbitCard} ${styles.orbitCardGold}`} x="1051" y="242" width="114" height="37" rx="18" />
                <text className={styles.orbitLabel} x="1108" y="266" textAnchor="middle">ZJI 造局者</text>
                <rect className={styles.orbitCard} x="925" y="356" width="112" height="37" rx="18" />
                <text className={styles.orbitLabel} x="981" y="380" textAnchor="middle">品牌揭露</text>
                <text className={styles.governanceCaption} x="1018" y="431" textAnchor="middle">協作 × 證據 × 成果回饋</text>
              </g>

              <g className={styles.movingParticles} aria-hidden="true">
                <circle r="5" fill="#e1c98f" filter="url(#ecosystem-soft-glow)">
                  <animateMotion dur="3.8s" repeatCount="indefinite">
                    <mpath href="#ecosystem-river-flow" />
                  </animateMotion>
                </circle>
                <circle r="4" fill="#a9d0b6" filter="url(#ecosystem-soft-glow)">
                  <animateMotion dur="4.3s" repeatCount="indefinite" begin="-1.4s">
                    <mpath href="#ecosystem-river-flow" />
                  </animateMotion>
                </circle>
                <circle r="5" fill="#e1c98f" filter="url(#ecosystem-soft-glow)">
                  <animateMotion dur="3.2s" repeatCount="indefinite" begin="-1s">
                    <mpath href="#ecosystem-flow-to-governance" />
                  </animateMotion>
                </circle>
                <circle r="3" fill="#a9d0b6">
                  <animateMotion dur="16s" repeatCount="indefinite" begin="-7s">
                    <mpath href="#ecosystem-feedback-motion" />
                  </animateMotion>
                </circle>
              </g>

              <g className={styles.feedbackLabel}>
                <rect x="423" y="480" width="325" height="36" rx="18" />
                <text x="585" y="503" textAnchor="middle">ZJI 回饋促成者・讓下一次共治更有力</text>
              </g>
            </svg>
          </div>

          <div className={styles.flowLegend} aria-label="流程說明">
            <span><i className={styles.legendWater} aria-hidden="true" />自然流域與地方行動</span>
            <span><i className={styles.legendGold} aria-hidden="true" />可追溯的數據與證據</span>
            <span><i className={styles.legendSage} aria-hidden="true" />共治成果與回饋</span>
          </div>

          <div className={styles.flowCaption}>
            <span className={styles.captionIndex} aria-hidden="true">
              {String(activeStage + 1).padStart(2, "0")}
            </span>
            <div className={styles.captionCopy} aria-live="polite">
              <h4>{stage.title}</h4>
              <p>{stage.description}</p>
            </div>
            <div className={styles.stepControls} role="group" aria-label="選擇生態系統流程階段">
              {STAGES.map((item, index) => (
                <button
                  key={item.title}
                  className={styles.stepButton}
                  type="button"
                  aria-label={`第 ${index + 1} 階段：${item.title}`}
                  aria-current={activeStage === index ? "step" : undefined}
                  onClick={() => selectStage(index)}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className={styles.sourceNote}>
          概念框架依 Symcio／BrandOS 生態系統與「自然法則流域碳治理」計畫資料整理；流域知識參考
          Taiwan.md（CC BY-SA 4.0）。ZJI 指標定義、方法與數據仍待治理程序及利害關係人共同驗證；
          本動畫為概念示意，不代表已驗證績效、即時碳額度或實際交易。
        </p>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import {
  ArrowDownToLine,
  BarChart3,
  BrainCircuit,
  CandlestickChart,
  ChartNoAxesCombined,
  ClipboardList,
  Database,
  ExternalLink,
  FileText,
  LineChart,
  Network,
  Presentation,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const videoUrl = '/bg.mp4';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Topic', href: '#topic' },
  { label: 'Background', href: '#background' },
  { label: 'Research', href: '#research' },
  { label: 'Findings', href: '#findings' },
];

const backgroundPoints = [
  {
    icon: CandlestickChart,
    title: 'Traditional finance models',
    body: 'GARCH, HAR, ARIMA, and Black-Scholes remain valuable because they are transparent, widely used, and efficient for stable market conditions.',
  },
  {
    icon: BrainCircuit,
    title: 'Machine learning models',
    body: 'Neural networks, random forests, boosting methods, and LSTM models can detect nonlinear relationships across prices, volume, volatility indices, and sentiment.',
  },
  {
    icon: Network,
    title: 'Hybrid forecasting systems',
    body: 'The strongest pattern in the reviewed research is that traditional financial structure plus flexible machine learning often produces the most accurate forecasts.',
  },
];

const studyRows = [
  ['Araya et al. (2024)', 'Stocks', 'Hybrid', 'ARIMA-GARCH-CNN-BiLSTM reduced MAE and RMSE by about 60%.'],
  ['Chun et al. (2025)', 'U.S. equities', 'ML', 'High-dimensional ML improved volatility-timing portfolio performance.'],
  ['Olsen et al. (2025)', 'Currency options', 'Mixed', 'LSTM led short-term; AR-GARCH performed better over longer horizons.'],
  ['Misra et al. (2025)', 'S&P 500', 'ML', 'LSTM produced the strongest out-of-sample results with R2 = 0.962 and MAPE = 0.066.'],
];

const researchArtifacts = [
  {
    title: 'Annotated Source List / Annotated Bibliography',
    description: 'The source list that organized the academic background, annotations, and evidence base for the final volatility forecasting paper.',
    file: '/research/annotated-source-list.pdf',
    type: 'pdf',
    icon: FileText,
  },
  {
    title: 'Proposal / Research Presentation',
    description: 'The presentation that framed the hypothesis, research direction, and early plan for comparing machine learning and traditional volatility models.',
    file: '/research/research-proposal-presentation.pptx',
    type: 'presentation',
    icon: Presentation,
  },
  {
    title: 'Interviews and Data Collection',
    description: 'The data-analysis artifact documenting collected evidence, observations, and research process materials for the project.',
    file: '/research/interviews-data-collection.pdf',
    type: 'pdf',
    icon: ClipboardList,
  },
];

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrame = 0;
    let restartTimeout: number | undefined;

    const updateOpacity = () => {
      const duration = video.duration;
      const currentTime = video.currentTime;

      if (Number.isFinite(duration) && duration > 0) {
        let opacity = 1;

        if (currentTime < 0.5) {
          opacity = currentTime / 0.5;
        } else if (duration - currentTime < 0.5) {
          opacity = Math.max((duration - currentTime) / 0.5, 0);
        }

        video.style.opacity = String(opacity);
      }

      animationFrame = requestAnimationFrame(updateOpacity);
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      restartTimeout = window.setTimeout(() => {
        video.currentTime = 0;
        void video.play();
      }, 100);
    };

    video.addEventListener('ended', handleEnded);
    video.style.opacity = '0';
    void video.play();
    animationFrame = requestAnimationFrame(updateOpacity);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.clearTimeout(restartTimeout);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 z-0 h-screen w-full object-cover brightness-[0.68] contrast-125 saturate-125 transition-opacity duration-100"
        src={videoUrl}
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/86 via-background/28 to-background/52" />
      <div className="absolute inset-x-0 top-0 z-[1] h-52 bg-gradient-to-b from-white via-white/62 to-transparent" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
        <a href="#home" className="font-display text-3xl tracking-tight text-black">
          Volatility<sup className="ml-0.5 align-super text-xs">Research</sup>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors hover:text-black ${
                index === 0 ? 'text-black' : 'text-[#6F6F6F]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="/akhil-chakravarthy-research-paper.docx"
          download
          className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.03] sm:px-6"
        >
          <ArrowDownToLine size={16} />
          Download
        </a>
      </header>

      <main className="relative z-10">
        <section
          id="home"
          className="flex min-h-[calc(100vh-76px)] flex-col items-center justify-center px-6 pb-28 text-center sm:pb-40"
          style={{ paddingTop: 'calc(8rem - 75px)' }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6F6F6F] shadow-sm backdrop-blur-xl">
            <Sparkles size={14} />
            Intern Mentor Research Portfolio
          </div>
          <h1 className="animate-fade-rise max-w-7xl font-display text-5xl font-normal leading-[0.95] tracking-[-1.3px] text-black sm:text-7xl md:text-8xl md:tracking-[-2.46px]">
            Forecasting <em className="text-[#6F6F6F]">market risk,</em> comparing models, and finding the{' '}
            <em className="text-[#6F6F6F]">strongest signal.</em>
          </h1>
          <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-[#6F6F6F] sm:text-lg">
            A digital portfolio by Akhil Chakravarthy, an 11th grade Intern Mentor student at Centennial
            High School, exploring whether machine learning and hybrid models improve stock-market
            volatility forecasting.
          </p>
          <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#research"
              className="rounded-full bg-black px-12 py-5 text-base font-medium text-white transition-transform hover:scale-[1.03] sm:px-14"
            >
              View Research
            </a>
            <a
              href="#topic"
              className="rounded-full border border-black/15 bg-white/70 px-8 py-4 text-sm font-semibold text-black backdrop-blur-xl transition-transform hover:scale-[1.03]"
            >
              Explore Topic
            </a>
          </div>
        </section>

        <section id="topic" className="bg-white px-6 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6F6F6F]">About the topic</p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl leading-none tracking-tight text-black sm:text-6xl">
                Why volatility forecasting matters.
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#555555]">
              Volatility measures how sharply markets can move. It affects portfolio construction,
              derivatives pricing, margin rates, hedging, and real business decisions. My research studies
              whether machine learning can forecast these changes better than older econometric models,
              especially when markets become nonlinear or unstable.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-3">
            {[
              ['Research question', 'Can machine learning outperform traditional financial models in stock-market volatility forecasting?'],
              ['Core comparison', 'Traditional econometrics versus neural networks, random forests, boosting, LSTM, and hybrid methods.'],
              ['Main claim', 'Machine learning and hybrid systems are strongest in turbulent, nonlinear, and short-horizon settings.'],
            ].map(([title, body]) => (
              <article key={title} className="rounded-lg border border-black/10 bg-[#F7FAF9] p-6">
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-black">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-[#5F5F5F]">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="background" className="bg-[#F4F7F6] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6F6F6F]">Background</p>
              <h2 className="mt-4 font-display text-5xl leading-none tracking-tight text-black sm:text-6xl">
                The research sits between finance, statistics, and artificial intelligence.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {backgroundPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <article key={point.title} className="rounded-lg border border-black/10 bg-white p-7">
                    <Icon className="text-black" size={28} strokeWidth={1.7} />
                    <h3 className="mt-8 text-xl font-semibold text-black">{point.title}</h3>
                    <p className="mt-4 text-sm leading-6 text-[#606060]">{point.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="research" className="bg-white px-6 py-20">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-lg border border-black/10 bg-black p-7 text-white">
              <Database size={30} strokeWidth={1.7} />
              <h2 className="mt-8 font-display text-5xl leading-none">My research</h2>
              <p className="mt-6 text-sm leading-6 text-white/70">
                The project used primary document and data analysis. I reviewed publicly available S&P
                500, VIX, and Cboe market volume data, then coded research studies by market, model type,
                forecast horizon, performance result, and reported winner.
              </p>
              <a
                href="/akhil-chakravarthy-research-paper.docx"
                download
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
              >
                <ArrowDownToLine size={16} />
                Download Full Paper
              </a>
            </div>
            <article className="rounded-lg border border-black/10 bg-[#F7FAF9] p-7 sm:p-9">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#6F6F6F]">Abstract</p>
              <p className="mt-5 text-lg leading-8 text-[#3E3E3E]">
                This paper assesses machine learning-based models relative to econometric models used for
                stock volatility prediction. It reviews GARCH, HAR, ARIMA, Black-Scholes, neural networks,
                random forests, boosting techniques, LSTM algorithms, and hybrid models, while analyzing
                public S&P 500 and VIX data and results from volatility-forecasting studies.
              </p>
              <p className="mt-5 text-lg leading-8 text-[#3E3E3E]">
                Across the analyzed literature, machine learning and hybrid models tend to outperform
                traditional approaches in volatile markets, shorter forecast periods, and nonlinear
                settings. Traditional models still matter because they are interpretable, popular among
                researchers, and sometimes competitive over longer horizons.
              </p>
            </article>
          </div>

          <div className="mx-auto mt-10 max-w-7xl">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6F6F6F]">
                  Research process
                </p>
                <h3 className="mt-3 font-display text-4xl leading-none tracking-tight text-black sm:text-5xl">
                  Supporting artifacts
                </h3>
              </div>
              <p className="max-w-xl text-sm leading-6 text-[#606060]">
                These pieces show the source work, proposal stage, and data collection process behind the
                final research paper.
              </p>
            </div>

            <div className="grid gap-6">
              {researchArtifacts.map((artifact) => {
                const ArtifactIcon = artifact.icon;

                return (
                  <article
                    key={artifact.title}
                    className="overflow-hidden rounded-lg border border-black/10 bg-[#F7FAF9]"
                  >
                    <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-7">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-black text-white">
                          <ArtifactIcon size={22} strokeWidth={1.8} />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-black">{artifact.title}</h4>
                          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#606060]">
                            {artifact.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <a
                          href={artifact.file}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
                        >
                          <ExternalLink size={15} />
                          Open
                        </a>
                        <a
                          href={artifact.file}
                          download
                          className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                        >
                          <ArrowDownToLine size={15} />
                          Download
                        </a>
                      </div>
                    </div>

                    {artifact.type === 'pdf' ? (
                      <iframe
                        src={`${artifact.file}#toolbar=0&navpanes=0`}
                        title={artifact.title}
                        className="h-[520px] w-full border-0 bg-white"
                      />
                    ) : (
                      <div className="border-t border-black/10 bg-white p-6">
                        <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-black/20 bg-[#F4F7F6] p-8 text-center">
                          <Presentation size={42} strokeWidth={1.5} />
                          <p className="mt-5 font-display text-3xl leading-none text-black">
                            Research proposal slide deck
                          </p>
                          <p className="mt-3 max-w-lg text-sm leading-6 text-[#606060]">
                            PowerPoint artifact embedded as a site resource. Use Open to view it in the
                            browser or Download to keep the original `.pptx` file.
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="findings" className="bg-[#F4F7F6] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6F6F6F]">Findings</p>
                <h2 className="mt-4 font-display text-5xl leading-none tracking-tight text-black sm:text-6xl">
                  The strongest answer is not one model. It is context.
                </h2>
                <div className="mt-9 grid gap-4">
                  {[
                    [ChartNoAxesCombined, 'ML leads in volatile and nonlinear markets.'],
                    [BarChart3, 'Hybrid systems often combine accuracy with financial structure.'],
                    [ShieldCheck, 'Traditional models remain useful when interpretability matters.'],
                  ].map(([Icon, text]) => {
                    const FindingIcon = Icon as typeof LineChart;
                    return (
                      <div key={text as string} className="flex items-center gap-4 rounded-lg bg-white p-4">
                        <FindingIcon size={22} strokeWidth={1.8} />
                        <p className="text-sm font-semibold text-[#3F3F3F]">{text as string}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="overflow-hidden rounded-lg border border-black/10 bg-white">
                <div className="grid grid-cols-[1.1fr_0.8fr_0.6fr_1.8fr] bg-black px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white">
                  <span>Study</span>
                  <span>Market</span>
                  <span>Favored</span>
                  <span>Key result</span>
                </div>
                {studyRows.map((row) => (
                  <div
                    key={row[0]}
                    className="grid grid-cols-1 gap-2 border-t border-black/10 px-5 py-5 text-sm text-[#555555] sm:grid-cols-[1.1fr_0.8fr_0.6fr_1.8fr]"
                  >
                    <strong className="text-black">{row[0]}</strong>
                    <span>{row[1]}</span>
                    <span className="font-semibold text-black">{row[2]}</span>
                    <span>{row[3]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-lg border border-black/10 bg-[#F7FAF9] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6F6F6F]">
                Centennial High School
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none text-black sm:text-5xl">
                Akhil Chakravarthy, 11th Grade
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#606060]">
                Created for the Intern Mentor Class as a digital presentation of the yearlong research
                project on financial volatility forecasting.
              </p>
            </div>
            <a
              href="/akhil-chakravarthy-research-paper.docx"
              download
              className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              <ArrowDownToLine size={17} />
              Download Research Paper
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

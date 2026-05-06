import Image from "next/image";

const lineUrl = "https://line.me/R/ti/p/@your-line-id";

const showcaseImages = [
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80"
];

const schemaData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "大安區策展型空間",
  areaServed: "台北市大安區",
  description: "提供靜心活動、藝術工作坊與高階場地租借。",
  url: "https://example.com",
  sameAs: [lineUrl]
};

export default function Home() {
  return (
    <main className="pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section className="relative h-[72vh] min-h-[520px]">
        <Image
          src={showcaseImages[0]}
          alt="大安區策展型空間主視覺"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl items-end px-6 pb-16 text-white">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm tracking-[0.2em]">DAAN CURATED SPACE</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              大安區策展型空間
              <br />
              靜心與高階場地租借
            </h1>
            <p className="mt-5 text-base text-white/90 md:text-lg">
              圖與文字串聯的沉浸式空間，支援講師課程、藝術活動與品牌展演。
            </p>
            <a
              href={lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded-full bg-[#16c75f] px-7 py-3 text-base font-semibold text-white"
            >
              立即加 LINE 預約
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold">空間特色</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {showcaseImages.map((src, index) => (
            <article key={src} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative h-56">
                <Image
                  src={src}
                  alt={`空間特色圖片 ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">
                  {index === 0 && "靜心氛圍"}
                  {index === 1 && "高質感配置"}
                  {index === 2 && "策展級動線"}
                </h3>
                <p className="mt-2 text-sm leading-6 text-neutral-700">
                  適合身心靈講座、藝術工作坊與品牌活動，支援彈性租借與檔期安排。
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#eee8df]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-semibold">適合活動類型</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {["身心靈課程", "藝術工作坊", "高階品牌講座"].map((item) => (
              <div key={item} className="rounded-xl bg-white px-5 py-4 text-lg font-medium">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold">預約方式</h2>
        <p className="mt-4 max-w-3xl leading-8 text-neutral-700">
          首頁與各段落都可直接導入 LINE 官方帳號。你可在 LINE 預訂系統中完成檔期確認、需求回覆與後續客服。
        </p>
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full border border-neutral-900 px-7 py-3 text-base font-semibold"
        >
          前往 LINE 官方帳號
        </a>
      </section>

      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed inset-x-4 bottom-4 rounded-full bg-[#16c75f] px-6 py-4 text-center text-lg font-semibold text-white shadow-lg md:hidden"
      >
        立即加 LINE 預約
      </a>
    </main>
  );
}

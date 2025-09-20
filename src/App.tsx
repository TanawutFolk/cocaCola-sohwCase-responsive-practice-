import logoImg from "./assets/img/coke-logo-10.jpg";
import canImg from "./assets/img/Coke-Can.png";
import classicImg from "./assets/img/Classic.png"; // แก้ให้ตรงนามสกุล/ตัวพิมพ์
import zeroImg from "./assets/img/Zero.png";
import dietImg from "./assets/img/Diet.png";

function App() {
  const badgeClass = (title: string) =>
    title.includes("Zero")
      ? "bg-neutral-900 text-white"
      : title.includes("Diet")
      ? "bg-gray-600 text-white"
      : "bg-red-600 text-white"; // Classic

  const products = [
    {
      title: "Coca-Cola Classic",
      desc: "รสชาติคลาสสิกที่คุ้นเคย สดชื่นทุกช่วงเวลา",
      img: classicImg,
    },
    {
      title: "Coke Zero Sugar",
      desc: "ไม่มีน้ำตาล แต่ยังคงรสชาติแบบโค้ก",
      img: zeroImg,
    },
    {
      title: "Diet Coke",
      desc: "ตัวเลือกเบา ๆ สำหรับคนรักสุขภาพ",
      img: dietImg,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-rose-500 text-white">
        <div
          className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1603496987351-f84a3ba5ec61?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"
          aria-hidden
        />
        <div className="container mx-auto px-4 py-24 sm:py-28 lg:py-32 relative">
          <div className="mx-auto max-w-3xl text-center">
            <img
              src={logoImg}
              alt="Coca-Cola can"
              className="w-40 h-40 object-cover rounded-full mx-auto mb-4 ring-4 ring-white/30 shadow-xl"
              loading="eager"
            />
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              Taste the Feeling
            </h1>
            <p className="mt-4 text-base sm:text-lg md:text-xl/8 text-white/90">
              ความสดชื่นที่ทุกคนหลงรักตั้งแต่ปี 1886 —
              กลิ่นอายคลาสสิกและเอกลักษณ์เฉพาะตัวที่ไม่มีใครเหมือน
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <a
                href="#products"
                className="px-6 py-3 rounded-full bg-white text-red-600 font-semibold shadow hover:shadow-lg hover:scale-[1.02] transition"
              >
                ดูสินค้า
              </a>
              <a
                href="#story"
                className="px-6 py-3 rounded-full ring-1 ring-white/70 text-white font-semibold hover:bg-white/10 transition"
              >
                เรื่องราว
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1">
        {/* Story */}
        <section id="story" className="container mx-auto px-4 py-14 sm:py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-red-600">
                About Coca-Cola
              </h2>
              <p className="mt-3 text-gray-700">
                Coca-Cola เริ่มต้นในปี 1886 โดย ดร. John S. Pemberton
                ที่แอตแลนตา สหรัฐอเมริกา
                รู้จักกันดีในรสชาติและเอกลักษณ์แบรนด์สีแดง-ขาว
                กลายเป็นสัญลักษณ์ของความสดชื่นและความสุขทั่วโลก
              </p>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li>
                  <span className="font-semibold">Founded:</span> 1886
                </li>
                <li>
                  <span className="font-semibold">Inventor:</span> Dr. John S.
                  Pemberton
                </li>
                <li>
                  <span className="font-semibold">Headquarters:</span> Atlanta,
                  Georgia, USA
                </li>
                <li>
                  <span className="font-semibold">Slogan:</span> Open Happiness
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src={canImg}
                alt="Coca-Cola Can"
                className="w-full max-w-md mx-auto rounded-2xl shadow-lg object-contain aspect-[4/3] bg-red-50 mix-blend-multiply"
              />
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="container mx-auto px-4 pb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            ผลิตภัณฑ์ยอดนิยม
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <article
                key={p.title}
                className="group bg-white rounded-2xl shadow-sm ring-1 ring-gray-200/70 overflow-hidden hover:shadow-2xl hover:ring-red-200 transition flex flex-col"
              >
                <div className="relative h-56 sm:h-64 lg:h-72 w-full flex items-center justify-center bg-gradient-to-b from-white to-red-50 p-5 ring-1 ring-red-100">
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 text-[11px] font-semibold rounded-full shadow ${badgeClass(
                      p.title
                    )}`}
                  >
                    {p.title.includes("Zero")
                      ? "ZERO SUGAR"
                      : p.title.includes("Diet")
                      ? "DIET"
                      : "CLASSIC"}
                  </span>
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-auto object-contain mix-blend-multiply drop-shadow-md group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg text-gray-900">{p.title}</h3>
                  <p className="mt-1 text-gray-600 text-sm">{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600">
          &copy; {new Date().getFullYear()} Coca-Cola Promotion. Not affiliated
          with The Coca-Cola Company.
        </div>
      </footer>
    </div>
  );
}

export default App;

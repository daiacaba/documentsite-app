import { notFound } from "next/navigation";

const COMMUNAS = new Set(["8", "9"]);

export default async function ComunaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!COMMUNAS.has(id)) return notFound();

  return (
    <div id="wrap">
      <header className="header site-header main-header is-not-stuck" id="header">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center" style={{ padding: "18px 0" }}>
            <nav>
              <a style={{ marginRight: 16 }} href={`/comuna/${id}`}>Home</a>
              <a style={{ marginRight: 16 }} href="/company">Company</a>
              <a style={{ marginRight: 16 }} href="/solutions">Solutions</a>
            </nav>

            <a className="navbar-brand d-flex p-0 pos-rel" href={`/comuna/${id}`}>
              <span className="navbar-brand-inner post-rel">
                <img className="logo-default" src="/vendor/hub/assets/img/logo/logo-1.svg" alt={`Comuna ${id}`} />
              </span>
            </a>

            <nav>
              <a style={{ marginRight: 16 }} href="/services">Services</a>
              <a style={{ marginRight: 16 }} href="/blog">Blog</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="content" id="lqd-site-content">
        <div className="container" id="lqd-contents-wrap">
          <section style={{ padding: "60px 0" }}>
            <h1 style={{ marginBottom: 16 }}>Comuna {id}</h1>
            <p>
              Este va a ser el Home específico por comuna (Hero + Promo + Barrios). El resto del sitio es global.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

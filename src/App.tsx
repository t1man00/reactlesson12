import { useState } from "react";
import { formatPrice, products } from "./data/products";
import AddToCartButton from "./components/AddToCartButton";
import ThemeToggle from "./components/ThemeToggle";
import TableIllustration from "./TableIllustration";

export default function App() {
  const [cart, setCart] = useState<Record<number, number>>({});

  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);

  const add = (id: number) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));

  return (
    <>
      <header className="header">
        <span className="logo">Столовая&nbsp;лавка</span>
        <div className="header-actions">
          <div className="cart" aria-live="polite">
            <span aria-hidden="true">🛒</span>
            <b>{count}</b>
            {count > 0 && <span className="cart-total">{formatPrice(total)}</span>}
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>Столы для дома и работы</h1>
          <p>Пять моделей на любой случай: от обеда на шестерых до пикника на природе.</p>
        </section>

        <section className="grid" aria-label="Каталог столов">
          {products.map((p) => (
            <article className="card" key={p.id}>
              <div className="card-image">
                {p.badge && <span className="badge">{p.badge}</span>}
                <TableIllustration kind={p.kind} color={p.color} />
              </div>
              <div className="card-body">
                <h2>{p.name}</h2>
                <p className="desc">{p.description}</p>
                <dl className="specs">
                  <div>
                    <dt>Размер</dt>
                    <dd>{p.size}</dd>
                  </div>
                  <div>
                    <dt>Материал</dt>
                    <dd>{p.material}</dd>
                  </div>
                </dl>
                <div className="buy">
                  <div className="price">
                    <b>{formatPrice(p.price)}</b>
                    {p.oldPrice && <s>{formatPrice(p.oldPrice)}</s>}
                  </div>
                  <AddToCartButton quantity={cart[p.id] ?? 0} onAdd={() => add(p.id)} />
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="footer">© Столовая лавка · демо-данные</footer>
    </>
  );
}

export type SuiteProduct = {
  id: string;
  name: string;
  href: string;
};

export type ProductSwitcherProps = {
  products: readonly SuiteProduct[];
  currentProductId: string;
  className?: string;
  disabled?: boolean;
};

export function ProductSwitcher({
  products,
  currentProductId,
  className = "",
  disabled = false,
}: ProductSwitcherProps) {
  if (products.length === 0) return null;

  const currentProduct = products.find(
    (product) => product.id === currentProductId,
  );

  return (
    <div
      className={`pf-product-switcher ${className}`.trim()}
      data-current-product={currentProductId}
    >
      <details className="pf-product-switcher-details">
        <summary
          aria-label={
            currentProduct
              ? `Products. Current product: ${currentProduct.name}`
              : "Choose a product"
          }
        >
          <span className="pf-product-switcher-caption">Products</span>
          <strong className="pf-product-switcher-current">
            {currentProduct?.name ?? "Choose a product"}
          </strong>
        </summary>
        <div className="pf-product-switcher-menu">
          <p className="pf-product-switcher-menu-heading">Your products</p>
          <ul>
            {products.map((product) => {
              const isCurrent = product.id === currentProductId;
              return (
                <li key={product.id}>
                  {disabled ? (
                    <span
                      aria-current={isCurrent ? "page" : undefined}
                      aria-disabled="true"
                      className="pf-product-switcher-link"
                    >
                      <span>{product.name}</span>
                      {isCurrent ? (
                        <span className="pf-product-switcher-current-badge">
                          Current
                        </span>
                      ) : null}
                    </span>
                  ) : (
                    <a
                      aria-current={isCurrent ? "page" : undefined}
                      className="pf-product-switcher-link"
                      href={product.href}
                    >
                      <span>{product.name}</span>
                      {isCurrent ? (
                        <span className="pf-product-switcher-current-badge">
                          Current
                        </span>
                      ) : null}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          {disabled ? (
            <p className="pf-product-switcher-preview-note">
              Product links are disabled in this local preview.
            </p>
          ) : null}
        </div>
      </details>
    </div>
  );
}

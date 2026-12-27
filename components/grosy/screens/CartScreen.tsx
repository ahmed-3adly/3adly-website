import { countItems, getLines } from "../catalog";
import { ChoiceGroup } from "../ChoiceGroup";
import { OrderTotal } from "../OrderTotal";
import { ProductRow } from "../ProductRow";
import { ScreenHeader } from "../ScreenHeader";
import type { GrosyState, SwapChoice } from "../useGrosy";

export function CartScreen({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, goTo, swapChoice, setSwapChoice } = grosy;
  const isEmpty = countItems(basket) === 0;
  return (
    <>
      <ScreenHeader title={copy.basket} backLabel={copy.back} onBack={() => goTo("home")} />
      {isEmpty ? (
        <div className="g-empty">
          <strong>{copy.emptyBasket}</strong>
          <p>{copy.emptyBasketHint}</p>
          <button type="button" className="g-button" onClick={() => goTo("home")}>{copy.browse}</button>
        </div>
      ) : (
        <>
          <div className="g-scroll">
            <ul className="g-list g-list-inset">{getLines(basket).map(({ product }) => <ProductRow key={product.id} product={product} grosy={grosy} />)}</ul>
            <ChoiceGroup<SwapChoice> label={copy.runsOut} options={copy.swapOptions} value={swapChoice} onChange={setSwapChoice} />
          </div>
          <div className="g-dock">
            <OrderTotal grosy={grosy} />
            <button type="button" className="g-button" onClick={() => goTo("checkout")}>{copy.checkout}</button>
          </div>
        </>
      )}
    </>
  );
}

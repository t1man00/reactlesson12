interface Props {
  quantity: number;
  onAdd: () => void;
}

export default function AddToCartButton({ quantity, onAdd }: Props) {
  return (
    <button onClick={onAdd}>
      {quantity > 0 ? `В корзине: ${quantity}` : "В корзину"}
    </button>
  );
}

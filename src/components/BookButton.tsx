interface Props {
  booked: boolean;
  onBook: () => void;
  onCancel: () => void;
}

export default function BookButton({ booked, onBook, onCancel }: Props) {
  return booked ? (
    <button className="btn-secondary" onClick={onCancel}>
      Отменить
    </button>
  ) : (
    <button onClick={onBook}>Забронировать</button>
  );
}

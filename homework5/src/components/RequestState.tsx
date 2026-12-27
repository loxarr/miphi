export default function RequestState({
  status,
}: {
  status: 'loading' | 'error'
}) {
  return (
    <p role="status">
      {status === 'loading'
        ? 'Загрузка товаров…'
        : 'Не удалось загрузить товары'}
    </p>
  )
}

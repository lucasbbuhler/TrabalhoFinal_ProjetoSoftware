export default function Badge({ status }) {
  const isAvailable = String(status).toUpperCase() === 'AVAILABLE';
  const color = isAvailable ? 'bg-emerald-500/90' : 'bg-red-500/90';
  const text = isAvailable ? 'Disponível' : 'Emprestado';
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${color}`}
    >
      {text}
    </span>
  );
}

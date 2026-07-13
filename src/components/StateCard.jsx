function StatCard({ number, title }) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      shadow-lg
      p-6
      text-center
      hover:-translate-y-2
      hover:shadow-xl
      transition-all
      duration-300
      "
    >
      <h2 className="text-4xl font-bold text-emerald-600">{number}</h2>

      <p className="mt-2 text-gray-600">{title}</p>
    </div>
  );
}

export default StatCard;

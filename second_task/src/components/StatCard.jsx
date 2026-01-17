const StatCard = ({ value, label, extra }) => {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-4xl font-bold">{value}</p>

      {extra && (
        <p className="text-lg font-medium text-yellow-700">
         <span className="text-black">5.0</span> {extra}
        </p>
      )}

      <p className="text-2xl text-black/60">
        {label}
      </p>
    </div>
  );
};

export default StatCard;

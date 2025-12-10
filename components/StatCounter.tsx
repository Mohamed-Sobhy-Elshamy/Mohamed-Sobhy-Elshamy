interface StatCounterProps {
  value: string;
  label: string;
  suffix?: string;
}

export default function StatCounter({ value, label, suffix = '' }: StatCounterProps) {
  return (
    <div className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-red-600 mb-2">
        {value}{suffix}
      </div>
      <div className="text-lg text-gray-700 font-semibold">{label}</div>
    </div>
  );
}

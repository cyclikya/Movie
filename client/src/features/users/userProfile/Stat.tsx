type StatProps = {
    value: number;
    label: string;
};

function Stat({ value, label }: StatProps) {
    return (
        <div className="text-center">
            <div className="text-lg font-semibold text-white">{value}</div>
            <div className="text-xs text-gray-400">{label}</div>
        </div>
    );
}

export default Stat;
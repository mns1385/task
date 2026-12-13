import { useState } from "react";
import AppButton from "../ui/AppButton";
import { CircleDashed, Ban } from "lucide-react";
import AppLoading from "../ui/AppLoading";

const dataBase = import.meta.env.VITE_DATA_BASE;

export default function AppItems({ item }) {
    const [loading, setLoading] = useState(false);

    async function setItem(status) {
        setLoading(true);
        try {
            await fetch(`${dataBase}/${item.id}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...item, status: status })
        });
        } catch (err) {
            console.error(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <tr className="border-b border-gray-200 hover:bg-gray-50">
            {/* Title */}
            <td className="p-4 font-medium text-gray-800">
                {item.title}
            </td>

            {/* Description */}
            <td className="p-4 text-gray-600 overflow-x-auto">
                {item.description || '—'}
            </td>

            {/* Status */}
            <td className="p-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                item.status === 'done'
                ? 'bg-green-100 text-green-700'
                : item.status === 'cancelled'
                ? 'bg-red-100 text-red-700'
                : 'bg-yellow-100 text-yellow-700'
                }`}>
                {item.status}
                </span>
            </td>

            {/*Date Created */}
            <td className="p-4 font-medium text-gray-800">
                {item.dateAdd}
            </td>

            {/* Actions */}
            <td className="p-4">
                <div className="flex gap-2">
                    <AppButton type="confirm" value="Toggle" width="max" onClick={() => setItem('done')}>
                    {loading ? <AppLoading /> : <CircleDashed />}
                    </AppButton>
                    <AppButton type="delete" value="Delete" width="max" onClick={() => setItem('cancelled')}>
                    {loading ? <AppLoading /> : <Ban />}
                    </AppButton>
                </div>
            </td>
        </tr>
    );
}
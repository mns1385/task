import { useState } from "react";
import AppButton from "../ui/AppButton";
import {CircleDashed, Ban} from "lucide-react";
import AppError from "../ui/AppError";
import AppLoading from "../ui/AppLoading";

const dataBase = import.meta.env.VITE_DATA_BASE

export function TaskItem({ item }) {
    const [error, setError] = useState()
    const [loading, setLoading] = useState(false)
     
    async function toggle(status) {
        let item = item
        item.status = status

        setLoading(true)
        setError(null)
        try {
            await fetch(`${dataBase}/${item.id}`, {
                method: 'PUT',
                body: JSON.stringify(item)
            })
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false)
        }
    }
    
    return (
        <tr className="border-b border-gray-200 hover:bg-gray-50">
            {/* Title */}
            <td className="p-4 font-medium text-gray-800">
                {item.title}
            </td>
      
            {/* Description */}
            <td className="p-4 text-gray-600">
                {item.description || '—'}
            </td>
      
            {/* Status */}
            <td className="p-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${item.status === 'done' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-yellow-100 text-yellow-700'}`}>
                    {item.status}
                </span>
            </td>
      
            {/* Actions */}
            <td className="p-4">
                <div className="flex gap-2">
                    <AppButton type="confirm" value={loading? '': 'Toggle'} width="max" onClick={toggle('done')}>
                        {loading? <AppLoading/> :<CircleDashed/>}
                    </AppButton>
                    <AppButton type="delete" value={loading? '': 'Cancel'} width="max" onClick={toggle('cancelled')}>
                        {loading? <AppLoading/>: <Ban/>}
                    </AppButton>                   
                </div>
            </td>
            <AppError message={error}/>
        </tr>
    );
}
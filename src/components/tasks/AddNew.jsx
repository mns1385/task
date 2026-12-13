import { useState } from "react";
import AppButton from "../ui/AppButton";
import AppLoading from '../ui/AppLoading';
import AppError from '../ui/AppError';
const dataBase = import.meta.env.VITE_DATA_BASE;

export default function AddNew({onClose, onAdded}) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [title, setTitle] = useState("");

    async function addNew() {
        let task = {title: '', status: 'waiting',dateAdd: ''};

        setLoading(true);
        setError(null)

        if (title.trim() == null) {
            setError("Title is required!");
            return;
        }

        task.title = title;
        task.dateAdd = new Date().toISOString();

        try {
            const res = await fetch(dataBase, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(task)
            })

            if (!res.ok) {
                throw new Error("Error adding Task!")
            }

            const created = await res.json();
            onAdded(created);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed w-full min-h-screen bg-white/10 backdrop-blur-md flex items-center"
        onClick={onClose}>
            <div className="w-full max-w-md p-4 rounded-2xl bg-white shadow-md mx-auto">

                <h1 className="w-full font-bold text-center justify-center text-md text-gray-700 mb-3">
                    Add New Task
                </h1>

                <div>
                    <form>
                        <label for='title'
                        className="text-md text-gray-700 font-bold">
                            Title :
                        </label>
                        <input type="text" id="title" value={title}
                        onChange={(e) => setTitle(e.target.value)} 
                        className="text-md mx-auto py-2 px-3 border border-gray-500 m-2 rounded-full w-full"/>
                    </form>

                    {error && <AppError message={error} type="error"/>}

                    <div className="flex items-center justify-between mt-5">
                        <AppButton type="cancle" value="Cancel" onClick={onClose}>
                        </AppButton>

                        <AppButton type="add" value="Add" width="max" onClick={addNew}>
                            {loading && <AppLoading/>}
                        </AppButton>
                    </div>
                </div>
            </div>
        </div>
    )
}
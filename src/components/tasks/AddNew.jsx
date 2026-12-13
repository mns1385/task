import { useState } from "react";
import AppButton from "../ui/AppButton";
import AppError from '../ui/AppError';

const dataBase = import.meta.env.VITE_DATA_BASE;

export default function AddNew({onClose, onAdded}) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    async function addNew() {
        if (!title.trim()) {
            setError("Title is required!");
            return;
        }

        if (!description.trim()) {
            setError("description is required!");
            return;
        }

        setLoading(true);
        setError(null);

        const task = {
            title: title.trim(),
            description: description.trim(),
            status: 'waiting',
            dateAdd: new Date().toISOString()
        };

        try {
            const res = await fetch(dataBase, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(task)
            });

            if (!res.ok) throw new Error("Error adding Task!");
       
            const created = await res.json();
            onAdded(created);
       
       
            setTitle("");
            setDescription("");
       
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed w-full min-h-screen bg-white/10 backdrop-blur-md flex">
            <div className="w-full max-w-md p-4 rounded-2xl bg-white shadow-md mx-auto h-max">

                <h1 className="w-full font-bold text-center justify-center text-md text-gray-700 mb-3">
                    Add New Task
                </h1>

                <div>
                    <form>
                        <label className="text-md text-gray-700 font-bold">
                            Title :
                        </label>
                        <input type="text" id="title" value={title}
                        onChange={(e) => setTitle(e.target.value)} 
                        className="text-md mx-auto py-2 px-3 m-2 rounded-full w-full border border-gray-400  hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"/>

                        <label htmlFor='description' className="text-md text-gray-700 font-bold">
                            Description (Optional) :
                        </label>
                        <textarea 
                            id="description" 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="text-md mx-auto py-2 px-3 m-2 rounded-xl w-full min-h-[80px] border border-gray-400  hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            placeholder="Enter task description..."/>
                    </form>

                    {error && <AppError message={error} type="error"/>}

                    <div className="flex items-center justify-between mt-5">
                        <AppButton type="cancle" value="Cancel" onClick={onClose}>
                        </AppButton>

                        <AppButton type="add" value={loading? 'Adding...': 'Add'} width="max" onClick={addNew}>
                            
                        </AppButton>
                    </div>
                </div>
            </div>
        </div>
    )
}
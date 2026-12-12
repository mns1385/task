import {CircleCheck, CircleX, CircleAlert} from 'lucide-react';

const types = {
    error: {icon: <CircleX/>, theme: 'text-red-500 bg-red-200 border-red-400'},
    success: {icon: <CircleCheck/>, theme: 'text-green-500 bg-red-200 border-green-400'},
    alert: {icon: <CircleAlert/>, theme: 'text-orange-500 bg-orange-200 border-orange-400'}
}

export default function AppError(props) {
    const {message, type} = props

    return (
        <div className={`flex items-center justify-center gap-3 text-md border py-2 px-3 rounded-xl max-w-md mx-auto ${types[type].theme}`}>
            {types[type].icon}
            <h1>
                {message}
            </h1>
        </div>
    );
}
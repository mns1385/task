import {Loader2Icon} from 'lucide-react'

export function AppLoading() {
    return (
        <div className='flex items-center justify-center p-2'>
            <Loader2Icon className='size-20 text-gray-500 animate-spin'/>
        </div>
    );
}
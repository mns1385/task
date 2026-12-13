const types = {
    confirm: 'bg-green-100 hover:bg-green-200 active:bg-green-300 text-green-600 border-green-500',
    delete: 'bg-red-100 hover:bg-red-200 active:bg-red-300 text-red-600 border-red-500',
    cancle: 'bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-600 border-gray-500',
    add: 'bg-blue-100 hover:bg-blue-200 active:bg-blue-300 text-blue-600 border-blue-500'
}

function AppButton(props) {
    const {children ,type, size, width, value, onClick} = props

    return (
        <button onClick={onClick}
        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-bold border text-${size} ${types[type]} w-${width}`}>
            <span>
                {children}
            </span>
            {value}
        </button>
    )
}

export default AppButton
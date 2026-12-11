const types = {
    confirm: 'bg-green-200 hover:bg-green-300 text-green-600',
    delete: 'bg-red-200 hover:bg-red-300 text-red-600',
    cancle: 'bg-gray-200 hover:bg-gray-300 text-gray-600',
    add: 'bg-blue-200 hover:bg-blue-300 text-blue-600'
}

function AppButton(props) {
    const {children ,type, size, width, value} = props

    return (
        <button className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-bold text-${size} ${types[type]} w-${width}`}>
            <span>
                {children}
            </span>
            {value}
        </button>
    )
}

export default AppButton
export function AppFilter({ value, onChange }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-xl hover:shadow-md">
      <label htmlFor="filter" className="text-md font-bold text-gray-700">
        Filter:
      </label>
      
      <select
        id="filter"
        value={value}
        onChange={onChange}
        className="text-md py-2 px-4 border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      >
        <option value="all">All Tasks</option>
        <option value="Pending">Pending Tasks</option>
        <option value="Completed">Completed Tasks</option>
      </select>
    </div>
  );
}
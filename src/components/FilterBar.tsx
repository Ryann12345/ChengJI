interface FilterBarProps {
  courseNames: string[];
  selectedCourse: string;
  searchKeyword: string;
  onCourseChange: (course: string) => void;
  onSearchChange: (keyword: string) => void;
}

export const FilterBar = ({
  courseNames,
  selectedCourse,
  searchKeyword,
  onCourseChange,
  onSearchChange,
}: FilterBarProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">数据筛选</h2>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            课程筛选
          </label>
          <select
            value={selectedCourse}
            onChange={(e) => onCourseChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">全部课程</option>
            {courseNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            学生姓名搜索
          </label>
          <input
            type="text"
            value={searchKeyword}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="请输入学生姓名进行搜索..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      {(selectedCourse || searchKeyword) && (
        <div className="mt-4 flex items-center gap-2">
          <span className="text-sm text-gray-500">当前筛选条件：</span>
          {selectedCourse && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
              课程：{selectedCourse}
              <button
                onClick={() => onCourseChange('')}
                className="ml-1 hover:text-blue-900"
              >
                ×
              </button>
            </span>
          )}
          {searchKeyword && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
              搜索：{searchKeyword}
              <button
                onClick={() => onSearchChange('')}
                className="ml-1 hover:text-green-900"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  categories,
}) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-3">
      <div>
        <label
          htmlFor="search-habit"
          className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
        >
          Cari Kebiasaan
        </label>
        <input
          id="search-habit"
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Ketik nama kebiasaan..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="filter-category"
          className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
        >
          Filter Kategori
        </label>
        <select
          id="filter-category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
        >
          <option value="Semua">Semua Kategori</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-status"
          className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
        >
          Filter Status
        </label>
        <select
          id="filter-status"
          value={selectedStatus}
          onChange={(event) => onStatusChange(event.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
        >
          <option value="Semua">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Selesai">Selesai</option>
        </select>
      </div>
    </div>
  );
}
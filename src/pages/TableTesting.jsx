import React, { useState, useMemo } from 'react';
import PageHeader from '../components/PageHeader';
import { MOCK_USERS } from '../data/mockData';
import { 
  Search, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  Trash2, 
  Edit3, 
  Download, 
  RefreshCw, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Filter,
  CheckSquare,
  Square
} from 'lucide-react';

export default function TableTesting({ onAddToast }) {
  const [data, setData] = useState(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortField, setSortField] = useState('id');
  const [sortAsc, setSortAsc] = useState(true);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  
  // Selection
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Simulated Loading State
  const [isLoading, setIsLoading] = useState(false);

  // Edit Modal State
  const [editingUser, setEditingUser] = useState(null);

  // Filter & Sort Logic
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.department.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesRole = roleFilter === 'ALL' || item.role === roleFilter;
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    }).sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [data, searchQuery, roleFilter, statusFilter, sortField, sortAsc]);

  // Paginated Slices
  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  // Sorting Toggle
  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  // Selection Handlers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(paginatedData.map(u => u.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Actions
  const handleDeleteRow = (id) => {
    setData(prev => prev.filter(u => u.id !== id));
    setSelectedIds(prev => prev.filter(item => item !== id));
    if (onAddToast) onAddToast(`Row ${id} deleted successfully`, 'info');
  };

  const handleBulkDelete = () => {
    setData(prev => prev.filter(u => !selectedIds.includes(u.id)));
    if (onAddToast) onAddToast(`Deleted ${selectedIds.length} records in batch`, 'error');
    setSelectedIds([]);
  };

  const handleSimulateSlowLoad = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (onAddToast) onAddToast('Data fetched after 2000ms delay', 'success');
    }, 2000);
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["ID,Name,Email,Role,Status,Department"].concat(
        data.map(u => `${u.id},${u.name},${u.email},${u.role},${u.status},${u.department}`)
      ).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "qa_test_users.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (onAddToast) onAddToast('Exported users to CSV', 'success');
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    setData(prev => prev.map(u => u.id === editingUser.id ? editingUser : u));
    setEditingUser(null);
    if (onAddToast) onAddToast(`Updated user ${editingUser.id}`, 'success');
  };

  return (
    <div id="tables-page" className="animate-fadeIn">
      <PageHeader
        pageId="tables"
        title="Dynamic Data Grid & Pager Sandbox"
        subtitle="Practice sorting table headers, search filtering, multi-page navigation, batch row actions, inline edits, and simulated async network latency."
        badge="Data Grid Lab"
        locatorCount="16+"
        testScenarios={[
          'Verify table column sorting orders rows ascending and descending',
          'Test pagination navigation (#next-page-btn, #prev-page-btn)',
          'Select rows and verify batch action toolbar visibility (#bulk-delete-btn)',
          'Simulate slow fetch and assert table loading skeleton (#table-loading-skeleton)'
        ]}
      />

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        
        {/* Controls Toolbar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="table-search-input"
              data-testid="table-search-input"
              type="text"
              placeholder="Search by name, email, or department..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Filters & Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Role Filter */}
            <select
              id="role-filter-select"
              data-testid="role-filter-select"
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1); }}
              className="bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="QA Lead">QA Lead</option>
              <option value="Developer">Developer</option>
              <option value="Automation Tester">Automation Tester</option>
            </select>

            {/* Status Filter */}
            <select
              id="status-filter-select"
              data-testid="status-filter-select"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Inactive">Inactive</option>
              <option value="Suspended">Suspended</option>
            </select>

            {/* Simulate Delay Button */}
            <button
              id="simulate-table-delay-btn"
              data-testid="simulate-network-delay"
              onClick={handleSimulateSlowLoad}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 transition"
              title="Triggers 2-second loading skeleton to test explicit waits"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Simulate 2s Delay</span>
            </button>

            {/* Export CSV */}
            <button
              id="export-csv-btn"
              data-testid="export-csv-btn"
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition"
            >
              <Download className="w-3.5 h-3.5 text-blue-400" />
              <span>Export CSV</span>
            </button>

            {/* Reset */}
            <button
              id="reset-table-data-btn"
              onClick={() => {
                setData(MOCK_USERS);
                setSearchQuery('');
                setRoleFilter('ALL');
                setStatusFilter('ALL');
                setSelectedIds([]);
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              title="Reset Table Data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Batch action banner (when rows selected) */}
        {selectedIds.length > 0 && (
          <div 
            id="batch-actions-toolbar"
            data-testid="batch-actions-bar"
            className="p-3 bg-blue-950/60 border border-blue-500/40 rounded-xl flex items-center justify-between text-xs text-blue-200 animate-fadeIn"
          >
            <div className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-blue-400" />
              <span><strong id="selected-count-badge">{selectedIds.length}</strong> record(s) selected</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                id="bulk-delete-btn"
                data-testid="bulk-delete-btn"
                onClick={handleBulkDelete}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Selected</span>
              </button>
            </div>
          </div>
        )}

        {/* Table Container */}
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/50">
          {isLoading ? (
            <div id="table-loading-skeleton" className="p-12 text-center space-y-4">
              <div className="inline-block p-3 rounded-full bg-blue-500/10 text-blue-400 animate-spin">
                <RefreshCw className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-300 font-medium">Fetching records from server...</p>
              <p className="text-xs text-slate-500">Wait assertion in progress (testing 2000ms delay)</p>
            </div>
          ) : (
            <table id="dynamic-records-table" className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3 w-10 text-center">
                    <input
                      type="checkbox"
                      id="select-all-checkbox"
                      data-testid="select-all-checkbox"
                      checked={paginatedData.length > 0 && paginatedData.every(u => selectedIds.includes(u.id))}
                      onChange={handleSelectAll}
                      className="accent-blue-500 rounded"
                    />
                  </th>
                  <th 
                    id="sort-id-btn"
                    onClick={() => handleSort('id')} 
                    className="p-3 cursor-pointer hover:text-white transition"
                  >
                    <div className="flex items-center gap-1">
                      <span>ID</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-500" />
                    </div>
                  </th>
                  <th 
                    id="sort-name-btn"
                    onClick={() => handleSort('name')} 
                    className="p-3 cursor-pointer hover:text-white transition"
                  >
                    <div className="flex items-center gap-1">
                      <span>Name & Email</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-500" />
                    </div>
                  </th>
                  <th 
                    id="sort-role-btn"
                    onClick={() => handleSort('role')} 
                    className="p-3 cursor-pointer hover:text-white transition"
                  >
                    <div className="flex items-center gap-1">
                      <span>Role</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-500" />
                    </div>
                  </th>
                  <th 
                    id="sort-status-btn"
                    onClick={() => handleSort('status')} 
                    className="p-3 cursor-pointer hover:text-white transition"
                  >
                    <div className="flex items-center gap-1">
                      <span>Status</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-500" />
                    </div>
                  </th>
                  <th className="p-3">Department</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-normal">
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan="7" id="no-records-cell" className="p-8 text-center text-slate-500">
                      No matching records found for "{searchQuery}".
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((user) => {
                    const isSelected = selectedIds.includes(user.id);
                    return (
                      <tr 
                        key={user.id}
                        id={`row-${user.id}`}
                        data-testid={`table-row-${user.id}`}
                        className={`hover:bg-slate-850/60 transition ${isSelected ? 'bg-blue-950/20' : ''}`}
                      >
                        <td className="p-3 text-center">
                          <input
                            type="checkbox"
                            id={`checkbox-${user.id}`}
                            data-testid={`checkbox-${user.id}`}
                            checked={isSelected}
                            onChange={() => handleSelectRow(user.id)}
                            className="accent-blue-500 rounded"
                          />
                        </td>
                        <td className="p-3 font-mono font-medium text-blue-400">
                          {user.id}
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-slate-200">{user.name}</div>
                          <div className="text-[11px] text-slate-500">{user.email}</div>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                            {user.role}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            user.status === 'Active' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                              : user.status === 'Pending'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-3 text-slate-400">
                          {user.department}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              id={`edit-row-${user.id}`}
                              data-testid={`edit-${user.id}`}
                              onClick={() => setEditingUser(user)}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                              title="Edit Row"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              id={`delete-row-${user.id}`}
                              data-testid={`delete-${user.id}`}
                              onClick={() => handleDeleteRow(user.id)}
                              className="p-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 border border-rose-800/40 transition"
                              title="Delete Row"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>Showing</span>
            <span className="font-semibold text-white">
              {filteredData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}
            </span>
            <span>to</span>
            <span className="font-semibold text-white">
              {Math.min(currentPage * pageSize, filteredData.length)}
            </span>
            <span>of</span>
            <span className="font-semibold text-white">{filteredData.length}</span>
            <span>entries</span>

            <select
              id="rows-per-page-select"
              data-testid="rows-per-page-select"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="ml-3 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 focus:outline-none"
            >
              <option value="5">5 / page</option>
              <option value="10">10 / page</option>
              <option value="20">20 / page</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              id="prev-page-btn"
              data-testid="prev-page-btn"
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
              <button
                key={pg}
                id={`page-${pg}-btn`}
                data-testid={`page-number-${pg}`}
                onClick={() => setCurrentPage(pg)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold transition ${
                  currentPage === pg
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                {pg}
              </button>
            ))}

            <button
              id="next-page-btn"
              data-testid="next-page-btn"
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div id="edit-user-modal" className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white">Edit User: {editingUser.id}</h3>
            <form onSubmit={handleSaveEdit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Full Name</label>
                <input
                  id="edit-name-input"
                  type="text"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100"
                />
              </div>
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Email</label>
                <input
                  id="edit-email-input"
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100"
                />
              </div>
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Role</label>
                <input
                  id="edit-role-input"
                  type="text"
                  value={editingUser.role}
                  onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  id="cancel-edit-modal-btn"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="save-edit-modal-btn"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

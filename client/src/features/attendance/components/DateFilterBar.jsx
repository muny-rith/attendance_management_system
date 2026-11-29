import React from 'react';
import { Search, ChevronLeft, ChevronRight, X } from 'lucide-react';
import DateRangeFilter from '../../../shared/components/ui/DateRangeFilter';
import './DateFilterBar.css';

function shiftYMD(dateStr, deltaDays) {
  const base = dateStr ? new Date(`${dateStr}T00:00:00`) : new Date();
  const safeBase = Number.isNaN(base.getTime()) ? new Date() : base;
  safeBase.setDate(safeBase.getDate() + deltaDays);
  const y = safeBase.getFullYear();
  const m = String(safeBase.getMonth() + 1).padStart(2, '0');
  const d = String(safeBase.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DateFilterBar = ({
  search,
  onSearchChange,
  isDaily = false,
  selectedDate,
  onSingleDateChange,
  todayStr,
  preset,
  onPresetChange,
  startDate,
  endDate,
  onCustomRangeChange,
  onReset,
}) => {
  const handlePrevDay = () => {
    onSingleDateChange(shiftYMD(selectedDate, -1));
  };

  const handleNextDay = () => {
    onSingleDateChange(shiftYMD(selectedDate, 1));
  };

  return (
    <div className="filter-toolbar">
      {/* 1. Search Box */}
      <div className="search-box">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          placeholder={isDaily ? 'Search staff name, role, or status...' : 'Search employee or identifier...'}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {search && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            title="Clear search"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="filter-controls-group">
        {isDaily ? (
          /* 2. Direct Single Date Picker using MoonPulse Popover */
          <div className="daily-filter-control">
            <button
              type="button"
              className="date-nav-arrow"
              onClick={handlePrevDay}
              title="Previous Day"
            >
              <ChevronLeft size={16} />
            </button>

            <DateRangeFilter
              key="daily-single-date"
              mode="single"
              value={selectedDate === todayStr ? 'today' : 'custom'}
              onChange={(val) => {
                if (val === 'today' && todayStr) {
                  onSingleDateChange(todayStr);
                } else if (val === 'yesterday') {
                  onSingleDateChange(shiftYMD(todayStr, -1));
                }
              }}
              customRange={{
                start: selectedDate || todayStr,
                end: selectedDate || todayStr,
              }}
              onCustomRangeChange={({ start }) => {
                if (start) onSingleDateChange(start);
              }}
              onReset={onReset}
              align="right"
            />

            <button
              type="button"
              className="date-nav-arrow"
              onClick={handleNextDay}
              title="Next Day"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        ) : (
          /* 3. Range Filter for Raw Logs */
          <DateRangeFilter
            key="logs-range-date"
            value={preset || 'today'}
            onChange={onPresetChange}
            customRange={{ start: startDate, end: endDate }}
            onCustomRangeChange={onCustomRangeChange}
            onReset={onReset}
            defaultPreset="today"
            placeholder="Today"
            align="right"
          />
        )}
      </div>
    </div>
  );
};

export default DateFilterBar;

import React, { useState } from 'react';
import Pagination from '../../src';
import '../../assets/index.less';

export default function ControlledSize() {
  const [{ current, pageSize }, setPagination] = useState({
    current: 7,
    pageSize: 10,
  });

  return (
    <Pagination
      total={137}
      current={current}
      pageSize={pageSize}
      pageSizeOptions={[10, 25, 50]}
      showSizeChanger
      sizeChangerRender={({
        size,
        options,
        onSizeChange,
        disabled,
        'aria-label': label,
      }) => (
        <select
          aria-label={label}
          disabled={disabled}
          value={size}
          onChange={(event) => onSizeChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      showTotal={(total, [first, last]) => (
        <span aria-live="polite">{`${first}–${last} of ${total} results`}</span>
      )}
      onChange={(page, size, info) => {
        // Ordinary page clicks have no recommendation.
        setPagination({ current: info?.recommendPage ?? page, pageSize: size });
      }}
    />
  );
}

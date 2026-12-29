import { render } from '@testing-library/react';
import React from 'react';
import Pagination from '../src';
import faIR from '../src/locale/fa_IR';

describe('fa_IR locale', () => {
  it('labels the page items in Persian', () => {
    const { getByRole } = render(<Pagination locale={faIR} total={50} />);
    expect(getByRole('button', { name: 'صفحه 2' })).toBeTruthy();
  });
});

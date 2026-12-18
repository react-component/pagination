import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { resetWarned } from '@rc-component/util';
import Select from '@rc-component/select';
import Pagination from '../src';
import { sizeChangerRender } from './commonUtil';

describe('Pagination with sizer', () => {
  it('should use buildOptionText for the option labels', () => {
    const { container, getByRole } = render(
      <Pagination
        total={500}
        showSizeChanger
        sizeChangerRender={sizeChangerRender}
        buildOptionText={(value) => `${value} per page`}
      />,
    );
    fireEvent.mouseDown(getByRole('combobox'));
    expect(container.querySelector('.rc-select-item')).toHaveTextContent(
      '10 per page',
    );
  });

  it('should warn when showSizeChanger has no sizeChangerRender', () => {
    resetWarned();
    const warnSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    render(<Pagination total={500} showSizeChanger />);
    expect(warnSpy).toHaveBeenCalledWith(
      'Warning: `showSizeChanger` is enabled on a Pagination component without a `sizeChangerRender` callback. The page-size selector will not be rendered.',
    );
    warnSpy.mockRestore();
  });

  it('should not warn when the size changer is disabled or has a renderer', () => {
    resetWarned();
    const warnSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { rerender } = render(
      <Pagination total={500} showSizeChanger={false} />,
    );
    rerender(
      <Pagination
        total={500}
        showSizeChanger
        sizeChangerRender={sizeChangerRender}
      />,
    );
    expect(warnSpy).not.toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it('should merge custom pageSize to pageSizeOptions', () => {
    const { container, getByRole } = render(
      <Pagination
        total={500}
        pageSize={15}
        showSizeChanger
        sizeChangerRender={sizeChangerRender}
      />,
    );
    const select = getByRole('combobox');
    expect(select).toBeTruthy();
    fireEvent.mouseDown(select);
    expect(container.querySelectorAll('.rc-select-item')).toHaveLength(5);
  });

  it('should not merge duplicated pageSize to pageSizeOptions', () => {
    const { container, getByRole } = render(
      <Pagination
        total={500}
        pageSize={20}
        showSizeChanger
        sizeChangerRender={sizeChangerRender}
      />,
    );
    fireEvent.mouseDown(getByRole('combobox'));
    expect(container.querySelectorAll('.rc-select-item')).toHaveLength(4);
  });

  it('should merge pageSize to pageSizeOptions with proper order', () => {
    const { container, getByRole } = render(
      <Pagination
        total={500}
        pageSize={45}
        showSizeChanger
        sizeChangerRender={sizeChangerRender}
      />,
    );
    fireEvent.mouseDown(getByRole('combobox'));
    expect(container.querySelectorAll('.rc-select-item')).toHaveLength(5);
    expect(container.querySelectorAll('.rc-select-item')[2]).toHaveTextContent(
      '45 条/页✓',
    );
  });

  it('should provide correct recommendPage when shrinking pageSize', () => {
    const onChange = jest.fn();
    const { container, getByRole } = render(
      <Pagination
        sizeChangerRender={sizeChangerRender}
        onChange={onChange}
        total={500}
        defaultCurrent={3}
        defaultPageSize={50}
      />,
    );
    fireEvent.mouseDown(getByRole('combobox'));
    const pageSize10 = container.querySelectorAll('.rc-select-item')[0];
    fireEvent.click(pageSize10);
    expect(onChange).toHaveBeenLastCalledWith(3, 10, { recommendPage: 11 });
  });

  // https://github.com/ant-design/ant-design/issues/26580
  it('should contains locale text in selected pageSize when pageSizeOptions are numbers', () => {
    const { container } = render(
      <Pagination
        sizeChangerRender={sizeChangerRender}
        total={500}
        defaultPageSize={20}
        pageSizeOptions={[20, 50]}
      />,
    );
    expect(container.querySelector('.rc-select-content')).toHaveTextContent(
      '20 条/页',
    );
  });
});

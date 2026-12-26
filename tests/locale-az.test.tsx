import { render } from '@testing-library/react';
import React from 'react';
import Pagination from '../src';
import azAZ from '../src/locale/az_AZ';

describe('az_AZ locale', () => {
  it('labels the page size changer in Azerbaijani', () => {
    const { container } = render(
      <Pagination
        locale={azAZ}
        total={100}
        showSizeChanger
        sizeChangerRender={(props) => <span aria-label={props['aria-label']} />}
      />,
    );
    expect(
      container.querySelector('[aria-label="Səhifə ölçüsü"]'),
    ).toBeTruthy();
  });
});

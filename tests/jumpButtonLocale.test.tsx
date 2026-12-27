import { render } from '@testing-library/react';
import React from 'react';
import Pagination from '../src';
import nbNO from '../src/locale/nb_NO';
import srCyrlRS from '../src/locale/sr_Cyrl_RS';
import srRS from '../src/locale/sr_RS';

describe('quick jumper button labels', () => {
  it.each([
    { locale: nbNO, name: 'Gå' },
    { locale: srRS, name: 'Idi' },
    { locale: srCyrlRS, name: 'Иди' },
  ])('renders a button named $name', ({ locale, name }) => {
    const { getByRole } = render(
      <Pagination
        locale={locale}
        total={100}
        showQuickJumper={{ goButton: true }}
      />,
    );
    expect(getByRole('button', { name })).toBeTruthy();
  });
});

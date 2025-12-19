import React, { Suspense } from "react";
import { render, screen, within, fireEvent } from '@testing-library/react';
//import FavouredBillComponent from '../dashboard/favouredBillComponent';



 jest.mock('../dashboard/favouredBillComponent.tsx', () => () => "<div>Favoured Component Loaded</div>");

 jest.mock('@mui/x-data-grid', () => ({
  DataGrid: (props) => <div data-testid="data-grid">{props.children}</div>,
}));


describe('FavouredBillComponent', () => {

  beforeEach(() => {
    // Set localStorage for testing
    localStorage.setItem(
      'favouredBillList',
      JSON.stringify([
        { id: 1, billNo: 85, billType: 'Finance', status: 'Active', sponsors: [] },
        { id: 2, billNo: 86, billType: 'Health', status: 'Pending', sponsors: [] },
      ])
    );
  });

  afterEach(() => {
    localStorage.clear();
  });

  test('renders the title', async () => {
    render(
      <Suspense fallback={<div>Loading...</div>}>
        <FavouredBillComponent />
      </Suspense>
    );

    const title = await screen.findByTestId('favoured-title');
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent('Favourited Bills');
  });

  test('renders DataGrid with favoured bills', async () => {
    render(
      <Suspense fallback={<div>Loading...</div>}>
        <FavouredBillComponent />
      </Suspense>
    );

    const grid = await screen.findByTestId('data-grid');
    expect(grid).toBeInTheDocument();
  });
});
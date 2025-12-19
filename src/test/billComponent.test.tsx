import React, { Suspense } from "react";
import { render, screen, fireEvent,within  } from '@testing-library/react';
import { useBillStore } from '../dashboard/store/billStore.ts';
import BillTableComponent from '../dashboard/billTableComponent';
const mockUseBillStore = useBillStore as jest.Mock;

jest.mock('../dashboard/store/billStore.ts', () => ({
  useBillStore: jest.fn()
}));


const mockBills = [
  { bill: { billNo: 85, billType: 'Type1', status: 'Active', sponsors: [] } },
];
//jest.mock('../dashboard/store/billStore');

mockUseBillStore.mockReturnValue({
  bills: mockBills,
  isLoading: false,
  isError: false,
  getBillsInfo: jest.fn(),
  resultsCount: 1,
});


jest.mock('../dashboard/billTableComponent', () => {
  const React = require('react'); // import React inside factory
  return {
    __esModule: true,
    default: React.lazy(() =>
      new Promise(resolve => {
        setTimeout(() => {
          resolve({ default: () => <div>Bill Component Loaded</div> });
        }, 100);
      })
    ),
  };
});

beforeEach(() => {
  localStorage.clear();
});

describe('Rendering Bill component', () => {

  test('renders loading text bill Component', async () => {
    render(
      <Suspense fallback={<div>Loading ...</div>}>
        <BillTableComponent />
      </Suspense>
    );
    expect(await screen.findByText('Loading ...')).toBeInTheDocument();
  });


   test('shows loading state', () => {
    mockUseBillStore.mockReturnValue({
      bills: [],
      isLoading: true,
      isError: false,
      getBillsInfo: jest.fn(),
      resultsCount: 0,
    });

    render(<BillTableComponent />);


  });


});
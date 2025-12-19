import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TabComponent from '../dashboard/tabComponent';


jest.mock('../dashboard/billTableComponent.tsx', () => () => "<div>Bill Component Loaded</div>");
jest.mock('../dashboard/favouredBillComponent.tsx', () => () => "<div>Favoured Component Loaded</div>");

describe('Rendering tab component', () => {

  test('renders loading component ', () => {
    render(<TabComponent />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();

  });

  test('renders fovouredBill component ', async () => {
   render(<TabComponent />);
    fireEvent.click(screen.getByText('Favourited Bills'));
    const favoured =await screen.findByText('Loading ...');
    expect(favoured).toBeInTheDocument();

  });

});
import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CustomHeader } from './CustomHeader';

describe('customHeader', () => {
 test('should render the title correctly', () => {

    const title = 'Test Title';

    render(<CustomHeader title={title} />);
    expect(screen.getByText(title)).toBeDefined();
    

});

test('should render the description when provided', () => {

    const description = 'Test Description';

    render(<CustomHeader title={'test title'} description={description} />);
    expect(screen.getByText(description)).toBeDefined();
   

});

test('should not render description when not provied', () => {
    const description = 'Test Description';
    render(<CustomHeader title={'test title'} />);
    expect(screen.queryByText(description)).toBeNull();

});
});
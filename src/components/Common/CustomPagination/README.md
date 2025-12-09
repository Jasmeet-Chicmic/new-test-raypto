# CustomPagination Component

A reusable pagination component built with `react-headless-pagination` library, styled to match the Raypto game theme.

## Installation

Make sure you have `react-headless-pagination` installed:

```bash
npm install react-headless-pagination
```

## Usage

### Basic Example

```javascript
import { useState } from 'react';
import CustomPagination from '../components/Common/CustomPagination';

function MyComponent() {
  const [currentPage, setCurrentPage] = useState(0); // 0-indexed
  const itemsPerPage = 10;
  const totalItems = 100;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Fetch data for the new page or update your data display
  };

  return (
    <div>
      {/* Your data display here */}
      
      <CustomPagination
        totalPages={totalPages}
        page={currentPage}
        handlePageChange={handlePageChange}
      />
    </div>
  );
}
```

### With Page Reference Indicator

```javascript
<CustomPagination
  totalPages={totalPages}
  page={currentPage}
  handlePageChange={handlePageChange}
  pageRefIndicator={true}  // Shows "Page: X" text
/>
```

### With CustomTable Component

```javascript
import { useState } from 'react';
import CustomTable from './CustomTable';
import CustomPagination from '../Common/CustomPagination';

function DataTableWithPagination() {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10;
  const allData = [...]; // Your full dataset
  
  const totalPages = Math.ceil(allData.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const paginatedData = allData.slice(startIndex, startIndex + itemsPerPage);

  const columns = [
    { header: 'Name', accessor: 'name', className: 'th-collection', tdClassName: 'game' },
    { header: 'Email', accessor: 'email', className: 'th-collection', tdClassName: 'player' },
    // ... more columns
  ];

  return (
    <div>
      <CustomTable
        columns={columns}
        data={paginatedData}
        rowKey={(row, index) => row.id || index}
      />
      
      <CustomPagination
        totalPages={totalPages}
        page={currentPage}
        handlePageChange={setCurrentPage}
        pageRefIndicator={true}
      />
    </div>
  );
}
```

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `totalPages` | number | Yes | - | Total number of pages |
| `page` | number | Yes | - | Current page (0-indexed) |
| `handlePageChange` | function | Yes | - | Callback function called when page changes. Receives the new page number (0-indexed) |
| `pageRefIndicator` | boolean | No | false | Show "Page: X" text indicator |

## Styling

The component comes with pre-styled CSS matching the Raypto game theme:
- Green gradient for active page
- Dark theme with green accents
- Responsive design for mobile devices
- Hover effects on buttons

You can customize the styles by modifying `CustomPagination.css` or overriding the CSS classes:
- `.custom-pagination-container` - Main container
- `.pagination-page-btn` - Page number buttons
- `.pagination-page-active` - Active page button
- `.pagination-page-inactive` - Inactive page buttons
- `.pagination-nav-btn` - Previous/Next buttons
- `.pagination-ellipsis` - Ellipsis (...)

## Features

- **Smart Page Display**: Shows up to 5 page numbers with ellipsis for large page counts
- **Previous/Next Navigation**: Arrow buttons for sequential navigation
- **Disabled States**: Automatically disables Previous on first page and Next on last page
- **Responsive**: Mobile-friendly design
- **Accessible**: Proper ARIA attributes and semantic HTML
- **Customizable**: Pass additional props to the underlying Pagination component

## Notes

- Page numbers are **0-indexed** (first page is 0, not 1)
- The component uses `react-headless-pagination` for the pagination logic
- Styling matches the Raypto casino game theme with green colors

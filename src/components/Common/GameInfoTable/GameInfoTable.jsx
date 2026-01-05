import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
const TableContainer = styled.div`
  margin-top: 20px;
  
  h2 {
    color: #fff;
    margin-bottom: 1rem;
    font-weight: 600;
    font-size: 1.5rem;
    margin-top: 2.5rem;
  }
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0px 4px;

  thead tr {
    border-radius: var(--r-sm);
    // background: #243229 !important;
    background: rgba(22, 21, 23, 0.5);
    border-radius: var(--r-sm);
  }

  th {
    padding: 12px;
    text-align: left;
    font-size: 15px;
    font-weight: 500;
    text-transform: uppercase;
    color: #7ac753;
    background: rgba(22, 21, 23, 0.5);
    border-radius: var(--r-sm);
    // background: #243229;
    /* Removed fixed width to allow dynamic sizing */
    
    &:first-child {
      border-radius: 6px 0 0 6px;
    }
    &:last-child {
      border-radius: 0 6px 6px 0;
    }
  }

  tbody tr {
    transition: background 0.2s;
    background: rgba(22, 21, 23, 0.5);
    border-radius: var(--r-sm);
  }

  td {
    padding: 12px;
    min-height: 28px;
    background: rgba(22, 21, 23, 0.5);
    font-variant-numeric: tabular-nums;
    color: #97B588;
    /* Removed fixed text-align to allow dynamic alignment */
    
    &:first-child {
      border-radius: 6px 0 0 6px;
    }
    &:last-child {
      border-radius: 0 6px 6px 0;
    }
  }
`;

const GameInfoTable = ({
    title,
    data,
    columns = [
        { key: 'label', isHeader: true },
        { key: 'value', isHeader: false }
    ]
}) => {
    return (
        <TableContainer>
            {title && <h2>{title}</h2>}
            <StyledTable>
                {/* Check if first row should be header */}
                {/* {data.length > 0 && columns.some(col => col.isHeader) && (
                    <thead>
                        <tr>
                            {columns.map((col, colIndex) => (
                                <th
                                    key={colIndex}
                                    style={{ textAlign: col.align || 'left' }}
                                >
                                    {data[0][col.key]}
                                </th>
                            ))}
                        </tr>
                    </thead>
                )} */}
                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {columns.map((col, colIndex) => {
                                const CellComponent = col.isHeader ? 'th' : 'td';
                                return (
                                    <CellComponent
                                        key={colIndex}
                                        style={{ textAlign: col.align || 'left' }}
                                    >
                                        {row[col.key]}
                                    </CellComponent>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </StyledTable>
        </TableContainer>
    );
};

GameInfoTable.propTypes = {
    title: PropTypes.string,
    data: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
};
export default GameInfoTable;

import React, { useState, useMemo } from "react";
import {
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TextField,
    IconButton,
    MenuItem,
    Box,
    TableContainer,
    Paper,
} from "@mui/material";
import { ArrowDropUp, ArrowDropDown } from "@mui/icons-material";

const BORDER_COLOR = "#666";
const TOP_BORDER_COLOR = "#444";
const SEARCH_BORDER_COLOR = "#ccc";
const SEARCH_FOCUS_COLOR = "red";

const CustomTable = ({ headers, rows, actionLabel, onAction }) => {
    const [searchValues, setSearchValues] = useState({});
    const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleSort = (key, direction) => {
        setSortConfig({ key, direction });
    };

    const handleSearchChange = (key, value) => {
        setSearchValues((prev) => ({ ...prev, [key]: value }));
        setPage(0);
    };

    const filteredAndSortedData = useMemo(() => {
        let filtered = rows.filter((row) =>
            headers.every((header) => {
                const rowVal = row[header.key]?.toString().toLowerCase() || "";
                const searchVal = searchValues[header.key]?.toLowerCase() || "";
                return rowVal.includes(searchVal);
            })
        );

        if (sortConfig.key) {
            filtered.sort((a, b) => {
                const aVal = a[sortConfig.key];
                const bVal = b[sortConfig.key];
                if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
                if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
                return 0;
            });
        }

        return filtered;
    }, [headers, rows, searchValues, sortConfig]);

    const paginatedRows = filteredAndSortedData.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    const pageCount = Math.ceil(filteredAndSortedData.length / rowsPerPage);

    return (
        <Box>
            <TableContainer component={Paper} sx={{ boxShadow: "none" }}>
                <Table
                    sx={{
                        borderCollapse: "separate",
                        borderSpacing: 0,
                        borderTop: `1px solid ${TOP_BORDER_COLOR}`,
                        borderLeft: "none",
                        borderRight: "none",
                    }}
                >
                    <TableHead>
                        {/* Header Row */}
                        <TableRow sx={{ borderBottom: `1px solid ${BORDER_COLOR}` }}>
                            {headers.map((header) => {
                                const isSortedAsc =
                                    sortConfig.key === header.key && sortConfig.direction === "asc";
                                const isSortedDesc =
                                    sortConfig.key === header.key && sortConfig.direction === "desc";

                                return (
                                    <TableCell
                                        key={header.key}
                                        sx={{
                                            backgroundColor: "#fff",
                                            fontWeight: "bold",
                                            px: 1,
                                            pt: 1,
                                            pb: 0,
                                            borderLeft: "none",
                                            borderRight: "none",
                                            userSelect: "none",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                userSelect: "none",
                                            }}
                                        >
                                            {header.label}
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    ml: 0.3,
                                                    gap: "1px",
                                                    lineHeight: 0,
                                                }}
                                            >
                                                {/* Up arrow */}
                                                <IconButton
                                                    disableRipple
                                                    size="small"
                                                    onClick={() => handleSort(header.key, "asc")}
                                                    sx={{
                                                        p: 0,
                                                        m: 0,
                                                        height: 18,
                                                        minWidth: 18,
                                                        "& svg": {
                                                            fontSize: 20,
                                                            color: isSortedAsc
                                                                ? SEARCH_FOCUS_COLOR
                                                                : "black",
                                                            lineHeight: 0,
                                                        },
                                                    }}
                                                    aria-label={`Sort ${header.label} ascending`}
                                                >
                                                    <ArrowDropUp />
                                                </IconButton>

                                                {/* Down arrow */}
                                                <IconButton
                                                    disableRipple
                                                    size="small"
                                                    onClick={() => handleSort(header.key, "desc")}
                                                    sx={{
                                                        p: 0,
                                                        m: 0,
                                                        height: 18,
                                                        minWidth: 18,
                                                        "& svg": {
                                                            fontSize: 20,
                                                            color: isSortedDesc
                                                                ? SEARCH_FOCUS_COLOR
                                                                : "black",
                                                            lineHeight: 0,
                                                        },
                                                    }}
                                                    aria-label={`Sort ${header.label} descending`}
                                                >
                                                    <ArrowDropDown />
                                                </IconButton>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                );
                            })}
                            <TableCell
                                sx={{
                                    backgroundColor: "#fff",
                                    fontWeight: "bold",
                                    px: 1,
                                    pt: 1,
                                    pb: 0,
                                    whiteSpace: "nowrap",
                                }}
                            >
                                Action
                            </TableCell>
                        </TableRow>

                        {/* Search Row */}
                        <TableRow
                            sx={{
                                borderTop: `1px solid ${TOP_BORDER_COLOR}`,
                                borderBottom: `1px solid ${BORDER_COLOR}`,
                            }}
                        >
                            {headers.map((header) => (
                                <TableCell key={header.key} sx={{ px: 1, py: 0.5 }}>
                                    <TextField
                                        variant="outlined"
                                        size="small"
                                        value={searchValues[header.key] || ""}
                                        onChange={(e) =>
                                            handleSearchChange(header.key, e.target.value)
                                        }
                                        fullWidth
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: 0,
                                                "& fieldset": {
                                                    border: `1px solid ${SEARCH_BORDER_COLOR}`,
                                                    borderTopColor: TOP_BORDER_COLOR,
                                                },
                                                "&.Mui-focused fieldset": {
                                                    borderColor: SEARCH_FOCUS_COLOR,
                                                },
                                            },
                                            "& input": {
                                                padding: "4px 8px",
                                                fontSize: 14,
                                            },
                                        }}
                                    />
                                </TableCell>
                            ))}
                            <TableCell />
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {paginatedRows.map((row, index) => (
                            <TableRow
                                key={index}
                                sx={{
                                    backgroundColor: index % 2 === 1 ? "#f0f0f0" : "white",
                                    "& td": {
                                        borderTop: `1px solid ${TOP_BORDER_COLOR}`,
                                        borderBottom: `1px solid ${BORDER_COLOR}`,
                                        px: 1,
                                        py: 0.3,
                                        fontSize: 14,
                                        height: 30,
                                    },
                                }}
                            >
                                {headers.map((header) => (
                                    <TableCell key={header.key}>{row[header.key]}</TableCell>
                                ))}
                                <TableCell>
                                    <button
                                        style={{
                                            padding: "4px 8px",
                                            cursor: "pointer",
                                            borderRadius: 4,
                                        }}
                                        onClick={() => onAction(row)}
                                    >
                                        {actionLabel}
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mt: 2,
                    gap: 1.5,
                    fontSize: 14,
                    userSelect: "none",
                }}
            >
                {/* Prev button */}
                <IconButton
                    onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                    disabled={page === 0}
                    sx={{
                        p: 0,
                        width: 18,
                        height: 18,
                        fontSize: "1rem",
                        color: page === 0 ? "#ccc" : "black",
                        border: "none",
                        "&:hover": { backgroundColor: "transparent" },
                    }}
                    aria-label="Previous page"
                >
                    &lt;
                </IconButton>

                <Box>
                    Page {page + 1} / {pageCount || 1}
                </Box>

                {/* Rows per page dropdown */}
                <TextField
          select
          value={rowsPerPage}
          onChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          variant="standard"
          size="small"
          sx={{
            width: 40,
            "& .MuiSelect-select": {
              textAlign: "center",
              padding: "4px 0 2px 0",
              color: "gray",
              borderBottom: `1px solid ${SEARCH_BORDER_COLOR}`,
              transition: "color 0.25s, border-color 0.25s",
              "&:hover": {
                color: SEARCH_FOCUS_COLOR,
                borderBottom: `1px solid ${SEARCH_FOCUS_COLOR}`,
              },
              "&.Mui-focused": {
                color: SEARCH_FOCUS_COLOR,
                borderBottom: `1px solid ${SEARCH_FOCUS_COLOR}`,
              },
            },
            "& .MuiSelect-icon": {
              color: "gray",
              transition: "color 0.25s",
              pointerEvents: "auto",
              // The trick: use css to toggle color on hover/focus of select root
              // We use sibling selector below in the parent TextField sx
            },
            "&:hover .MuiSelect-icon": {
              color: SEARCH_FOCUS_COLOR,
            },
            "&.Mui-focused .MuiSelect-icon": {
              color: SEARCH_FOCUS_COLOR,
            },
            "& .MuiInput-underline:before": {
              borderBottom: "none",
            },
            "& .MuiInput-underline:after": {
              borderBottom: "none",
            },
          }}

          slotProps={{
            select: {  MenuProps: {
                PaperProps: {
                  sx: {
                    "& .MuiMenuItem-root:hover": {
                      color: SEARCH_FOCUS_COLOR,
                    },
                  },
                },
              }, }
          }}

        //   SelectProps={{
        //     MenuProps: {
        //       PaperProps: {
        //         sx: {
        //           "& .MuiMenuItem-root:hover": {
        //             color: SEARCH_FOCUS_COLOR,
        //           },
        //         },
        //       },
        //     },
        //   }}
        >
          {[5, 10, 15].map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>

       



{/* <TextField
  select
  value={rowsPerPage}
  onChange={(e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  }}
  variant="standard"
  size="small"
  sx={{
    width: 50,
    "& .MuiInputBase-root": {
      paddingRight: 2,
      borderBottom: `1px solid ${SEARCH_BORDER_COLOR}`,
      transition: "border-color 0.3s",
      "&:hover": {
        borderBottomColor: SEARCH_FOCUS_COLOR,
      },
      "&.Mui-focused": {
        borderBottomColor: SEARCH_FOCUS_COLOR,
      },
    },
    "& .MuiSelect-select": {
      padding: "4px 10px 4px 4px",
      textAlign: "center",
      color: "gray",
      transition: "color 0.3s",
      "&:hover": {
        color: SEARCH_FOCUS_COLOR,
      },
      "&.Mui-focused": {
        color: SEARCH_FOCUS_COLOR,
      },
    },
    "& .MuiSelect-icon": {
      color: "gray",
      transition: "color 0.3s",
      right: 6,
      pointerEvents: "auto",
      "&:hover": {
        color: SEARCH_FOCUS_COLOR,
      },
      ".Mui-focused &": {
        color: SEARCH_FOCUS_COLOR,
      },
    },
  }}
  SelectProps={{
    MenuProps: {
      PaperProps: {
        sx: {
          "& .MuiMenuItem-root:hover": {
            color: SEARCH_FOCUS_COLOR,
          },
        },
      },
    },
  }}
>
  {[5, 10, 15].map((option) => (
    <MenuItem key={option} value={option}>
      {option}
    </MenuItem>
  ))}
</TextField> */}






                <Box>Rows</Box>

                {/* Next button */}
                <IconButton
                    onClick={() => setPage((prev) => Math.min(prev + 1, pageCount - 1))}
                    disabled={page >= pageCount - 1}
                    sx={{
                        p: 0,
                        width: 18,
                        height: 18,
                        fontSize: "1rem",
                        color: page >= pageCount - 1 ? "#ccc" : "black",
                        border: "none",
                        "&:hover": { backgroundColor: "transparent" },
                    }}
                    aria-label="Next page"
                >
                    &gt;
                </IconButton>
            </Box>
        </Box>
    );
};

export default CustomTable;

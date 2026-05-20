import React, { useState } from "react";
import { TextField, Box, Typography, Button } from "@mui/material";

// Form field definitions
const formFields = [
  { label: "First Name", type: "text" },
  { label: "Last Name", type: "text" },
  { label: "Email", type: "text" },
  { label: "Phone Number", type: "text" },
  { label: "Address", type: "textarea", maxLength: 500 },
  { label: "Comments", type: "textarea", maxLength: 1000 },
];

const DynamicForm = () => {
  // State for form values
  const [formValues, setFormValues] = useState(
    formFields.reduce((acc, field) => {
      acc[field.label] = "";
      return acc;
    }, {})
  );
  
  // Word count for textarea fields
  const [wordCount, setWordCount] = useState({
    Address: 0,
    Comments: 0,
  });

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));

    // Update word count for textareas
    if (e.target.type === "textarea") {
      setWordCount((prevCount) => ({
        ...prevCount,
        [name]: value.length, // Update the character count
      }));
    }
  };

  // Handle form submission (for now, just log the data)
  const handleCreate = (e) => {
    e.preventDefault();
    console.log("Form created with values:", formValues);
  };

  // Handle form cancellation (reset form values)
  const handleCancel = () => {
    setFormValues(formFields.reduce((acc, field) => {
      acc[field.label] = "";
      return acc;
    }, {}));
    setWordCount({
      Address: 0,
      Comments: 0,
    });
  };

  return (
    <Box sx={{ maxWidth: 600, margin: "auto", p: 3 }}>
      <form onSubmit={handleCreate}>
        {formFields.map((field, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
            }}
          >
            {/* Label */}
            <Typography
              variant="body1"
              sx={{
                fontWeight: "bold",
                width: "150px",
                textAlign: "right",
                mr: 2,
              }}
            >
              {field.label}:
            </Typography>

            {/* TextField / Textarea */}
            {field.type === "text" && (
              <TextField
                fullWidth
                variant="outlined"
                name={field.label}
                value={formValues[field.label]}
                onChange={handleChange}
                sx={{
                  height: "40px",
                  "& .MuiInputBase-root": {
                    height: "40px",
                  },
                }}
              />
            )}

            {field.type === "textarea" && (
              <Box sx={{ width: "100%" }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  name={field.label}
                  value={formValues[field.label]}
                  onChange={handleChange}
                  multiline
                  rows={4} // Set rows to 4 for larger height
                  maxLength={field.maxLength}
                  sx={{
                    height: "140px", // Set height to 140px for textarea (3.5 times regular height)
                    "& .MuiInputBase-root": {
                      height: "140px",
                    },
                  }}
                />
                {/* Word count display */}
                <Typography variant="body2" sx={{ mt: 1, textAlign: "right" }}>
                  {wordCount[field.label]} / {field.maxLength} characters
                </Typography>
              </Box>
            )}
          </Box>
        ))}

        {/* Buttons below the text fields */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          {/* Create Button - aligned with the text fields */}
          <Box sx={{ width: "48%" }}>
            <Button
              variant="outlined"
              sx={{
                color: "green",
                borderColor: "red",
                width: "100%", // Make button width fit inside the box
                mt: 2, // Add some margin top
              }}
              onClick={handleCreate}
            >
              Create
            </Button>
          </Box>

          {/* Cancel Button - aligned to the right */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", width: "48%" }}>
            <Button
              variant="outlined"
              sx={{
                color: "gray",
                borderColor: "gray",
                width: "100%", // Make button width fit inside the box
                mt: 2, // Add some margin top
              }}
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </form>
    </Box>
  );
};

export default DynamicForm;

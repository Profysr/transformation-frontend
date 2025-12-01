/**
 * Configuration array structured by sections.
 */
const FieldsConfig = [
  {
    title: "Letter Type Configuration",
    fields: [
      {
        id: "letter_type",
        label: "Letter type",
        type: "logic_input",
        helperText:
          "If you want to remap letter-type name, Enter new name? (Optional). e.g: map 'A&E' into 'Accident and Emergency'",
        initialValue: "",
      },
      {
        id: "letter_date",
        label: "Letter Date Field",
        type: "logic_input",
        helperText: "Select the field that holds the letter date.",
        options: [
          { label: "Incident Date", value: "incident_date" },
          { label: "Letter Date", value: "letter_date" },
          { label: "Attendance Date", value: "attendance_date" },
        ],
        initialValue: "incident_date",
      },
    ],
  },
  {
    title: "E2E Coding and Read Code Settings",
    fields: [
      {
        id: "hospital_name",
        label: "Hospital Name",
        type: "input",
        helperText:
          "Enter the default hospital name (e.g., 'Generic Hospital').",
        initialValue: "",
      },
      {
        id: "department",
        label: "Department",
        type: "input",
        helperText: "Enter the default department name.",
        initialValue: "",
      },
      {
        id: "add_readCodes",
        label: "Add Custom Read Codes (Yes/No)",
        type: "input",
        helperText:
          "Enter 'Yes' to use custom codes. Enter 'No' to fall back to the default toggle below.",
        initialValue: "No",
      },
      {
        id: "add_default_ReadCodes",
        label: "Use System Default Read Codes",
        type: "boolean_toggle",
        helperText:
          "Applies the predefined, system-wide default Read Codes. Only visible if 'Add Custom Read Codes' is 'No'.",
        initialValue: true,
        isConditional: true,
        conditionField: "add_readCodes",
        // Conditional Check: Only show this field if the 'add_readCodes' value is 'No' (case-insensitive)
        conditionCheck: (value) => String(value).toLowerCase().trim() === "no",
      },
    ],
  },
  {
    title: "General / Action Settings",
    fields: [
      {
        id: "send_notifications",
        label: "Send Notifications",
        type: "boolean_toggle",
        helperText: "Enable to notify users upon successful processing.",
        initialValue: false,
      },
    ],
  },
];

// Function to flatten the config structure to get all fields for initial state creation
const flattenConfig = (config) => {
  return config.flatMap((section) => section.fields);
};

export { FieldsConfig, flattenConfig };

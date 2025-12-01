import { useState } from "react";

/**
 * Custom Components Imports
 */
import Section from "./components/Section";
import LogicFieldWrapper from "./components/LogicFieldWrapper";
import FormDropdown from "./components/FormDropdown";
import { BooleanToggle, GranularInput } from "./components/GranularFields";
import QueryBuilder from "./components/queryBuilder";
import ActionButtons from "./components/ActionButtons";

/**
 * Lucide Icon Imports
 */
import { Edit2 } from "lucide-react";
import { FieldsConfig, flattenConfig } from "./lib/fieldsConfig";

/**
 * Main Logic of the App
 */
const App = () => {
  // 1. Initialize formData from the flattened fieldsConfig
  const initialFormData = flattenConfig(FieldsConfig).reduce(
    (acc, field) => {
      acc[field.id] = field.initialValue;
      return acc;
    },
    {
      // Add existing top-level fields
      client_id: "Bolton Medical Centre",
      letter_type_from: "Discharge Summary",
    }
  );

  const [formData, setFormData] = useState(initialFormData);

  // State to toggle the Advanced Logic Builder (QueryBuilder) visibility
  const [expandedLogic, setExpandedLogic] = useState(null); // 'letter_type' or null

  // Helper to update any field in the formData state
  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Toggle logic for showing the simple input vs. the QueryBuilder
  const toggleAdvancedLogic = (fieldId) => {
    setExpandedLogic((prev) => (prev === fieldId ? null : fieldId));
  };

  // Handler for receiving the complex logic structure from QueryBuilder
  const handleLogicSave = (logicConfig, fieldId) => {
    console.log(
      `[INFO] Received structured logic for ${fieldId}:`,
      logicConfig
    );
    updateField(fieldId, logicConfig); // Save the complex object to formData.letter_type
    setExpandedLogic(null); // Collapse the builder after successful save
  };

  // --- Action Button Handlers (Console Logging Final State) ---

  const handleSave = () => {
    console.log("--- FINAL FORM DATA (SAVE) ---");
    console.log(JSON.stringify(formData, null, 2));
    console.log("Configuration Saved! Check console for data.");
  };

  const handleSaveAndAddAnother = () => {
    console.log("--- FINAL FORM DATA (SAVE & ADD ANOTHER) ---");
    console.log(JSON.stringify(formData, null, 2));
    console.log(
      "Configuration Saved and adding a new entry! Check console for data."
    );
  };

  const handleDelete = () => {
    console.log("--- DELETING CONFIGURATION ---");
    console.log("Configuration Deleted! Check console for data.");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50 font-sans space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Configuration Editor</h1>

      <Section highlight title="General Information">
        <FormDropdown
          label="Client Inst"
          value={formData.client_id}
          onChange={(val) => updateField("client_id", val)}
          options={["Bolton Medical Centre", "York Hospital", "UGP", "Roxton"]}
        />

        <FormDropdown
          label="Letter type from:"
          helpText="What is exact Letter type coming from Kynoby tool?"
          value={formData.letter_type_from}
          onChange={(val) => updateField("letter_type_from", val)}
          options={[
            "Discharge Summary",
            "Discharge Letter",
            "A&E",
            "CAMHS",
            "Cancer Screening",
            "Clinic Letter",
            "Other",
          ]}
        />
      </Section>

      {/* <CSection title={"Letter Type and Sender Configuration"}>
        {FieldsConfig.map((field) => {
          // Conditional Rendering Check: Mutual Exclusivity
          if (
            field.isConditional &&
            field.conditionField &&
            field.conditionCheck
          ) {
            const primaryFieldValue = formData[field.conditionField];

            // If the custom check function returns false, skip rendering this field.
            if (!field.conditionCheck(primaryFieldValue)) {
              return null;
            }
          }

          // --- Dynamic Component Rendering ---
          const sharedProps = {
            id: field.id,
            label: field.label,
            helperText: field.helperText,
            value: formData[field.id],
            onChange: (val) => updateField(field.id, val),
          };

          if (field.type === "logic_input") {
            const isLogicConfigured = typeof formData[field.id] === "object";
            const currentValue = isLogicConfigured
              ? "ADVANCED LOGIC CONFIGURED"
              : formData[field.id];

            return (
              <LogicFieldWrapper
                {...sharedProps}
                key={field.id}
                fieldId={field.id}
                required={field.required !== undefined ? field.required : true}
                expandedLogic={expandedLogic}
                onToggleLogic={toggleAdvancedLogic}
                isLogicConfigured={isLogicConfigured}
              >
                {expandedLogic !== field.id ? (
                  <GranularInput
                    id={field.id}
                    placeholder={`Enter ${field.label}`}
                    disabled={isLogicConfigured}
                    required={
                      field.required !== undefined ? field.required : true
                    }
                    value={currentValue}
                    onChange={sharedProps.onChange}
                    endIcon={
                      isLogicConfigured ? (
                        <Edit2 size={18} className="text-purple-500" />
                      ) : null
                    }
                  />
                ) : (
                  <QueryBuilder
                    initialValue={formData[field.id]}
                    onSave={handleLogicSave}
                    fieldId={field.id}
                  />
                )}
              </LogicFieldWrapper>
            );
          } else if (field.type === "dropdown") {
            // Dropdown with standard label/helper text display
            return (
              <div key={field.id} className="space-y-4">
                <FormDropdown
                  label={field.label}
                  helpText={field.helperText}
                  required={
                    field.required !== undefined ? field.required : true
                  }
                  value={formData[field.id]}
                  onChange={sharedProps.onChange}
                  options={field.options}
                />
              </div>
            );
          } else if (field.type === "boolean_toggle") {
            return (
              <BooleanToggle
                key={field.id}
                id={field.id}
                label={field.label}
                required={field.required !== undefined ? field.required : true}
                helperText={field.helperText}
                value={formData[field.id]}
                onChange={sharedProps.onChange}
              />
            );
          } else if (field.type === "input") {
            // Input with standard label/helper text display
            return (
              <div key={field.id} className="space-y-4">
                <div className="flex flex-col max-w-[70%]">
                  <label className="text-sm font-medium text-gray-700 block">
                    {field.label}
                  </label>
                  <p className="text-xs text-gray-500 mt-1">
                    {field.helperText}
                  </p>
                </div>
                <GranularInput
                  id={field.id}
                  placeholder={`Enter ${field.label}`}
                  required={
                    field.required !== undefined ? field.required : true
                  }
                  value={formData[field.id]}
                  onChange={sharedProps.onChange}
                />
              </div>
            );
          } else {
            return null;
          }
        })}
      </CSection> */}

      {/* Dynamic Field Configuration Sections */}
      {FieldsConfig.map((section, sectionIndex) => (
        <Section key={sectionIndex} title={section.title}>
          {section.fields.map((field) => {
            // 1. Conditional Rendering Check: Mutual Exclusivity
            if (
              field.isConditional &&
              field.conditionField &&
              field.conditionCheck
            ) {
              const primaryFieldValue = formData[field.conditionField];

              // If the custom check function returns false, skip rendering this field.
              if (!field.conditionCheck(primaryFieldValue)) {
                return null;
              }
            }

            // 2. Dynamic Component Rendering
            const sharedProps = {
              id: field.id,
              label: field.label,
              helperText: field.helperText,
              value: formData[field.id],
              onChange: (val) => updateField(field.id, val),
            };

            if (field.type === "logic_input") {
              const isLogicConfigured = typeof formData[field.id] === "object";
              const currentValue = isLogicConfigured
                ? "ADVANCED LOGIC CONFIGURED"
                : formData[field.id];

              return (
                <LogicFieldWrapper
                  {...sharedProps}
                  key={field.id}
                  fieldId={field.id}
                  expandedLogic={expandedLogic}
                  onToggleLogic={toggleAdvancedLogic}
                  isLogicConfigured={isLogicConfigured}
                >
                  {expandedLogic !== field.id ? (
                    <GranularInput
                      id={field.id}
                      placeholder={`Enter ${field.label}`}
                      disabled={isLogicConfigured}
                      value={currentValue}
                      onChange={sharedProps.onChange}
                      endIcon={
                        isLogicConfigured ? (
                          <Edit2 size={18} className="text-purple-500" />
                        ) : null
                      }
                    />
                  ) : (
                    <QueryBuilder
                      initialValue={formData[field.id]}
                      onSave={handleLogicSave}
                      fieldId={field.id}
                    />
                  )}
                </LogicFieldWrapper>
              );
            } else if (field.type === "dropdown") {
              return (
                <div key={field.id} className="space-y-4">
                  <FormDropdown
                    key={field.id}
                    label={field.label}
                    helpText={field.helperText}
                    value={formData[field.id]}
                    onChange={sharedProps.onChange}
                    options={field.options}
                  />
                </div>
              );
            } else if (field.type === "boolean_toggle") {
              return (
                <BooleanToggle
                  key={field.id}
                  id={field.id}
                  label={field.label}
                  helperText={field.helperText}
                  value={formData[field.id]}
                  onChange={sharedProps.onChange}
                />
              );
            } else if (field.type === "input") {
              return (
                <div key={field.id} className="space-y-4">
                  <div className="flex flex-col max-w-[70%]">
                    <label className="text-sm font-medium text-gray-700 block">
                      {field.label}
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      {field.helperText}
                    </p>
                  </div>
                  <GranularInput
                    id={field.id}
                    placeholder={`Enter ${field.label}`}
                    value={formData[field.id]}
                    onChange={sharedProps.onChange}
                  />
                </div>
              );
            } else {
              return null;
            }
          })}
        </Section>
      ))}

      <ActionButtons
        onSave={handleSave}
        onSaveAndAddAnother={handleSaveAndAddAnother}
        onDelete={handleDelete}
        showDelete={true}
      />
      {/* Display the actual JSON and structure of states */}
      <div className="p-4 bg-gray-100 rounded-xl mt-8">
        <h3 className="text-lg font-semibold text-gray-700">
          Current Form Data State:
        </h3>
        <pre className="p-4 bg-gray-50 rounded-lg overflow-x-auto text-sm">
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default App;

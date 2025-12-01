import React, { useEffect, useState } from "react";

/**
 * Custom Components & Icons Imports
 */

import Button from "./Button";
import { GranularCheckbox, GranularSelect } from "./GranularFields";
import { Plus, Save, X } from "lucide-react";

// Mock data for query fields
const fieldOptions = [
  { value: "hospital_name" },
  { value: "department" },
  { value: "sender" },
  { value: "organisation" },
];
const operatorOptions = [
  { value: "contains" },
  { value: "equals" },
  { value: "starts_with", label: "starts with" },
  { value: "ends_with", label: "ends with" },
  { value: "not_contains", label: "not contains" },
];

/**
 * ConditionRow (refactored to use GranularSelect and GranularInput)
 */
const ConditionRow = ({
  condition,
  index,
  logicType,
  onUpdate,
  onRemove,
  onBlur,
  isSingleCondition,
}) => (
  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500 shadow-sm">
    {index > 0 && (
      <div className="flex items-center justify-center mb-3">
        <div
          className={`px-4 py-1 rounded-full text-xs font-bold ${
            logicType === "AND"
              ? "bg-blue-500 text-white"
              : "bg-orange-500 text-white"
          }`}
        >
          {logicType}
        </div>
      </div>
    )}

    <div className="flex gap-3 items-center flex-wrap">
      {/* Field Dropdown (Using GranularSelect) */}
      <GranularSelect
        value={condition.field}
        onChange={(e) => onUpdate("field", e.target.value)}
        onBlur={onBlur}
        options={fieldOptions}
        className="bg-gray-50"
      />

      {/* Operator Dropdown (Using GranularSelect) */}
      <GranularSelect
        value={condition.operator}
        onChange={(e) => onUpdate("operator", e.target.value)}
        onBlur={onBlur}
        options={operatorOptions}
        className="bg-gray-50"
      />

      {/* Value Input (Using GranularInput structure for simple input) */}
      <input
        type="text"
        value={condition.value}
        onChange={(e) => onUpdate("value", e.target.value)}
        onBlur={onBlur}
        placeholder="Enter value *"
        className="flex-1 min-w-[150px] px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 text-sm h-10"
      />

      {/* Case Sensitive Checkbox (Using GranularCheckbox) */}
      <GranularCheckbox
        checked={condition.caseSensitive}
        onChange={(e) => onUpdate("caseSensitive", e.target.checked)}
        label="Case Sensitive"
      />

      {/* Remove Button */}
      <button
        onClick={onRemove}
        disabled={isSingleCondition}
        className={`p-2 rounded-lg transition-colors flex-shrink-0 ${
          isSingleCondition
            ? "bg-gray-300 cursor-not-allowed opacity-50"
            : "bg-red-600 hover:bg-red-700"
        }`}
        title={
          isSingleCondition
            ? "At least one condition required"
            : "Remove condition"
        }
      >
        <X size={18} className="text-white" />
      </button>
    </div>
  </div>
);

/**
 * ClauseBlock (Advanced Logic container)
 */
const ClauseBlock = ({
  clause,
  clauseIndex,
  onUpdateClause,
  onBlur,
  onRemoveClause,
}) => {
  const isIfBlock = clauseIndex === 0;
  const title = isIfBlock
    ? "IF (Define the condition)"
    : "ELSE IF (Check this condition)";
  const titleClass = isIfBlock ? "text-blue-700" : "text-orange-700";

  const updateCondition = (conditionIndex, key, value) => {
    const newConditions = [...clause.conditions];
    newConditions[conditionIndex][key] = value;
    onUpdateClause(clauseIndex, { ...clause, conditions: newConditions });
  };

  const addCondition = () => {
    const newConditions = [
      ...clause.conditions,
      {
        field: "hospital_name",
        operator: "contains",
        value: "",
        caseSensitive: false,
      },
    ];
    onUpdateClause(clauseIndex, { ...clause, conditions: newConditions });
  };

  const removeCondition = (conditionIndex) => {
    const newConditions = clause.conditions.filter(
      (_, i) => i !== conditionIndex
    );
    onUpdateClause(clauseIndex, { ...clause, conditions: newConditions });
  };

  return (
    <div
      className={`space-y-4 p-5 rounded-xl border-2 ${
        isIfBlock
          ? "border-blue-100 bg-blue-50"
          : "border-orange-100 bg-orange-50"
      }`}
    >
      {/* Title and Remove Button */}
      <div className="flex justify-between items-start">
        <h4 className={`text-md font-bold ${titleClass}`}>{title}</h4>
        {clauseIndex > 0 && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => onRemoveClause(clauseIndex)}
            className="h-8"
            icon={<X size={14} />}
          >
            Remove ELSE IF
          </Button>
        )}
      </div>

      {/* AND / OR / Add Rule Controls */}
      <div className="flex gap-2">
        <button
          onClick={() =>
            onUpdateClause(clauseIndex, { ...clause, logicType: "AND" })
          }
          className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
            clause.logicType === "AND"
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          AND
        </button>
        <button
          onClick={() =>
            onUpdateClause(clauseIndex, { ...clause, logicType: "OR" })
          }
          className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
            clause.logicType === "OR"
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          OR
        </button>
        <Button
          variant="secondary"
          size="sm"
          onClick={addCondition}
          className="ml-auto bg-white border-blue-500 text-blue-600 hover:bg-blue-50"
          icon={<Plus size={16} />}
        >
          Add Rule
        </Button>
      </div>

      {/* Conditions List */}
      <div className="space-y-3">
        {clause.conditions.map((condition, cIndex) => (
          <ConditionRow
            key={cIndex}
            condition={condition}
            index={cIndex}
            logicType={clause.logicType}
            onUpdate={(key, value) => updateCondition(cIndex, key, value)}
            onRemove={() => removeCondition(cIndex)}
            onBlur={onBlur}
            isSingleCondition={clause.conditions.length === 1}
          />
        ))}
      </div>

      {/* THEN Map To Value (Using a simple input for value) */}
      <div className="pt-2">
        <label className="block text-sm font-bold text-green-700 mb-2">
          Value if TRUE: <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={clause.thenValue}
          onChange={(e) =>
            onUpdateClause(clauseIndex, {
              ...clause,
              thenValue: e.target.value,
            })
          }
          onBlur={onBlur}
          placeholder={`Enter value if ${
            isIfBlock ? "IF" : "ELSE IF"
          } conditions are TRUE *`}
          className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
        />
      </div>
    </div>
  );
};

/**
 * QueryBuilder (Advanced Logic Builder)
 * Note: It handles its internal state and calls a parent 'onSave' function.
 * The header and toggle button are now handled by LogicFieldWrapper.
 */
const QueryBuilder = ({
  initialValue, // The initial data from formData.letter_type
  onSave, // Function to send the structured logic back to App.jsx
  fieldId,
}) => {
  const createNewClause = () => ({
    logicType: "AND",
    conditions: [
      {
        field: "hospital_name",
        operator: "contains",
        value: "",
        caseSensitive: false,
      },
    ],
    thenValue: "",
  });

  // Internal state for the complex logic rules
  const [clauses, setClauses] = useState([createNewClause()]);
  const [elseValue, setElseValue] = useState("");

  // Load initial data when component mounts or initialValue changes
  useEffect(() => {
    if (
      initialValue &&
      typeof initialValue === "object" &&
      initialValue.type === "cascading-advanced"
    ) {
      setClauses(initialValue.clauses || [createNewClause()]);
      setElseValue(initialValue.elseValue || "");
    }
  }, [initialValue]);

  const addClause = () => setClauses([...clauses, createNewClause()]);
  const removeClause = (index) => {
    if (clauses.length > 1) {
      setClauses(clauses.filter((_, i) => i !== index));
    }
  };

  const updateClause = (index, newClauseData) => {
    const newClauses = [...clauses];
    newClauses[index] = newClauseData;
    setClauses(newClauses);
  };

  // --- Save/Blur Handler ---
  const handleSaveLogic = () => {
    // Validation: check if the 'THEN' value of the primary IF clause is filled
    const ifClause = clauses[0];
    const initialThenFilled = ifClause?.thenValue.trim() !== "";

    if (initialThenFilled) {
      const logicConfig = {
        type: "cascading-advanced",
        clauses,
        elseValue,
      };
      // Pass the structured logic back to the parent App component
      onSave(logicConfig, fieldId);
    } else {
      console.error(
        "Validation Error: The main IF clause must have a 'THEN Map To' value."
      );
    }
  };

  // Use onBlur on input changes to trigger an autosave-like behavior (optional, but requested by original logic)
  const handleBlur = () => {
    handleSaveLogic();
  };

  return (
    <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-6 space-y-6">
      {/* <div className="pb-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Advanced Cascading Logic (IF / ELSE IF / ELSE) Builder</h3>
                <p className="text-sm text-gray-500 mt-1">Build conditional mapping rules for complex scenarios.</p>
            </div> */}

      <div className="space-y-4">
        {clauses.map((clause, index) => (
          <React.Fragment key={index}>
            <ClauseBlock
              clause={clause}
              clauseIndex={index}
              onUpdateClause={updateClause}
              onRemoveClause={removeClause}
              onBlur={handleBlur}
            />
            {/* {index < clauses.length - 1 && (
              <div className="text-center text-lg font-bold text-gray-500 py-2">
                ELSE IF
              </div>
            )} */}
          </React.Fragment>
        ))}

        <div className="flex justify-start">
          <Button
            variant="secondary"
            size="md"
            onClick={addClause}
            className="mt-2 text-gray-700 border-dashed border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600"
            icon={<Plus size={20} />}
          >
            Add ELSE IF Condition
          </Button>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <label className="block text-md font-bold text-gray-700 mb-2">
          ELSE (Fallback Value):{" "}
          <span className="text-gray-400">(Optional)</span>
        </label>
        <p className="text-sm text-gray-500 mb-2">
          This value is returned if *none* of the above IF or ELSE IF conditions
          are met.
        </p>
        <input
          type="text"
          value={elseValue}
          onChange={(e) => setElseValue(e.target.value)}
          onBlur={handleBlur}
          placeholder="Enter value when all conditions are FALSE (optional)"
          className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        />
      </div>

      {/* Explicit Save button for the logic builder - optional, but useful */}
      <div className="flex justify-end pt-4">
        <Button
          variant="info"
          size="md"
          onClick={handleSaveLogic}
          icon={<Save size={20} />}
        >
          Save Logic
        </Button>
      </div>
    </div>
  );
};

export default QueryBuilder;

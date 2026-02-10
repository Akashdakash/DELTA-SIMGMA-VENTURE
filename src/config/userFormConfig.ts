
export interface FieldConfig {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  pattern?: RegExp;
  multiline?: boolean;
}

export const userFormConfig: FieldConfig[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    pattern: /^[A-Za-z]{2,}$/
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
    pattern: /^[A-Za-z]{2,}$/
  },
  {
    name: "Phone Number",
    label: "Phone Number",
    type: "tel",
    required: true,
    pattern: /^[0-9]{10}$/
  },
  {
    name: "Email Address",
    label: "Email Address",
    type: "email",
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  // {
  //   name: "dob",
  //   label: "date",
  //   type: "date",
  // },
  // {
  //   name: "address",
  //   label: "Address",
  //   type: "text",
  //   required: true,
  //   multiline: true
  // }
];


import {
  Button, TextField, Stack, Typography, Snackbar, Alert,
} from "@mui/material";
import { useEffect, useState } from "react";
import { userFormConfig } from "../config/userFormConfig";
import { User } from "../models/User";
import "./UserForm.css";

interface Props {
  onSubmit: (data: User) => Promise<void>;
  selectedUser?: User | null;
}

export default function UserForm({ onSubmit, selectedUser }: Props) {
  const [formData, setFormData] = useState<User>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [successOpen, setSuccessOpen] = useState(false);

  useEffect(() => {
    if (selectedUser) setFormData(selectedUser);
  }, [selectedUser]);

  const validate = () => {
    const newErrors: any = {};

    userFormConfig.forEach(field => {
      const value = formData[field.name];
      if (field.required && !value) {
        newErrors[field.name] = "This field is required";
      } else if (
        field.pattern &&
        value &&
        !field.pattern.test(value.toString())
      ) {
        newErrors[field.name] = "Invalid format";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      await onSubmit(formData);
      setSuccessOpen(true);
      setFormData({});
    } catch (error) {
    }
  };

  return (
    <div className="user-form-container">
      <img src="/screen-wallpaper.jpg" alt="" className="background-image" />

      <div className="user-form-card">
        <Typography variant="h5" className="form-title">
          {selectedUser ? "UPDATE USER" : "ADD NEW USER"}
        </Typography>

        <Stack spacing={1.5}>
          {userFormConfig.map(field => (
            <TextField
              key={field.name}
              fullWidth
              label={field.label}
              type={field.type}
              value={formData[field.name] || ""}
              error={!!errors[field.name]}
              helperText={errors[field.name]}
              onChange={e =>
                setFormData({ ...formData, [field.name]: e.target.value })
              }
              className="form-input"
            />
          ))}
        </Stack>

        <Stack direction="row" justifyContent="flex-end" mt={3}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            className="submit-button"
          >
            {selectedUser ? "Update User" : "Add User"}
          </Button>
        </Stack>
      </div>

      <Snackbar
        open={successOpen}
        autoHideDuration={3000}
        onClose={() => setSuccessOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSuccessOpen(false)}
          severity="success"
          variant="filled"
        >
          {selectedUser
            ? "User updated successfully"
            : "User added successfully"}
        </Alert>
      </Snackbar>
    </div>
  );
}

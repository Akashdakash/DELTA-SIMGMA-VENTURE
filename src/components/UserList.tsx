
import { Button, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { User } from "../models/User";
import { userFormConfig } from "../config/userFormConfig";
import "./UserList.css";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserList({ users, onEdit, onDelete }: Props) {
  if (!users.length) {
    return (
      <Typography align="center" color="text.secondary">
        No users found
      </Typography>
    );
  }

  return (
    <div className="user-form-container">
      <div className="user-form-card">
        <Typography variant="h5" className="form-title">
          USER LIST
        </Typography>
        <Table>
          <TableHead>
            <TableRow>
              {userFormConfig.map(field => (
                <TableCell
                  key={field.name}
                  className="user-table-header user-table-cell"
                >
                  {field.label}
                </TableCell>
              ))}
              <TableCell className="user-table-header user-table-cell">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map(user => (
              <TableRow key={user.id}>
                {userFormConfig.map(field => (
                  <TableCell key={field.name} className="user-table-cell">
                    {user[field.name] || "-"}
                  </TableCell>
                ))}

                <TableCell className="user-table-cell">
                  <Button size="small" onClick={() => onEdit(user)} className="edit-btn">
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => onDelete(user.id!)}
                    className="delete-btn"
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

      </div>
    </div>
  );
}

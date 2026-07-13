"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { User } from "@/types/user";

interface UserDetailsDialogProps {
  user: User | null;
  onClose: () => void;
}

export default function UserDetailsDialog({
  user,
  onClose,
}: UserDetailsDialogProps) {
  return (
    <Dialog open={user !== null} onClose={onClose} fullWidth maxWidth="sm">
      {user && (
        <>
          <DialogTitle>{user.name}</DialogTitle>
          <DialogContent dividers>
            <List dense>
              <ListItem>
                <ListItemText primary="Username" secondary={user.username} />
              </ListItem>
              <ListItem>
                <ListItemText primary="Email" secondary={user.email} />
              </ListItem>
              <ListItem>
                <ListItemText primary="Phone" secondary={user.phone} />
              </ListItem>
              <ListItem>
                <ListItemText primary="Website" secondary={user.website} />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Address"
                  secondary={`${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Company"
                  secondary={`${user.company.name} — ${user.company.catchPhrase}`}
                />
              </ListItem>
            </List>
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose}>Close</Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}

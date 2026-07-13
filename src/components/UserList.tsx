"use client";

import { useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { User } from "@/types/user";
import UserDetailsDialog from "./UserDetailsDialog";

interface UserListProps {
  users: User[];
}

export default function UserList({ users }: UserListProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  if (users.length === 0) {
    return <Alert severity="info">No users match your search.</Alert>;
  }

  return (
    <>
      <Grid container spacing={2}>
        {users.map((user) => (
          <Grid key={user.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card>
              <CardActionArea onClick={() => setSelectedUser(user)}>
                <CardContent>
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center" }}
                  >
                    <Avatar>{user.name.charAt(0)}</Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="subtitle1" noWrap>
                        {user.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {user.email}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {user.company.name}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
      <UserDetailsDialog
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </>
  );
}

import { Container, Stack, Typography } from "@mui/material";
import { getUsers } from "@/lib/api";
import { User } from "@/types/user";
import UsersToolbar from "@/components/UsersToolbar";
import UserList from "@/components/UserList";

interface UsersPageProps {
  searchParams: Promise<{
    search?: string | string[];
    sort?: string | string[];
  }>;
}

function filterAndSortUsers(users: User[], search: string, sort?: string) {
  const query = search.trim().toLowerCase();

  let result = query
    ? users.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      )
    : users;

  if (sort === "name" || sort === "name_desc") {
    result = [...result].sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }

  return result;
}

export default async function UsersPage({ searchParams }: UsersPageProps) {
  const params = await searchParams;
  const search = typeof params.search === "string" ? params.search : "";
  const sort = typeof params.sort === "string" ? params.sort : undefined;

  const users = await getUsers();
  const visibleUsers = filterAndSortUsers(users, search, sort);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          Users
        </Typography>
        <UsersToolbar />
        <UserList users={visibleUsers} />
      </Stack>
    </Container>
  );
}
